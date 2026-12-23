-- =====================================================================
-- PCP / CODI: módulo "Produção do dia" (pedido do Goubiah, Prompt 3, 23/12/2026)
--
-- Guarda a produção por hora por item e o histórico de paradas que vêm dos
-- relatórios do CODI (PDF ou Excel), mais os cadastros editáveis:
-- nomes da mesma máquina, classe de cada código de parada, turno e limites.
-- O cálculo (eficiência, ritmo, Gantt...) é feito no app e é recalculável.
-- Não mexe em cronoanálise, metas nem padrões.
--
-- Idempotente. Rodar no SQL Editor de uma vez. No fim mostra a conferência.
-- =====================================================================

-- ---------- Configuração (uma linha só) ----------
create table if not exists pcp.codi_config (
  id                 int primary key default 1 check (id = 1),
  turno_ini          time    not null default '07:30',
  turno_fim          time    not null default '17:00',
  extra_fim          time    not null default '19:00',
  hora_ini_prod      int     not null default 7,    -- peças das 7h às 19h contam como do turno
  hora_fim_prod      int     not null default 19,
  almoco_min         int     not null default 60,   -- 1 h de almoço é programada
  almoco_outro_min   int     not null default 45,   -- parada de 45 min a 2 h perto do almoço
  almoco_outro_max   int     not null default 120,
  almoco_janela_ini  time    not null default '12:00',
  almoco_janela_fim  time    not null default '13:00',
  coerente_pct       numeric not null default 10,
  atencao_pct        numeric not null default 25,
  crono_min_leituras int     not null default 10,
  pouca_base_min     int     not null default 15,
  pouca_base_pecas   int     not null default 5,
  faixa_solda_pct    numeric not null default 10,
  empate_pct         numeric not null default 5,
  updated_at         timestamptz not null default now(),
  updated_by         uuid default auth.uid()
);
insert into pcp.codi_config (id) values (1) on conflict (id) do nothing;

-- ---------- Classe de cada código de parada ----------
-- programada | perda | almoco (1 h programada POR TURNO: almoço no turno 1, janta no extra; o que passar é perda)
-- fora_escala_no_extra: "Fora de operação" no extra não conta como perda
create table if not exists pcp.codi_paradas_classe (
  cod                  int primary key,
  motivo               text not null,
  classe               text not null default 'perda' check (classe in ('programada','perda','almoco')),
  fora_escala_no_extra boolean not null default false,
  updated_at           timestamptz not null default now(),
  updated_by           uuid default auth.uid()
);
insert into pcp.codi_paradas_classe (cod, motivo, classe, fora_escala_no_extra) values
  (0,   'MICRO_PARADA',                       'perda',      false),
  (1,   'REUNIÃO/ DDS',                       'programada', false),
  (2,   'ALMOÇO/JANTA',                       'almoco',     false),
  (3,   'BANHEIRO/AGUA',                      'perda',      false),
  (4,   'MANUTENÇÃO PREVENTIVA',              'programada', false),
  (5,   'MANUTENÇÃO CORRETIVA / MECANICA',    'perda',      false),
  (8,   'ABASTECIMENTO',                      'perda',      false),
  (9,   'FALTA DE PALETEIRA',                 'perda',      false),
  (10,  'SETUP',                              'perda',      false),
  (11,  'FALTA DE GAIOLA/ TROCA DE GAIOLA',   'perda',      false),
  (12,  'FORA DE OPERAÇÃO',                   'perda',      true),
  (13,  'FALTA DE GÁS',                       'perda',      false),
  (14,  'FALTA DE AR COMPRIMIDO',             'perda',      false),
  (15,  'FALTA DE MATERIA PRIMA',             'perda',      false),
  (16,  'FALTA DE MÃO DE OBRA',               'perda',      false),
  (18,  'AJUSTE MÁQUINA',                     'perda',      false),
  (19,  'FALTA DE PEÇAS.',                    'perda',      false),
  (20,  'LIMPEZA E ORGANIZAÇÃO',              'perda',      false),
  (21,  'ENGENHARIA / DESENVOLVIMENTO',       'perda',      false),
  (22,  'MANUTENÇÃO CORRETIVA / MOTIVO',      'perda',      false),
  (25,  'FALTA DE ÁGUA',                      'perda',      false),
  (32,  'DESCANSO (PAUSA)',                   'programada', false),
  (100, 'PADRÃO(FALTA DE APONTAMENTO)',       'perda',      false)
