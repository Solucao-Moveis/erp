-- =============================================================================
-- Manutenção: categorias de falha viram TABELA (antes: enum fixo)
-- -----------------------------------------------------------------------------
-- Permite criar categorias novas pelo app (admin + técnico de manutenção),
-- renomear/desativar (só admin). "Inválido" é categoria de sistema: não pode
-- ser renomeada nem desativada (é ela que tira a OS dos relatórios).
--
-- O que faz:
--   1. cria manutencao.categorias_falha com as 6 categorias atuais
--   2. troca ordens_servico.categoria_falha de enum -> text, com FK pra tabela
--      (os valores gravados NÃO mudam: 'falha_eletrica' continua 'falha_eletrica')
--   3. RLS sem using(true)
-- Idempotente: pode rodar de novo.
-- Rodar no SQL Editor do SMERP. Depois disso o app passa a ler a lista daqui.
-- =============================================================================

create table if not exists manutencao.categorias_falha (
  id          uuid primary key default gen_random_uuid(),
  valor       text not null unique,          -- o que fica gravado na OS
  nome        text not null,                 -- o que aparece na tela
  ativo       boolean not null default true, -- desativada some do menu, OS antigas mantêm
  sistema     boolean not null default false,-- 'invalido': não renomeia nem desativa
  ordem       int not null default 100,
  created_at  timestamptz not null default now(),
  created_by  uuid default auth.uid() references auth.users(id) on delete set null,
  updated_at  timestamptz not null default now(),
  constraint categorias_falha_nome_ok check (length(btrim(nome)) between 2 and 60),
  constraint categorias_falha_valor_ok check (valor ~ '^[a-z0-9_]{2,60}$')
);

-- nome repetido (ignorando maiúscula/espaço) não entra
create unique index if not exists idx_manutencao_categorias_falha_nome
  on manutencao.categorias_falha (lower(btrim(nome)));

drop trigger if exists categorias_falha_updated_at on manutencao.categorias_falha;
create trigger categorias_falha_updated_at
  before update on manutencao.categorias_falha
  for each row execute function manutencao.update_updated_at();

insert into manutencao.categorias_falha (valor, nome, ordem, sistema) values
  ('desgaste_componente', 'Desgaste de componente', 10, false),
  ('falha_eletrica',      'Falha elétrica',         20, false),
  ('ajuste_regulagem',    'Ajuste/Regulagem',       30, false),
  ('falha_mecanica',      'Falha mecânica',         40, false),
  ('falha_programa',      'Falha no programa',      50, false),
  ('invalido',            'Inválido (não conta nos relatórios)', 999, true)
on conflict (valor) do nothing;

-- ── coluna da OS: enum -> text + FK ──────────────────────────────────────────
do $$
begin
  if (select udt_name from information_schema.columns
       where table_schema = 'manutencao' and table_name = 'ordens_servico'
         and column_name = 'categoria_falha') = 'categoria_falha' then
    alter table manutencao.ordens_servico
      alter column categoria_falha type text using categoria_falha::text;
  end if;
end $$;

alter table manutencao.ordens_servico
  drop constraint if exists ordens_servico_categoria_falha_fkey;
alter table manutencao.ordens_servico
  add constraint ordens_servico_categoria_falha_fkey
  foreign key (categoria_falha) references manutencao.categorias_falha(valor)
  on update cascade on delete restrict;

-- ── RLS ──────────────────────────────────────────────────────────────────────
alter table manutencao.categorias_falha enable row level security;
grant select, insert, update on manutencao.categorias_falha to authenticated;
grant all on manutencao.categorias_falha to service_role;

drop policy if exists categorias_falha_sel on manutencao.categorias_falha;
create policy categorias_falha_sel on manutencao.categorias_falha
  for select to authenticated
  using (
    manutencao.has_access((select auth.uid()))
    or manutencao.has_role((select auth.uid()), 'admin')
    or manutencao.has_role((select auth.uid()), 'manutencao')
  );

-- criar: admin ou técnico de manutenção; nunca categoria de sistema
drop policy if exists categorias_falha_ins on manutencao.categorias_falha;
create policy categorias_falha_ins on manutencao.categorias_falha
  for insert to authenticated
  with check (
    (manutencao.has_role((select auth.uid()), 'admin')
      or manutencao.has_role((select auth.uid()), 'manutencao'))
    and sistema = false and ativo = true
  );

-- renomear/desativar: só admin; categoria de sistema não mexe
drop policy if exists categorias_falha_upd on manutencao.categorias_falha;
create policy categorias_falha_upd on manutencao.categorias_falha
  for update to authenticated
  using (manutencao.has_role((select auth.uid()), 'admin') and sistema = false)
  with check (manutencao.has_role((select auth.uid()), 'admin') and sistema = false);

-- sem policy de delete: ninguém apaga (desativar no lugar)

notify pgrst, 'reload schema';

-- =============================================================================
-- REVERSÃO (só se nenhuma OS usar categoria criada depois desta migration):
--   alter table manutencao.ordens_servico drop constraint ordens_servico_categoria_falha_fkey;
--   alter table manutencao.ordens_servico
--     alter column categoria_falha type manutencao.categoria_falha
--     using categoria_falha::manutencao.categoria_falha;
--   drop table manutencao.categorias_falha;
--   notify pgrst, 'reload schema';
-- (o enum manutencao.categoria_falha NÃO é apagado aqui, fica pra essa volta)
-- =============================================================================
