-- =============================================================================
-- PCP / Cronoanálise: aba "Estrutura" (pedido do Goubiah, 22/12/2026)
--
-- Mostra a estrutura (BOM do Forwood, já sincronizada em codi.bom_estrutura) de um
-- conjunto, item a item, com o setor e a situação da cronoanálise de cada um.
--
-- 1. pcp.conjuntos_estrutura(): lista os conjuntos que têm estrutura.
-- 2. pcp.estrutura_conjunto(p_raiz): as linhas da estrutura, com nome, setor,
--    F (fabricado) / C (comprado) e quantas leituras de cronoanálise cada item tem.
--    São security definer porque o pessoal do PCP não é membro do schema codi;
--    só respondem para quem tem acesso ao PCP (pcp.has_access).
-- 3. pcp.v_metas_historico: passa a incluir as leituras da Folha que não geraram
--    meta (lançadas antes de existir a meta). Na Folha o tempo por peça é
--    3600 ÷ peças/h (tempo_seg é o tempo da linha inteira).
-- 4. Índice por código (upper/trim) em pcp.cronoanalises.
--
-- Idempotente. Rodar no SQL Editor do Supabase SMERP.
-- =============================================================================

create index if not exists idx_pcp_crono_codigo_up on pcp.cronoanalises (upper(trim(codigo)));

-- ---------- 1. conjuntos com estrutura ----------
create or replace function pcp.conjuntos_estrutura()
returns table (codigo text, nome text, linhas int, atualizado_em timestamptz)
language sql stable security definer
set search_path = pcp, codi, public
as $$
  select b.produto_raiz, p.nome, count(*)::int, max(b.atualizado_em)
  from codi.bom_estrutura b
  left join codi.produtos p on p.codigo = b.produto_raiz
  where pcp.has_access(auth.uid())
  group by b.produto_raiz, p.nome
  order by b.produto_raiz
$$;

-- ---------- 2. estrutura de um conjunto ----------
create or replace function pcp.estrutura_conjunto(p_raiz text)
returns table (
  codigo_pai text, codigo_filho text, nivel int, quantidade numeric, contador int, fantasma text,
  nome text, unidade text, grupo text, tipo_material text,
  maquinas_codi text, tempo_codi_seg numeric,
  setor_codigo text, setor_nome text, origem_item text,
  leituras int, leituras_folha int, ultima_medicao date
)
language sql stable security definer
set search_path = pcp, codi, public
as $$
  with b as (
    select * from codi.v_bom_com_nomes where produto_raiz = trim(p_raiz)
  ), cods as (
    select distinct codigo_filho c from b
  ), cr as (
    select upper(trim(x.codigo)) c, count(*)::int n,
           (count(*) filter (where x.origem = 'Folha Apontamento'))::int nf,
           max(x.data) ult, max(x.descricao) d
    from pcp.cronoanalises x
    where upper(trim(x.codigo)) in (select c from cods)
    group by 1
  ), it as (
    select upper(trim(i.codigo)) c, max(i.descricao) d from pcp.itens i group by 1
  )
  select b.codigo_pai, b.codigo_filho, b.nivel, b.quantidade, b.contador, b.fantasma,
         coalesce(b.nome_filho, it.d, cr.d),
         b.unidade_filho, b.grupo_filho, b.tipo_material_filho,
         b.maquinas_desc, b.tempo_total_seg,
         st.codigo, st.nome,
         case when b.tipo_material_filho in ('03','04') then 'F'
              when b.tipo_material_filho is not null then 'C'
              when b.grupo_filho = 'MATERIA PRIMA' then 'C'
              when st.codigo is not null then 'F'
              else 'C' end,
         coalesce(cr.n, 0), coalesce(cr.nf, 0), cr.ult
  from b
  left join cr on cr.c = b.codigo_filho
  left join it on it.c = b.codigo_filho
  -- setor: pelo começo do código (210 Metalurgia, 212 Solda...); senão pelo grupo do Forwood
  left join lateral (
    select s.codigo, s.nome from pcp.setores s
    where s.codigo = left(b.codigo_filho, 3) or upper(s.nome) = upper(b.grupo_filho)
    order by (s.codigo = left(b.codigo_filho, 3)) desc
    limit 1
  ) st on true
  where pcp.has_access(auth.uid())