on conflict (cod) do nothing;

-- ---------- Nomes da mesma máquina (CODI x PCP) ----------
-- tipo: maquina | box_manual | robo | voltas (linha que conta voltas, fica fora da eficiência)
create table if not exists pcp.codi_alias (
  id               uuid primary key default gen_random_uuid(),
  nome_codi        text not null unique,
  equipamentos     text[] not null default '{}', -- todos os nomes desta máquina na cronoanálise
  setor            text not null default 'Metalurgia',
  tipo             text not null default 'maquina' check (tipo in ('maquina','box_manual','robo','voltas')),
  grupo_operacao   text,             -- corte, dobra, solda, embalagem... (compara só o mesmo grupo)
  conta_eficiencia boolean not null default true,
  ordem            int not null default 100,
  created_at       timestamptz not null default now(),
  created_by       uuid default auth.uid() references auth.users(id) on delete set null,
  updated_at       timestamptz not null default now()
);
insert into pcp.codi_alias (nome_codi, equipamentos, setor, tipo, grupo_operacao, conta_eficiencia, ordem) values
  ('LX-K6 151', array['104 — LASER K6 151', '151 — LX-K6 151', 'K6 151', 'Laser K6-151', 'LASER k6 151', 'LASER K6 151']::text[], 'Metalurgia', 'maquina', 'corte', true, 10),
  ('LX-K6 152', array['152 — LX-K6 152', 'LASER K6 152']::text[], 'Metalurgia', 'maquina', 'corte', true, 11),
  ('LASER VITERBO', array['106 — LASER VITERBO', '150 — LASER VITERBO', 'Laser VITERBO', 'LASER VITERBO', 'VITERBO']::text[], 'Metalurgia', 'maquina', 'corte', true, 12),
  ('MÁQUINA OMP', array['100 — MÁQUINA DE CORTE 02 - OMP', '100 MÁQUINA DE CORTE 02 - OMP', '100 — MÁQUINA OMP', 'MAQUINA DE CORTE OMP', 'OMP', 'OMP (MAQUINA DE CORTE A DISCO DE SERRA)', 'OMP (Serra)']::text[], 'Metalurgia', 'maquina', 'corte', true, 13),
  ('DOBRADEIRA BLM', array['156 — DOBRADEIRA BLM', 'DOBRADEIRA BLM']::text[], 'Metalurgia', 'maquina', 'dobra', true, 20),
  ('DOBRADEIRA EMT', array['EMT', '133 — DOBRADEIRA EMT', 'DOBRADEIRA EMT', 'DOBRADEIRA MANUAL EMT']::text[], 'Metalurgia', 'maquina', 'dobra', true, 21),
  ('DOBRADEIRA ROBÓTICA', array['102 — CÉLULA ROBÓTICA', '102 — DOBRADEIRA ROBÓTICA', 'CELULA DE ROBOTICA EMT', 'CELULA ROBOTICA EMT', 'DOBRADEIRA ROBOTICA EMT']::text[], 'Metalurgia', 'maquina', 'dobra', true, 22),
  ('BOX SOLDA 1', array['111 BOX SOLDA MANUAL 1', '113 — BOX SOLDA 1', '1 MAQUINA DE SOLDA Nº1', 'BOX DE SOLDA 1 LADO 1', 'BOX DE SOLDA 1 LADO 2', 'BOX DE SOLDA Nº1', 'BOX MANUAL Nº1', 'SOLDA MANUAL BOX Nº1', 'SOLDA MANUAL DO BOX Nº1']::text[], 'Solda', 'box_manual', 'solda', true, 31),
  ('BOX SOLDA 2', array['114 — BOX SOLDA 2', '2 MAQUINA DE SOLDA Nº2', 'BOX DE SOLDA 2 LADO 1', 'BOX DE SOLDA 2 LADO 2', 'BOX DE SOLDA Nº2', 'BOX MANUAL Nº2', 'BOX Nº2', 'BOX SOLDA 2 LADO 1', 'SOLDA MANUAL BOX 2', 'SOLDA MANUAL BOX Nª2', 'SOLDA MANUAL BOX Nº2', 'SOLDA MANUAL DO BOX Nª2', 'SOLDA MANUAL DO BOX Nº2', 'SOLDA MANUAL DO BOXNº2', 'SOLDA MANUAL NO BOX Nº2']::text[], 'Solda', 'box_manual', 'solda', true, 32),
  ('BOX SOLDA 3', array['115 — BOX SOLDA 3', '3 MAQUINA DE SOLDA Nº3', 'BOX DE SOLDA MANUAL 3', 'BOX DE SOLDA MANUAL Nº3', 'BOX DE SOLDA Nº3', 'BOX MANUAL Nº3', 'BOX Nº3', 'Box Solda 03', 'SOLADA MANUAL DO BOX Nº3', 'SOLDA MANUAL BOX Nº3', 'SOLDA MANUAL DO BOX Nº 3', 'SOLDA MANUAL DO BOX Nº3', 'SOLDA MANUAL DO BOXNº3', 'SOLDA MANUAL NO BOX Nº3', 'SOLDA MNAUAL DO BOX Nº3']::text[], 'Solda', 'box_manual', 'solda', true, 33),
  ('BOX SOLDA 4', array['162 — BOX SOLDA 4', '4 MAQUINA DE SOLDA Nº4', 'BOX4', 'BOX DE SOLDA MANUAL 4', 'BOX DE SOLDA Nº4', 'BOX MANUAL Nº4', 'BOX Nº4', 'SOLDA MANUAL BOX Nº4', 'SOLDA MANUAL DO BOX Nª4', 'SOLDA MANUAL DO BOX Nº4', 'SOLDA MANUAL NO BOX Nº4', 'SOLDA MNAUAL DO BOX Nº4']::text[], 'Solda', 'box_manual', 'solda', true, 34),
  ('BOX SOLDA 5', array['163 — BOX SOLDA 5', '5 MAQUINA DE SOLDA Nº5', 'BOX DE SOLDA MANUAL 5', 'BOX DE SOLDA MANUAL Nº5', 'BOX DE SOLDA Nº5', 'BOX MANUAL Nº5', 'BOX Nº5', 'SOLADA MANUAL DO BOX Nº5', 'SOLDA MANUAL BOX Nª5', 'SOLDA MANUAL BOX Nº5', 'SOLDA MANUAL DO BOX Nª5', 'SOLDA MANUAL DO BOX Nº5', 'SOLDA MNAUAL DO BOX Nº5']::text[], 'Solda', 'box_manual', 'solda', true, 35),
  ('BOX SOLDA 6', array['164 — BOX SOLDA 6', '6 MAQUINA DE SOLDA Nº6', 'BOX MANUAL Nº6', 'BOX Nº6', 'SOLDA MANUAL BOX Nº6', 'SOLDA MANUAL DO BOX Nº6']::text[], 'Solda', 'box_manual', 'solda', true, 36),
  ('BOX SOLDA 7', array['7 MAQUINA DE SOLDA Nº7', 'BOX 07', 'BOX DE SOLDA MANUAL 7']::text[], 'Solda', 'box_manual', 'solda', true, 37),
  ('ROBÔ SOLDA Nº2', array['154 — ROBÔ SOLDA Nº2', 'ROBO2 LADO 1', 'ROBO2 LADO 2', 'ROBO DE SOLDA 2 LADO 1', 'ROBÔ DE SOLDA 2 LADO 1', 'ROBO DE SOLDA 2 LADO 2', 'ROBÔ DE SOLDA 2 LADO 2', 'ROBO DE SOLDA Nº2', 'ROBO DE SOLDA Nº2 LADO 1', 'ROBO DE SOLDA Nº2 LADO 2', 'ROBO DE SOLDA Nº2 LADO2', 'ROBO Nº2', 'ROBÔ SOLDA Nº2']::text[], 'Robô de solda', 'robo', 'solda_robo', true, 40),
  ('TRATAMENTO POR ASPERSÃO', array['TRATAMENTO']::text[], 'Tratamento', 'voltas', 'tratamento', false, 50),
  ('CABINE DE PINTURA', array[]::text[], 'Pintura', 'voltas', 'pintura', false, 60),
  ('EMBALADEIRA', array['142 — EMBALADEIRA', 'EMBALADEIRA']::text[], 'Embalagem', 'maquina', 'embalagem', true, 70)
