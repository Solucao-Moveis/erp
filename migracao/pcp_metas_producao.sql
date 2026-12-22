-- ============================================================
-- PCP (app timestamp) · Cronoanálise: mínimo, máximo e meta
-- Pedido do Goubiah (Desenvolvimento, 01/12/2026).
--
--   1) pcp.metas_producao: cada "Salvar no banco" da Folha de
--      Apontamentos grava, por código de peça, a meta mínima /
--      padrão / máxima + tempos + variação, com data e cronoanalista.
--      Histórico completo; a "vigente" é a mais nova por
--      peça + operação + equipamento (view v_metas_vigentes).
--   2) pcp.recursos.processo_manual: marca os processos manuais
--      (Solda, Montagem, Dobradeiras EMT/BLM, OMP) pra destacar
--      o alerta de variação.
--   3) pcp.v_operacao_equipamento: combinações operação × equipamento
--      já usadas no histórico, pra folha avisar combinação estranha.
--
-- Rodar no SQL Editor do Supabase SMERP. Idempotente.
-- ============================================================

-- ---------- 1) METAS DE PRODUÇÃO ----------
create table if not exists pcp.metas_producao (
  id uuid primary key default gen_random_uuid(),
  codigo text not null,
  descricao text,
  operacao text not null,
  equipamento text not null,
  data date not null,
  turno_horas int not null,
  fadiga_pct numeric,                    -- null = sem fadiga
  n_validas int not null,
  n_descartadas int not null default 0,
  tempo_min_seg numeric not null,        -- por PEÇA (já com fadiga)
  tempo_med_seg numeric not null,
  tempo_max_seg numeric not null,
  pecas_hora_min numeric not null,
  pecas_hora_pad numeric not null,
  pecas_hora_max numeric not null,
  meta_dia_min int not null,
  meta_dia_pad int not null,
  meta_dia_max int not null,
  variacao_pct numeric not null,
  operador text,                         -- quem foi medido
  cronoanalista text,                    -- quem mediu (nome/e-mail do usuário logado)
  folha_pagina_id uuid references pcp.folha_paginas(id) on delete set null,
  created_by uuid default auth.uid() references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  check (meta_dia_min <= meta_dia_pad and meta_dia_pad <= meta_dia_max)
);
create index if not exists idx_pcp_metas_chave
  on pcp.metas_producao (upper(codigo), operacao, equipamento, created_at desc);

alter table pcp.metas_producao enable row level security;

drop policy if exists "auth read metas" on pcp.metas_producao;
create policy "auth read metas" on pcp.metas_producao
  for select to authenticated using (pcp.has_access(auth.uid()));

-- mesma regra de pcp.cronoanalises: só PCP/admin grava
drop policy if exists "pcp write metas" on pcp.metas_producao;
create policy "pcp write metas" on pcp.metas_producao
  for all to authenticated
  using (pcp.is_pcp(auth.uid()))
  with check (pcp.is_pcp(auth.uid()));

grant select, insert, update, delete on pcp.metas_producao to authenticated, service_role;

create or replace view pcp.v_metas_vigentes with (security_invoker = true) as
select distinct on (upper(codigo), operacao, equipamento) *
from pcp.metas_producao
order by upper(codigo), operacao, equipamento, created_at desc;

grant select on pcp.v_metas_vigentes to authenticated, service_role;

-- ---------- 2) PROCESSO MANUAL ----------
alter table pcp.recursos add column if not exists processo_manual boolean not null default false;

update pcp.recursos set processo_manual = true
where processo_manual = false
  and (nome_maquina ilike '%MAQUINA DE SOLDA%'
    or nome_maquina ilike 'MONTAGEM%'
    or nome_maquina ilike 'DOBRADEIRA MANUAL EMT%'
    or nome_maquina ilike 'DOBRADEIRA BLM%'
    or nome_maquina ilike 'OMP%');

-- ---------- 3) OPERAÇÃO × EQUIPAMENTO JÁ USADOS ----------
create index if not exists idx_pcp_crono_op_eq on pcp.cronoanalises (operacao, equipamento);

create or replace view pcp.v_operacao_equipamento with (security_invoker = true) as
select operacao, equipamento, count(*)::int as medicoes
from pcp.cronoanalises
where operacao is not null and equipamento is not null
group by operacao, equipamento;

grant select on pcp.v_operacao_equipamento to authenticated, service_role;

notify pgrst, 'reload schema';

-- ============================================================
-- TESTE
--   select nome_maquina from pcp.recursos where processo_manual order by 1;
--   select * from pcp.v_operacao_equipamento where operacao like '0008%';
--   select * from pcp.v_metas_vigentes order by created_at desc limit 20;
--
-- REVERSÃO
--   drop view if exists pcp.v_metas_vigentes;
--   drop table if exists pcp.metas_producao;
--   drop view if exists pcp.v_operacao_equipamento;
--   drop index if exists pcp.idx_pcp_crono_op_eq;
--   alter table pcp.recursos drop column if exists processo_manual;
-- ============================================================
