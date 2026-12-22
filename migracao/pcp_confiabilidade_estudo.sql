-- ============================================================
-- PCP (app timestamp) · Cronoanálise: confiabilidade do estudo
-- Pedido do Goubiah (Desenvolvimento, 15/12/2026), FASE 2.
--
-- O tempo cronometrado é do POSTO INTEIRO. A meta gravada em
-- pcp.metas_producao passa a guardar também:
--   pessoas no posto, dupla, meta por pessoa (ou dupla),
--   CV %, leituras necessárias (±5% / 95%), confiabilidade %,
--   classificação do estudo e quantas leituras saíram no descarte
--   automático (fora de Q1 − 1,5×IQR .. Q3 + 1,5×IQR).
-- E pcp.cronoanalises guarda quantas pessoas estavam no posto,
-- para o painel do item (Fase 3).
--
-- Rodar no SQL Editor do Supabase SMERP. Idempotente.
-- ============================================================

alter table pcp.metas_producao add column if not exists pessoas_posto int;
alter table pcp.metas_producao add column if not exists trabalho_dupla boolean not null default false;
alter table pcp.metas_producao add column if not exists meta_pessoa_hora numeric;
alter table pcp.metas_producao add column if not exists meta_pessoa_dia int;
alter table pcp.metas_producao add column if not exists cv_pct numeric;
alter table pcp.metas_producao add column if not exists n_necessarias numeric;
alter table pcp.metas_producao add column if not exists confiabilidade_pct numeric;
alter table pcp.metas_producao add column if not exists classificacao text;
alter table pcp.metas_producao add column if not exists n_auto_descartadas int not null default 0;

do $$ begin
  alter table pcp.metas_producao add constraint metas_classificacao_chk check (classificacao is null or classificacao in
    ('Insuficiente','Não confiável','Padrão fechado','Boa','Média','Baixa'));
exception when duplicate_object then null; end $$;

alter table pcp.cronoanalises add column if not exists pessoas_posto int;

-- a view usa "select *": recriar para enxergar as colunas novas
create or replace view pcp.v_metas_vigentes with (security_invoker = true) as
select distinct on (upper(codigo), operacao, equipamento) *
from pcp.metas_producao
order by upper(codigo), operacao, equipamento, created_at desc;

grant select on pcp.v_metas_vigentes to authenticated, service_role;

notify pgrst, 'reload schema';

-- ============================================================
-- TESTE
--   select codigo, pessoas_posto, meta_dia_pad, meta_pessoa_dia, confiabilidade_pct, classificacao
--   from pcp.v_metas_vigentes order by created_at desc limit 20;
--
-- REVERSÃO
--   alter table pcp.metas_producao drop constraint if exists metas_classificacao_chk;
--   alter table pcp.metas_producao drop column if exists pessoas_posto, drop column if exists trabalho_dupla,
--     drop column if exists meta_pessoa_hora, drop column if exists meta_pessoa_dia, drop column if exists cv_pct,
--     drop column if exists n_necessarias, drop column if exists confiabilidade_pct,
--     drop column if exists classificacao, drop column if exists n_auto_descartadas;
--   alter table pcp.cronoanalises drop column if exists pessoas_posto;
--   (e recriar pcp.v_metas_vigentes com o select acima)
-- ============================================================