on conflict (nome_codi) do nothing;

-- ---------- Produção por hora por item ----------
create table if not exists pcp.codi_producao_hora (
  id           uuid primary key default gen_random_uuid(),
  dia          date not null,
  recurso      text not null,          -- nome como vem do CODI
  item         text not null,
  descricao    text,
  hora         smallint not null check (hora between 0 and 23),
  boas         numeric not null default 0,
  ruins        numeric not null default 0,
  total        numeric not null default 0,
  estimada     numeric not null default 0,
  gerado_em    timestamptz,            -- "Relatório gerado em" do CODI
  arquivo      text,
  importado_em timestamptz not null default now(),
  importado_por uuid default auth.uid() references auth.users(id) on delete set null,
  unique (dia, recurso, item, hora)
);
create index if not exists idx_pcp_codi_prod_dia on pcp.codi_producao_hora (dia, recurso);
create index if not exists idx_pcp_codi_prod_item on pcp.codi_producao_hora (item);

-- ---------- Histórico de paradas ----------
create table if not exists pcp.codi_paradas (
  id               uuid primary key default gen_random_uuid(),
  dia              date not null,
  recurso          text not null,
  turno            text,
  cod              int,
  motivo           text,
  inicio           timestamp not null,  -- horário local da fábrica
  fim              timestamp not null,
  horas            numeric,
  gerado_em        timestamptz,
  arquivo          text,
  motivo_corrigido text,                -- correção do líder (o original não muda)
  classe_corrigida text check (classe_corrigida is null or classe_corrigida in ('programada','perda','almoco')),
  corrigido_por    text,
  corrigido_em     timestamptz,
  importado_em     timestamptz not null default now(),
  importado_por    uuid default auth.uid() references auth.users(id) on delete set null
);
create index if not exists idx_pcp_codi_par_dia on pcp.codi_paradas (dia, recurso);

