-- =====================================================================
-- BIP: cadastro de Motoristas e Caminhões (frete)
-- Motorista e caminhão são cadastros SEPARADOS (motorista troca de caminhão).
-- Os carregamentos continuam guardando o TEXTO (driver / vehicle_plate);
-- o cadastro só alimenta a busca e o tamanho do caminhão no PDF (busca pela placa).
-- Acesso: qualquer usuário com perfil no BIP (bip.has_access), leitura e escrita.
-- Idempotente. Rodar no SQL Editor do Supabase SMERP.
-- =====================================================================

-- updated_at automático
create or replace function bip.touch_updated()
returns trigger language plpgsql set search_path = bip, public as $$
begin
  new.updated_at := now();
  return new;
end $$;

-- ---------------------------------------------------------------------
-- Motoristas
-- ---------------------------------------------------------------------
create table if not exists bip.motoristas (
  id            uuid primary key default gen_random_uuid(),
  nome          text not null,
  transportadora text,
  telefone      text,
  ativo         boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  created_by    uuid default auth.uid() references auth.users(id) on delete set null
);
create unique index if not exists idx_bip_motoristas_nome on bip.motoristas (upper(btrim(nome)));

drop trigger if exists trg_bip_motoristas_touch on bip.motoristas;
create trigger trg_bip_motoristas_touch before update on bip.motoristas
  for each row execute function bip.touch_updated();

-- ---------------------------------------------------------------------
-- Caminhões (medidas em metros)
-- ---------------------------------------------------------------------
create table if not exists bip.caminhoes (
  id             uuid primary key default gen_random_uuid(),
  placa          text not null,
  comprimento_m  numeric(5,2) check (comprimento_m is null or comprimento_m > 0),
  largura_m      numeric(5,2) check (largura_m is null or largura_m > 0),
  altura_m       numeric(5,2) check (altura_m is null or altura_m > 0),
  transportadora text,
  ativo          boolean not null default true,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  created_by     uuid default auth.uid() references auth.users(id) on delete set null
);
-- placa sempre gravada em maiúsculo, sem espaço/traço (o app normaliza também)
create unique index if not exists idx_bip_caminhoes_placa on bip.caminhoes (placa);

drop trigger if exists trg_bip_caminhoes_touch on bip.caminhoes;
create trigger trg_bip_caminhoes_touch before update on bip.caminhoes
  for each row execute function bip.touch_updated();

-- ---------------------------------------------------------------------
-- Permissões + RLS (sem using(true): só quem tem perfil no BIP)
-- ---------------------------------------------------------------------
grant select, insert, update, delete on bip.motoristas, bip.caminhoes to authenticated, service_role;

alter table bip.motoristas enable row level security;
alter table bip.caminhoes  enable row level security;

drop policy if exists "bip motoristas select" on bip.motoristas;
drop policy if exists "bip motoristas insert" on bip.motoristas;
drop policy if exists "bip motoristas update" on bip.motoristas;
drop policy if exists "bip motoristas delete" on bip.motoristas;
create policy "bip motoristas select" on bip.motoristas for select to authenticated
  using (bip.has_access((select auth.uid())));
create policy "bip motoristas insert" on bip.motoristas for insert to authenticated
  with check (bip.has_access((select auth.uid())));
create policy "bip motoristas update" on bip.motoristas for update to authenticated
  using (bip.has_access((select auth.uid()))) with check (bip.has_access((select auth.uid())));
create policy "bip motoristas delete" on bip.motoristas for delete to authenticated
  using (bip.has_access((select auth.uid())));

drop policy if exists "bip caminhoes select" on bip.caminhoes;
drop policy if exists "bip caminhoes insert" on bip.caminhoes;
drop policy if exists "bip caminhoes update" on bip.caminhoes;
drop policy if exists "bip caminhoes delete" on bip.caminhoes;
create policy "bip caminhoes select" on bip.caminhoes for select to authenticated
  using (bip.has_access((select auth.uid())));
create policy "bip caminhoes insert" on bip.caminhoes for insert to authenticated
  with check (bip.has_access((select auth.uid())));
create policy "bip caminhoes update" on bip.caminhoes for update to authenticated
  using (bip.has_access((select auth.uid()))) with check (bip.has_access((select auth.uid())));
create policy "bip caminhoes delete" on bip.caminhoes for delete to authenticated
  using (bip.has_access((select auth.uid())));

-- ---------------------------------------------------------------------
-- Cadastro inicial (pedido da expedição em 02/12/2026)
-- ---------------------------------------------------------------------
insert into bip.motoristas (nome) values ('RODRIGO GOMES SOARES')
  on conflict do nothing;
insert into bip.caminhoes (placa, comprimento_m, largura_m) values ('AZR0D70', 11.5, 2.5)
  on conflict do nothing;

notify pgrst, 'reload schema';

-- =====================================================================
-- REVERSÃO
--   drop table if exists bip.motoristas;
--   drop table if exists bip.caminhoes;
--   drop function if exists bip.touch_updated();
-- (os carregamentos não dependem dessas tabelas; nada mais quebra)
-- =====================================================================
