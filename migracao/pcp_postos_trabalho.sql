-- ============================================================
-- PCP (app timestamp) · Cronoanálise: cadastro de postos de trabalho
-- Pedido do Goubiah (Desenvolvimento, 15/12/2026), FASE 1.
--
-- O cadastro de postos/equipamentos fica na própria tela Recursos
-- (pcp.recursos), sem tabela nova. Colunas novas:
--   processo        corte, dobra, furo, solda, montagem, embalagem...
--   operacoes       códigos das operações que o posto faz (ex.: {0008,0020});
--                   a Folha de Apontamentos avisa operação fora da lista
--   pessoas_min/max pessoas padrão no posto
--   trabalho_dupla  unidade de trabalho = dupla
--   horas_turno     horas disponíveis por turno (meta do dia). ≠ turnos_horas_dia,
--                   que é a capacidade da máquina no dia (simulador)
--   observacao_posto
-- O tipo (máquina ou posto manual) reaproveita processo_manual
-- (criado em pcp_metas_producao.sql).
--
-- Rodar no SQL Editor do Supabase SMERP. Idempotente.
-- ============================================================

alter table pcp.recursos add column if not exists processo text;
alter table pcp.recursos add column if not exists operacoes text[] not null default '{}';
alter table pcp.recursos add column if not exists pessoas_min int not null default 1;
alter table pcp.recursos add column if not exists pessoas_max int not null default 1;
alter table pcp.recursos add column if not exists trabalho_dupla boolean not null default false;
alter table pcp.recursos add column if not exists horas_turno numeric not null default 8;
alter table pcp.recursos add column if not exists observacao_posto text;

do $$ begin
  alter table pcp.recursos add constraint recursos_processo_chk check (processo is null or processo in
    ('corte','dobra','furo','solda','montagem','embalagem','inspecao','tratamento','pintura','marcenaria','outro'));
exception when duplicate_object then null; end $$;

do $$ begin
  alter table pcp.recursos add constraint recursos_pessoas_chk check (pessoas_min >= 1 and pessoas_max >= pessoas_min);
exception when duplicate_object then null; end $$;

do $$ begin
  alter table pcp.recursos add constraint recursos_horas_turno_chk check (horas_turno > 0 and horas_turno <= 24);
exception when duplicate_object then null; end $$;

-- Processo inicial pelo nome/setor (só onde ainda está vazio; o Goubiah ajusta na tela)
update pcp.recursos set processo = case
    when setor_codigo = '212'                                   then 'solda'
    when nome_maquina ilike 'LASER%' or nome_maquina ilike 'OMP%' then 'corte'
    when nome_maquina ilike '%DOBRADEIRA%' or nome_maquina ilike 'CELULA DE ROBOTICA%' then 'dobra'
    when nome_maquina ilike 'FURADEIRA%'                        then 'furo'
    when nome_maquina ilike 'EMBALADEIRA%'                      then 'embalagem'
    when nome_maquina ilike 'INSPE%'                            then 'inspecao'
    when nome_maquina ilike 'MONTAGEM%'                         then 'montagem'
    when setor_codigo = '214'                                   then 'tratamento'
    when setor_codigo = '215'                                   then 'pintura'
    when setor_codigo = '216'                                   then 'marcenaria'
    else null end
where processo is null;

notify pgrst, 'reload schema';

-- ============================================================
-- TESTE
--   select nome_maquina, processo, processo_manual, pessoas_min, pessoas_max, horas_turno, operacoes
--   from pcp.recursos order by setor_codigo, nome_maquina;
--
-- REVERSÃO
--   alter table pcp.recursos drop constraint if exists recursos_processo_chk;
--   alter table pcp.recursos drop constraint if exists recursos_pessoas_chk;
--   alter table pcp.recursos drop constraint if exists recursos_horas_turno_chk;
--   alter table pcp.recursos drop column if exists processo, drop column if exists operacoes,
--     drop column if exists pessoas_min, drop column if exists pessoas_max,
--     drop column if exists trabalho_dupla, drop column if exists horas_turno,
--     drop column if exists observacao_posto;
-- ============================================================