-- ---------- Registro de cada importação ----------
create table if not exists pcp.codi_importacoes (
  id         uuid primary key default gen_random_uuid(),
  dia        date not null,
  arquivos   text[] not null default '{}',
  recursos   int not null default 0,
  itens      int not null default 0,
  paradas    int not null default 0,
  ignorados  int not null default 0,     -- itens que já tinham relatório mais novo
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid() references auth.users(id) on delete set null
);

-- ---------- updated_at ----------
create or replace function pcp.codi_touch_updated() returns trigger
language plpgsql set search_path = pcp, public as $$
begin new.updated_at = now(); new.updated_by = auth.uid(); return new; end $$;
drop trigger if exists codi_config_touch on pcp.codi_config;
create trigger codi_config_touch before update on pcp.codi_config for each row execute function pcp.codi_touch_updated();
drop trigger if exists codi_classe_touch on pcp.codi_paradas_classe;
create trigger codi_classe_touch before update on pcp.codi_paradas_classe for each row execute function pcp.codi_touch_updated();
create or replace function pcp.codi_alias_touch() returns trigger
language plpgsql set search_path = pcp, public as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists codi_alias_touch on pcp.codi_alias;
create trigger codi_alias_touch before update on pcp.codi_alias for each row execute function pcp.codi_alias_touch();

