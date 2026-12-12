-- ============================================================
-- HORA A HORA (schema fabrill): pessoas e itens por setor/dia
-- Rodar no SQL Editor do Supabase SMERP. Pode rodar mais de uma vez.
--
-- O PCP informa na tela Metas, para cada setor e dia:
--   * QTD CLB: quantas pessoas trabalharam no setor
--   * itens do dia: nome do item + das X até Y horas
-- O líder não muda nada. Não depende do Forwood.
-- Leitura: quem tem acesso ao Hora a Hora. Gravação: PCP e admin.
-- ============================================================
begin;

-- ---------- 1) pessoas por setor/dia ----------
create table if not exists fabrill.area_day_people (
  id          uuid primary key default gen_random_uuid(),
  area_id     uuid not null references fabrill.areas(id) on delete cascade,
  day         date not null,
  people      smallint not null check (people between 0 and 500),
  created_by  uuid default auth.uid() references auth.users(id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  unique (area_id, day)
);

-- ---------- 2) itens por setor/dia (faixa de horas) ----------
-- start_slot / end_slot = índices de src/lib/time-slots.ts
-- (0 = 08h ... 10 = 19h), os dois inclusivos.
create table if not exists fabrill.area_day_items (
  id          uuid primary key default gen_random_uuid(),
  area_id     uuid not null references fabrill.areas(id) on delete cascade,
  day         date not null,
  item_name   text not null check (length(btrim(item_name)) between 1 and 120),
  start_slot  smallint not null check (start_slot between 0 and 10),
  end_slot    smallint not null check (end_slot between 0 and 10),
  created_by  uuid default auth.uid() references auth.users(id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  check (end_slot >= start_slot)
);

create index if not exists idx_fabrill_area_day_people_day on fabrill.area_day_people (day);
create index if not exists idx_fabrill_area_day_items_area_day on fabrill.area_day_items (area_id, day);
create index if not exists idx_fabrill_area_day_items_nome on fabrill.area_day_items (lower(item_name));

-- ---------- 3) updated_at automático ----------
create or replace function fabrill.touch_updated_at()
returns trigger language plpgsql set search_path = fabrill, public
as $$ begin new.updated_at := now(); return new; end $$;

drop trigger if exists trg_area_day_people_touch on fabrill.area_day_people;
create trigger trg_area_day_people_touch before update on fabrill.area_day_people
  for each row execute function fabrill.touch_updated_at();

drop trigger if exists trg_area_day_items_touch on fabrill.area_day_items;
create trigger trg_area_day_items_touch before update on fabrill.area_day_items
  for each row execute function fabrill.touch_updated_at();

-- ---------- 4) RLS (mesmo padrão de production_goals) ----------
alter table fabrill.area_day_people enable row level security;
alter table fabrill.area_day_items  enable row level security;

drop policy if exists area_day_people_sel on fabrill.area_day_people;
create policy area_day_people_sel on fabrill.area_day_people for select to authenticated
  using (fabrill.has_access((select auth.uid())) or fabrill.is_pcp((select auth.uid())));
drop policy if exists area_day_people_ins on fabrill.area_day_people;
create policy area_day_people_ins on fabrill.area_day_people for insert to authenticated
  with check (fabrill.is_pcp((select auth.uid())) or fabrill.is_admin((select auth.uid())));
drop policy if exists area_day_people_upd on fabrill.area_day_people;
create policy area_day_people_upd on fabrill.area_day_people for update to authenticated
  using      (fabrill.is_pcp((select auth.uid())) or fabrill.is_admin((select auth.uid())))
  with check (fabrill.is_pcp((select auth.uid())) or fabrill.is_admin((select auth.uid())));
drop policy if exists area_day_people_del on fabrill.area_day_people;
create policy area_day_people_del on fabrill.area_day_people for delete to authenticated
  using (fabrill.is_pcp((select auth.uid())) or fabrill.is_admin((select auth.uid())));

drop policy if exists area_day_items_sel on fabrill.area_day_items;
create policy area_day_items_sel on fabrill.area_day_items for select to authenticated
  using (fabrill.has_access((select auth.uid())) or fabrill.is_pcp((select auth.uid())));
drop policy if exists area_day_items_ins on fabrill.area_day_items;
create policy area_day_items_ins on fabrill.area_day_items for insert to authenticated
  with check (fabrill.is_pcp((select auth.uid())) or fabrill.is_admin((select auth.uid())));
drop policy if exists area_day_items_upd on fabrill.area_day_items;
create policy area_day_items_upd on fabrill.area_day_items for update to authenticated
  using      (fabrill.is_pcp((select auth.uid())) or fabrill.is_admin((select auth.uid())))
  with check (fabrill.is_pcp((select auth.uid())) or fabrill.is_admin((select auth.uid())));
drop policy if exists area_day_items_del on fabrill.area_day_items;
create policy area_day_items_del on fabrill.area_day_items for delete to authenticated
  using (fabrill.is_pcp((select auth.uid())) or fabrill.is_admin((select auth.uid())));

grant select, insert, update, delete on fabrill.area_day_people, fabrill.area_day_items to authenticated;
grant all on fabrill.area_day_people, fabrill.area_day_items to service_role;

commit;

notify pgrst, 'reload schema';

-- Conferência: deve mostrar as 2 tabelas com RLS ligado e 4 policies cada
select c.relname, c.relrowsecurity,
       (select count(*) from pg_policies p where p.schemaname = 'fabrill' and p.tablename = c.relname) as policies
  from pg_class c join pg_namespace n on n.oid = c.relnamespace
 where n.nspname = 'fabrill' and c.relname in ('area_day_people', 'area_day_items');

-- ---------- Reversão (só se precisar desfazer) ----------
-- drop table if exists fabrill.area_day_items;
-- drop table if exists fabrill.area_day_people;
-- drop function if exists fabrill.touch_updated_at();
