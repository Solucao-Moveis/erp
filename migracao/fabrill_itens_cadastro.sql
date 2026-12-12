-- ============================================================
-- HORA A HORA (schema fabrill): cadastro de ITENS sem duplicata
-- Rodar no SQL Editor do Supabase SMERP. Pode rodar mais de uma vez.
-- Rodar ANTES do deploy do app.
--
-- Antes: o item do dia era texto livre (cja01, CJA-01, CJA 1 viravam 3 itens).
-- Agora: o PCP escolhe de uma lista (fabrill.items). Item novo passa por uma
-- "chave" que ignora maiúscula, espaço, traço, acento e zero à esquerda:
--   CJA-01, cja 1, CJA01, Cja-001  →  chave "cja1"  →  o banco não deixa repetir.
-- PCP e admin criam item. Só o admin renomeia e junta duplicados.
-- ============================================================
begin;

-- ---------- 1) chave de comparação ----------
create or replace function fabrill.item_key(p text)
returns text language sql immutable set search_path = fabrill, public
as $$
  select regexp_replace(
           regexp_replace(
             translate(lower(coalesce(p, '')),
                       'áàâãäéèêëíìîïóòôõöúùûüçñ',
                       'aaaaaeeeeiiiiooooouuuucn'),
             '[^a-z0-9]', '', 'g'),
           '(^|[^0-9])0+(?=[0-9])', '\1', 'g')
$$;

-- ---------- 2) cadastro de itens ----------
create table if not exists fabrill.items (
  id          uuid primary key default gen_random_uuid(),
  code        text not null check (length(btrim(code)) between 1 and 60),
  description text check (description is null or length(description) <= 160),
  code_key    text generated always as (fabrill.item_key(code)) stored,
  created_by  uuid default auth.uid() references auth.users(id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  check (length(fabrill.item_key(code)) > 0)
);
create unique index if not exists idx_fabrill_items_code_key on fabrill.items (code_key);

drop trigger if exists trg_items_touch on fabrill.items;
create trigger trg_items_touch before update on fabrill.items
  for each row execute function fabrill.touch_updated_at();

-- ---------- 3) item do dia aponta para o cadastro ----------
-- (a tabela area_day_items ainda está vazia: nada a migrar)
alter table fabrill.area_day_items add column if not exists item_id uuid references fabrill.items(id) on delete restrict;
alter table fabrill.area_day_items alter column item_name drop not null;
create index if not exists idx_fabrill_area_day_items_item on fabrill.area_day_items (item_id);

-- ---------- 4) RLS de items ----------
alter table fabrill.items enable row level security;

drop policy if exists items_sel on fabrill.items;
create policy items_sel on fabrill.items for select to authenticated
  using (fabrill.has_access((select auth.uid())) or fabrill.is_pcp((select auth.uid())));
drop policy if exists items_ins on fabrill.items;
create policy items_ins on fabrill.items for insert to authenticated
  with check (fabrill.is_pcp((select auth.uid())) or fabrill.is_admin((select auth.uid())));
drop policy if exists items_upd on fabrill.items;
create policy items_upd on fabrill.items for update to authenticated
  using      (fabrill.is_admin((select auth.uid())))
  with check (fabrill.is_admin((select auth.uid())));
drop policy if exists items_del on fabrill.items;
create policy items_del on fabrill.items for delete to authenticated
  using (fabrill.is_admin((select auth.uid())));

grant select, insert, update, delete on fabrill.items to authenticated;
grant all on fabrill.items to service_role;

-- ---------- 5) juntar duplicados (só admin) ----------
-- Tudo que estava no item "de" passa para o item "para", e o "de" é apagado.
create or replace function fabrill.merge_items(p_de uuid, p_para uuid)
returns integer language plpgsql security definer set search_path = fabrill, public
as $$
declare n integer;
begin
  if not fabrill.is_admin(auth.uid()) then
    raise exception 'Só o administrador pode juntar itens';
  end if;
  if p_de = p_para then
    raise exception 'Escolha dois itens diferentes';
  end if;
  if not exists (select 1 from fabrill.items where id = p_para) then
    raise exception 'Item de destino não existe';
  end if;
  update fabrill.area_day_items set item_id = p_para where item_id = p_de;
  get diagnostics n = row_count;
  delete from fabrill.items where id = p_de;
  return n;
end $$;

revoke all on function fabrill.merge_items(uuid, uuid) from public, anon;
grant execute on function fabrill.merge_items(uuid, uuid) to authenticated;

commit;

notify pgrst, 'reload schema';

-- Conferência: as 4 linhas devem dar "cja1" e a tabela items deve ter RLS + 4 policies
select fabrill.item_key('CJA-01') a, fabrill.item_key('cja 1') b, fabrill.item_key('Cja-001') c, fabrill.item_key('CJA01') d;
select c.relrowsecurity,
       (select count(*) from pg_policies p where p.schemaname = 'fabrill' and p.tablename = 'items') as policies
  from pg_class c join pg_namespace n on n.oid = c.relnamespace
 where n.nspname = 'fabrill' and c.relname = 'items';

-- ---------- Reversão (só se precisar desfazer) ----------
-- drop function if exists fabrill.merge_items(uuid, uuid);
-- alter table fabrill.area_day_items drop column if exists item_id;
-- drop table if exists fabrill.items;
-- drop function if exists fabrill.item_key(text);