-- ---------- RLS: ler = quem tem o PCP; escrever = PCP/admin ----------
alter table pcp.codi_config         enable row level security;
alter table pcp.codi_paradas_classe enable row level security;
alter table pcp.codi_alias          enable row level security;
alter table pcp.codi_producao_hora  enable row level security;
alter table pcp.codi_paradas        enable row level security;
alter table pcp.codi_importacoes    enable row level security;

do $$
declare t text;
begin
  foreach t in array array['codi_config','codi_paradas_classe','codi_alias','codi_producao_hora','codi_paradas','codi_importacoes'] loop
    execute format('drop policy if exists "codi leitura" on pcp.%I', t);
    execute format('create policy "codi leitura" on pcp.%I for select to authenticated using (pcp.has_access(auth.uid()))', t);
    execute format('drop policy if exists "codi escrita" on pcp.%I', t);
    execute format('create policy "codi escrita" on pcp.%I for all to authenticated using (pcp.is_pcp(auth.uid())) with check (pcp.is_pcp(auth.uid()))', t);
  end loop;
end $$;

grant select, insert, update, delete on
  pcp.codi_config, pcp.codi_paradas_classe, pcp.codi_alias,
  pcp.codi_producao_hora, pcp.codi_paradas, pcp.codi_importacoes
  to authenticated;

-- ---------- Importação atômica ----------
-- p_producao: [{dia, recurso, item, descricao, hora, boas, ruins, total, estimada, gerado_em, arquivo}]
-- p_paradas:  [{dia, recurso, turno, cod, motivo, inicio, fim, horas, gerado_em, arquivo}]
-- Regras: mesmo recurso+dia+item duas vezes -> fica o gerado por último (nunca soma);
--         paradas de um recurso+dia são substituídas, mantendo as correções do líder.
create or replace function pcp.codi_importar(p_producao jsonb, p_paradas jsonb, p_arquivos text[] default '{}')
returns jsonb
language plpgsql
security invoker
set search_path = pcp, public
as $$
declare
  k record;
  n_itens int := 0; n_ign int := 0; n_par int := 0;
  v_dia date;
