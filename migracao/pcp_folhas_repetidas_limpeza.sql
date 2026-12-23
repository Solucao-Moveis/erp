-- =====================================================================
-- PCP / Cronoanálise: limpeza das folhas salvas em duplicidade (23/12/2026)
--
-- Problema: a mesma Folha de Apontamentos foi salva mais de uma vez (mesmo
-- posto, operação, operador e as MESMAS leituras: código, tempo e qtd. de
-- cada linha). Cada cópia gravou as medições de novo em pcp.cronoanalises,
-- e isso infla o banco de tempos (abas Metas, Estrutura, Capacidade e
-- Por experiência). Em 23/12: 86 cópias, 2.410 medições e 3 metas.
--
-- O que faz: fica com a folha MAIS RECENTE de cada grupo repetido e apaga as
-- outras, junto com as medições e metas ligadas a elas. Antes de apagar,
-- guarda tudo no schema "backup" (não exposto na API).
-- O app já não deixa salvar uma folha repetida (deploy de 23/12/2026).
--
-- Rodar no SQL Editor de uma vez. No fim mostra a conferência.
-- =====================================================================

begin;

create schema if not exists backup;
revoke all on schema backup from public, anon, authenticated;

-- Folhas repetidas (todas menos a mais recente de cada grupo)
create table backup.pcp_folhas_repetidas_20261223 as
with s as (
  select p.*,
    (select string_agg(
        upper(trim(coalesce(e->>'codigo',''))) || '|' || trim(coalesce(e->>'tempo','')) || '|' || trim(coalesce(e->>'qtd_final','')),
        '~' order by o)
       from jsonb_array_elements(p.linhas) with ordinality x(e, o)
      where coalesce(e->>'tempo','') <> '' or coalesce(e->>'qtd_final','') <> '') as assinatura
  from pcp.folha_paginas p
), d as (
  select s.*, row_number() over (
    partition by equipamento, operacao, operador, assinatura
    order by created_at desc) as rn
  from s
  where assinatura is not null
)
select * from d where rn > 1;

create table backup.pcp_cronoanalises_repetidas_20261223 as
select c.* from pcp.cronoanalises c
where c.folha_pagina_id in (select id from backup.pcp_folhas_repetidas_20261223);

create table backup.pcp_metas_repetidas_20261223 as
select m.* from pcp.metas_producao m
where m.folha_pagina_id in (select id from backup.pcp_folhas_repetidas_20261223);

revoke all on all tables in schema backup from public, anon, authenticated;

-- Apaga (metas e medições primeiro, depois a página do caderno)
delete from pcp.metas_producao
 where id in (select id from backup.pcp_metas_repetidas_20261223);
delete from pcp.cronoanalises
 where id in (select id from backup.pcp_cronoanalises_repetidas_20261223);
delete from pcp.folha_paginas
 where id in (select id from backup.pcp_folhas_repetidas_20261223);

commit;

-- Conferência (esperado em 23/12: 86 folhas, 2410 medições, 3 metas)
select
  (select count(*) from backup.pcp_folhas_repetidas_20261223)       as folhas_apagadas,
  (select count(*) from backup.pcp_cronoanalises_repetidas_20261223) as medicoes_apagadas,
  (select count(*) from backup.pcp_metas_repetidas_20261223)         as metas_apagadas;

-- =====================================================================
-- REVERSÃO (só se precisar desfazer):
-- begin;
-- insert into pcp.folha_paginas
--   select id, data, operacao, equipamento, operador, turno_horas, obs_geral, linhas, stats, created_by, created_at
--   from backup.pcp_folhas_repetidas_20261223;
-- insert into pcp.cronoanalises select * from backup.pcp_cronoanalises_repetidas_20261223;
-- insert into pcp.metas_producao select * from backup.pcp_metas_repetidas_20261223;
-- commit;
-- Depois de confirmar que está tudo certo, apagar o backup:
-- drop table backup.pcp_folhas_repetidas_20261223, backup.pcp_cronoanalises_repetidas_20261223, backup.pcp_metas_repetidas_20261223;
-- =====================================================================
