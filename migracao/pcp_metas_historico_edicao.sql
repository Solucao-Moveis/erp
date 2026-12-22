-- =============================================================================
-- PCP / Cronoanálise: metas do histórico, setor nas metas, editar folha salva,
-- turno padrão de 8,5 h.  (pedido do Goubiah, 22/12/2026)
--
-- 1. pcp.cronoanalises.folha_pagina_id: liga cada medição à página do caderno
--    (folha_paginas) que a gerou. Preenche as já existentes pelo horário em que
--    foram salvas. Serve pro "Editar folha salva" trocar só as medições daquela folha.
-- 2. pcp.recursos.horas_turno: padrão passa de 8 para 8,5 h (7h30 às 17h, 1 h de almoço).
--    Quem ainda estava no padrão (8) vira 8,5.
-- 3. pcp.v_metas_vigentes ganha o setor (pelo cadastro do posto; se não achar,
--    pelo começo do código da peça).
-- 4. pcp.v_metas_historico (nova): meta calculada das medições antigas (planilhas
--    importadas), com o mesmo descarte automático (IQR / QUARTIL.INC).
--
-- Idempotente. Rodar no SQL Editor do Supabase SMERP.
-- =============================================================================

-- ---------- 1. ligação medição -> página do caderno ----------
alter table pcp.cronoanalises
  add column if not exists folha_pagina_id uuid references pcp.folha_paginas(id) on delete set null;
create index if not exists idx_pcp_crono_folha_pagina on pcp.cronoanalises(folha_pagina_id);

-- Preenche as antigas: a medição é gravada logo antes da página (mesma data,
-- operação, equipamento e operador); fica com a página mais próxima depois dela.
with m as (
  select distinct on (c.id) c.id cid, p.id pid
  from pcp.cronoanalises c
  join pcp.folha_paginas p
    on c.origem = 'Folha Apontamento'
   and c.data = p.data
   and c.equipamento = p.equipamento
   and coalesce(c.operador,'') = coalesce(p.operador,'')
   and c.operacao = p.operacao
   and p.created_at between c.created_at - interval '10 seconds' and c.created_at + interval '3 minutes'
  where c.folha_pagina_id is null
  order by c.id, p.created_at
)
update pcp.cronoanalises c set folha_pagina_id = m.pid
from m where m.cid = c.id;

-- Editar folha salva: PCP/admin pode alterar a página (antes só inserir/excluir)
drop policy if exists "pcp update folha paginas" on pcp.folha_paginas;
create policy "pcp update folha paginas" on pcp.folha_paginas
  for update to authenticated
  using (pcp.is_pcp(auth.uid()))
  with check (pcp.is_pcp(auth.uid()));
grant update on pcp.folha_paginas to authenticated;

-- ---------- 2. turno padrão 8,5 h ----------
alter table pcp.recursos alter column horas_turno set default 8.5;
update pcp.recursos set horas_turno = 8.5 where horas_turno = 8;

-- turno_horas era inteiro (8 ou 12): passa a aceitar 8,5.
-- A view depende da coluna, então sai antes e volta logo abaixo.
drop view if exists pcp.v_metas_vigentes;
alter table pcp.metas_producao alter column turno_horas type numeric using turno_horas::numeric;
alter table pcp.folha_paginas  alter column turno_horas type numeric using turno_horas::numeric;

-- ---------- 3. metas vigentes com setor ----------
create or replace view pcp.v_metas_vigentes with (security_invoker = true) as
select distinct on (upper(m.codigo), m.operacao, m.equipamento)
       m.*,
       coalesce(r.setor_codigo, left(regexp_replace(m.codigo, '\D', '', 'g'), 3)) as setor_codigo,
       st.nome as setor_nome
from pcp.metas_producao m
left join lateral (
  select r.setor_codigo from pcp.recursos r where r.nome_maquina = m.equipamento limit 1
) r on true
left join pcp.setores st
  on st.codigo = coalesce(r.setor_codigo, left(regexp_replace(m.codigo, '\D', '', 'g'), 3))
order by upper(m.codigo), m.operacao, m.equipamento, m.created_at desc;

grant select on pcp.v_metas_vigentes to authenticated, service_role;

-- ---------- 4. metas do histórico (medições antigas) ----------
create or replace view pcp.v_metas_historico with (security_invoker = true) as
with base as (
  select upper(trim(c.codigo)) codigo, c.operacao, coalesce(c.equipamento,'') equipamento,
         c.tempo_seg::float8 t, c.descricao, c.setor, c.data
  from pcp.cronoanalises c
  where c.origem <> 'Folha Apontamento' and c.tempo_seg > 0
    and coalesce(trim(c.codigo),'') <> '' and coalesce(c.operacao,'') <> ''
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
--   drop view if exists pcp.v_metas_historico;
--   -- v_metas_vigentes: voltar à versão de pcp_confiabilidade_estudo.sql
--   --   (drop view pcp.v_metas_vigentes; e recriar o "select distinct on ... *")
--   alter table pcp.recursos alter column horas_turno set default 8;
--   update pcp.recursos set horas_turno = 8 where horas_turno = 8.5;
--   (turno_horas numeric pode ficar; voltar a int exige drop da view e round dos 8,5)
--   drop policy if exists "pcp update folha paginas" on pcp.folha_paginas;
--   drop index if exists pcp.idx_pcp_crono_folha_pagina;
--   alter table pcp.cronoanalises drop column if exists folha_pagina_id;
-- =============================================================================