begin
  if not pcp.is_pcp(auth.uid()) then
    raise exception 'Só o PCP pode importar os relatórios do CODI.';
  end if;

  -- Produção: por recurso + dia + item
  for k in
    select (x->>'dia')::date dia, x->>'recurso' recurso, x->>'item' item, max((x->>'gerado_em')::timestamptz) gerado_em
      from jsonb_array_elements(coalesce(p_producao, '[]'::jsonb)) x
     group by 1, 2, 3
  loop
    v_dia := k.dia;
    if exists (select 1 from pcp.codi_producao_hora
                where dia = k.dia and recurso = k.recurso and item = k.item
                  and gerado_em is not null and k.gerado_em is not null and gerado_em > k.gerado_em) then
      n_ign := n_ign + 1;
      continue;
    end if;
    delete from pcp.codi_producao_hora where dia = k.dia and recurso = k.recurso and item = k.item;
    insert into pcp.codi_producao_hora (dia, recurso, item, descricao, hora, boas, ruins, total, estimada, gerado_em, arquivo)
    select (x->>'dia')::date, x->>'recurso', x->>'item', x->>'descricao', (x->>'hora')::smallint,
           coalesce((x->>'boas')::numeric, 0), coalesce((x->>'ruins')::numeric, 0),
           coalesce((x->>'total')::numeric, 0), coalesce((x->>'estimada')::numeric, 0),
           (x->>'gerado_em')::timestamptz, x->>'arquivo'
      from jsonb_array_elements(p_producao) x
     where (x->>'dia')::date = k.dia and x->>'recurso' = k.recurso and x->>'item' = k.item;
    n_itens := n_itens + 1;
  end loop;

  -- Paradas: por recurso + dia (substitui, levando as correções)
  for k in
    select distinct (x->>'dia')::date dia, x->>'recurso' recurso
      from jsonb_array_elements(coalesce(p_paradas, '[]'::jsonb)) x
  loop
    v_dia := k.dia;
    create temp table if not exists _codi_corr (inicio timestamp, cod int, motivo_corrigido text, classe_corrigida text, corrigido_por text, corrigido_em timestamptz) on commit drop;
    delete from _codi_corr;
    insert into _codi_corr
      select inicio, cod, motivo_corrigido, classe_corrigida, corrigido_por, corrigido_em
        from pcp.codi_paradas
       where dia = k.dia and recurso = k.recurso and (motivo_corrigido is not null or classe_corrigida is not null);
    delete from pcp.codi_paradas where dia = k.dia and recurso = k.recurso;
    insert into pcp.codi_paradas (dia, recurso, turno, cod, motivo, inicio, fim, horas, gerado_em, arquivo,
                                  motivo_corrigido, classe_corrigida, corrigido_por, corrigido_em)
    select (x->>'dia')::date, x->>'recurso', x->>'turno', (x->>'cod')::int, x->>'motivo',
           (x->>'inicio')::timestamp, (x->>'fim')::timestamp, (x->>'horas')::numeric,
           (x->>'gerado_em')::timestamptz, x->>'arquivo',
           c.motivo_corrigido, c.classe_corrigida, c.corrigido_por, c.corrigido_em
      from jsonb_array_elements(p_paradas) x
      left join _codi_corr c on c.inicio = (x->>'inicio')::timestamp and c.cod = (x->>'cod')::int
     where (x->>'dia')::date = k.dia and x->>'recurso' = k.recurso;
    get diagnostics n_par = row_count;
  end loop;

  select count(*) into n_par from jsonb_array_elements(coalesce(p_paradas, '[]'::jsonb));
  if v_dia is not null then
    insert into pcp.codi_importacoes (dia, arquivos, recursos, itens, paradas, ignorados)
    values (v_dia, coalesce(p_arquivos, '{}'),
            (select count(distinct r) from (
               select x->>'recurso' r from jsonb_array_elements(coalesce(p_producao,'[]'::jsonb)) x
               union select x->>'recurso' from jsonb_array_elements(coalesce(p_paradas,'[]'::jsonb)) x) u),
            n_itens, n_par, n_ign);
  end if;
  return jsonb_build_object('itens', n_itens, 'ignorados', n_ign, 'paradas', n_par);
end $$;

revoke all on function pcp.codi_importar(jsonb, jsonb, text[]) from public, anon;
grant execute on function pcp.codi_importar(jsonb, jsonb, text[]) to authenticated;

notify pgrst, 'reload schema';

-- ---------- Conferência ----------
select
  (select count(*) from pcp.codi_config)         as config,
  (select count(*) from pcp.codi_paradas_classe) as classes_parada,
  (select count(*) from pcp.codi_alias)          as nomes_maquina,
  (select count(*) from pcp.codi_alias a where cardinality(a.equipamentos) = 0) as maquinas_sem_nome_na_crono;

-- =====================================================================
-- REVERSÃO:
-- drop function if exists pcp.codi_importar(jsonb, jsonb, text[]);
-- drop table if exists pcp.codi_importacoes, pcp.codi_paradas, pcp.codi_producao_hora,
--   pcp.codi_alias, pcp.codi_paradas_classe, pcp.codi_config;
-- drop function if exists pcp.codi_touch_updated(), pcp.codi_alias_touch();
-- =====================================================================
