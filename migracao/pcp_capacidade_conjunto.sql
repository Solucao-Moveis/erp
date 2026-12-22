-- =============================================================================
-- PCP / Cronoanálise: aba "Capacidade" (pedido do Goubiah, 22/12/2026)
--
-- Digitaliza a planilha "Conjuntos por dia / Pessoas para a meta" do Goubiah:
-- cada estudo de capacidade tem a meta de conjuntos/dia, o turno e a lista de
-- postos (M1..M8 da mesa, C1..C5 da cadeira, embaladeira...). Cada posto usa o
-- tempo de um estudo de cronoanálise (Folha ou histórico) ou um tempo informado.
-- O app calcula capacidade, gargalo e pessoas necessárias × posicionadas.
--
-- Idempotente. Rodar no SQL Editor do Supabase SMERP.
-- =============================================================================

create table if not exists pcp.capacidade_estudos (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  conjunto_codigo text,                       -- produto do Forwood (opcional)
  meta_dia int not null default 1200,         -- conjuntos por dia
  horas_turno numeric not null default 8.5,
  fadiga_pct numeric not null default 15,     -- aplicada nos tempos que vieram sem fadiga (histórico)
  observacao text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid() references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

create table if not exists pcp.capacidade_postos (
  id uuid primary key default gen_random_uuid(),
  estudo_id uuid not null references pcp.capacidade_estudos(id) on delete cascade,
  ordem int not null default 0,
  linha text not null,                        -- Mesa, Cadeira, Embaladeira...
  posto text not null,                        -- M1, C2, EMB...
  atividade text,
  unidade text not null default 'pessoa' check (unidade in ('pessoa','dupla')),
  pessoas_posicionadas int not null default 1 check (pessoas_posicionadas >= 0),
  qtd_por_conjunto numeric not null default 1 check (qtd_por_conjunto > 0),
  conta_capacidade boolean not null default true, -- false = atividade na ociosidade (não limita a linha)
  -- estudo de cronoanálise usado (chave peça + operação + equipamento)
  meta_codigo text,
  meta_operacao text,
  meta_equipamento text,
  tempo_manual_seg numeric check (tempo_manual_seg is null or tempo_manual_seg > 0), -- s/peça por pessoa (ou dupla)
  observacao text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid() references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);
create index if not exists idx_pcp_cap_postos_estudo on pcp.capacidade_postos(estudo_id, ordem);

-- updated_at
create or replace function pcp.cap_touch_updated() returns trigger
language plpgsql set search_path = pcp, public as $$
begin new.updated_at := now(); return new; end $$;
drop trigger if exists trg_cap_estudos_upd on pcp.capacidade_estudos;
create trigger trg_cap_estudos_upd before update on pcp.capacidade_estudos
  for each row execute function pcp.cap_touch_updated();
drop trigger if exists trg_cap_postos_upd on pcp.capacidade_postos;
create trigger trg_cap_postos_upd before update on pcp.capacidade_postos
  for each row execute function pcp.cap_touch_updated();

-- RLS: lê quem tem acesso ao PCP; grava só PCP/admin (igual metas_producao)
alter table pcp.capacidade_estudos enable row level security;
alter table pcp.capacidade_postos  enable row level security;

drop policy if exists "auth read cap estudos" on pcp.capacidade_estudos;
create policy "auth read cap estudos" on pcp.capacidade_estudos
  for select to authenticated using (pcp.has_access(auth.uid()));
drop policy if exists "pcp write cap estudos" on pcp.capacidade_estudos;
create policy "pcp write cap estudos" on pcp.capacidade_estudos
  for all to authenticated using (pcp.is_pcp(auth.uid())) with check (pcp.is_pcp(auth.uid()));

drop policy if exists "auth read cap postos" on pcp.capacidade_postos;
create policy "auth read cap postos" on pcp.capacidade_postos
  for select to authenticated using (pcp.has_access(auth.uid()));
drop policy if exists "pcp write cap postos" on pcp.capacidade_postos;
create policy "pcp write cap postos" on pcp.capacidade_postos
  for all to authenticated using (pcp.is_pcp(auth.uid())) with check (pcp.is_pcp(auth.uid()));

grant select, insert, update, delete on pcp.capacidade_estudos, pcp.capacidade_postos to authenticated, service_role;

-- ---------- histórico informa a fadiga que já veio nos tempos ----------
-- (as leituras da Folha já têm a fadiga; as das planilhas antigas não. Sem isso a
--  capacidade somaria a fadiga duas vezes.) Coluna nova fadiga_pct: drop + create.
drop view if exists pcp.v_metas_historico;
create view pcp.v_metas_historico with (security_invoker = true) as
with base as (
  select upper(trim(c.codigo)) codigo, c.operacao, coalesce(c.equipamento,'') equipamento,
         case when c.origem = 'Folha Apontamento' then 3600 / c.pecas_hora::float8
              else c.tempo_seg::float8 end t,
         case when c.fadiga_aplicada then coalesce(c.fadiga_pct, 0) else 0 end fad,
         c.descricao, c.setor, c.data
  from pcp.cronoanalises c
  where coalesce(trim(c.codigo),'') <> '' and coalesce(c.operacao,'') <> ''
    and (case when c.origem = 'Folha Apontamento' then c.pecas_hora else c.tempo_seg end) > 0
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
         sum(t*t) filter (where valida) soma_q,
         round((avg(fad) filter (where valida))::numeric, 1) fadiga_pct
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
--   drop table if exists pcp.capacidade_postos;
--   drop table if exists pcp.capacidade_estudos;
--   drop function if exists pcp.cap_touch_updated();
--   v_metas_historico: drop e recriar como em pcp_estrutura_conjunto.sql (sem fadiga_pct)
-- =============================================================================