$$;

revoke all on function pcp.conjuntos_estrutura() from public, anon;
revoke all on function pcp.estrutura_conjunto(text) from public, anon;
grant execute on function pcp.conjuntos_estrutura() to authenticated, service_role;
grant execute on function pcp.estrutura_conjunto(text) to authenticated, service_role;

-- ---------- 3. histórico inclui Folha sem meta ----------
create or replace view pcp.v_metas_historico with (security_invoker = true) as
with base as (
  select upper(trim(c.codigo)) codigo, c.operacao, coalesce(c.equipamento,'') equipamento,
         case when c.origem = 'Folha Apontamento' then 3600 / c.pecas_hora::float8
              else c.tempo_seg::float8 end t,
         c.descricao, c.setor, c.data
  from pcp.cronoanalises c
  where coalesce(trim(c.codigo),'') <> '' and coalesce(c.operacao,'') <> ''
    and (case when c.origem = 'Folha Apontamento' then c.pecas_hora else c.tempo_seg end) > 0
    -- folha que já gerou meta fica de fora: ela aparece em v_metas_vigentes
    and not exists (
      select 1 from pcp.metas_producao m
      where c.folha_pagina_id is not null and m.folha_pagina_id = c.folha_pagina_id
    )
), q as (
  select codigo, operacao, equipamento, count(*) n_total,
         percentile_cont(0.25) within group (order by t) q1,
         percentile_cont(0.75) within group (order by t) q3
  from base group by 1,2,3
), v as (
  -- descarte automático igual ao da Folha: a partir de 5 leituras, fora de Q1-1,5·IQR .. Q3+1,5·IQR
  select b.*, q.n_total,
         not (q.n_total >= 5 and (b.t < q.q1 - 1.5*(q.q3-q.q1) - 1e-9 or b.t > q.q3 + 1.5*(q.q3-q.q1) + 1e-9)) valida
  from base b join q using (codigo, operacao, equipamento)
), h as (
  select codigo, operacao, equipamento,
         max(descricao) descricao,
         mode() within group (order by setor) setor_medicao,
         min(data) data_primeira, max(data) data_ultima,
         max(n_total)::int n_total,
         (count(*) filter (where valida))::int n_validas,
         (count(*) filter (where not valida))::int n_auto,
         min(t) filter (where valida) t_min,
         avg(t) filter (where valida) t_med,
         max(t) filter (where valida) t_max,
         stddev_samp(t) filter (where valida) desvio,
         sum(t) filter (where valida) soma,
         sum(t*t) filter (where valida) soma_q
  from v group by 1,2,3
)
select h.*,
       coalesce(r.setor_codigo, h.setor_medicao) as setor_codigo,
       st.nome as setor_nome,
       r.horas_turno, r.pessoas_min, r.trabalho_dupla
from h
left join lateral (
  select r.setor_codigo, r.horas_turno, r.pessoas_min, r.trabalho_dupla
  from pcp.recursos r where r.nome_maquina = h.equipamento limit 1
) r on true
left join pcp.setores st on st.codigo = coalesce(r.setor_codigo, h.setor_medicao);

grant select on pcp.v_metas_historico to authenticated, service_role;

notify pgrst, 'reload schema';

-- =============================================================================
-- Reversão:
--   drop function if exists pcp.estrutura_conjunto(text);
--   drop function if exists pcp.conjuntos_estrutura();
--   drop index if exists pcp.idx_pcp_crono_codigo_up;
--   v_metas_historico: recriar como em pcp_metas_historico_edicao.sql
--   (filtro "c.origem <> 'Folha Apontamento'" e t = tempo_seg).
-- =============================================================================
