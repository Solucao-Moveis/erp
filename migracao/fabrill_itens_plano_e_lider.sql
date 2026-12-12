-- ============================================================
-- HORA A HORA (schema fabrill): PCP planeja itens, LÍDER inicia/finaliza
-- Rodar no SQL Editor do Supabase SMERP. Pode rodar mais de uma vez.
-- Rodar ANTES do deploy do app.
--
-- * plano_itens:   o PCP lança, por dia, quais itens e quanto de cada
--                  (por setor; na Montagem, por estação).
-- * item_corridas: o líder inicia um item numa hora, finaliza noutra e
--                  inicia o próximo. Na hora da troca, qtd_ultima_hora diz
--                  quantas peças do item que acabou saíram naquela hora
--                  (o resto da hora vai para o item novo).
-- * area_day_items (PCP marcava "das/até") sai: estava vazia.
-- ============================================================
begin;

-- ---------- 1) plano do PCP ----------
create table if not exists fabrill.plano_itens (
  id          uuid primary key default gen_random_uuid(),
  area_id     uuid not null references fabrill.areas(id) on delete cascade,
  machine_id  uuid references fabrill.machines(id) on delete cascade,  -- só setor por estação
  day         date not null,
  item_id     uuid not null references fabrill.items(id) on delete restrict,
  quantidade  integer not null check (quantidade between 0 and 1000000),
  created_by  uuid default auth.uid() references auth.users(id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  constraint plano_itens_unico unique nulls not distinct (area_id, machine_id, day, item_id)
);
create index if not exists idx_fabrill_plano_itens_day on fabrill.plano_itens (day);
create index if not exists idx_fabrill_plano_itens_item on fabrill.plano_itens (item_id);

drop trigger if exists trg_plano_itens_touch on fabrill.plano_itens;
create trigger trg_plano_itens_touch before update on fabrill.plano_itens
  for each row execute function fabrill.touch_updated_at();

-- ---------- 2) itens iniciados pelo líder ----------
-- start_slot / end_slot = índices de src/lib/time-slots.ts (0 = 08h ... 10 = 19h)
create table if not exists fabrill.item_corridas (
  id              uuid primary key default gen_random_uuid(),
  machine_id      uuid not null references fabrill.machines(id) on delete cascade,
  day             date not null,
  item_id         uuid not null references fabrill.items(id) on delete restrict,
  start_slot      smallint not null check (start_slot between 0 and 10),
  end_slot        smallint check (end_slot between 0 and 10),          -- vazio = rodando
  qtd_ultima_hora integer check (qtd_ultima_hora >= 0),                 -- só na hora da troca
  fora_do_plano   boolean not null default false,
  created_by      uuid default auth.uid() references auth.users(id) on delete set null,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  check (end_slot is null or end_slot >= start_slot)
);
create index if not exists idx_fabrill_item_corridas_machine_day on fabrill.item_corridas (machine_id, day);
create index if not exists idx_fabrill_item_corridas_item on fabrill.item_corridas (item_id);
-- uma máquina não pode ter 2 itens rodando no mesmo dia
create unique index if not exists idx_fabrill_item_corridas_rodando
  on fabrill.item_corridas (machine_id, day) where end_slot is null;

drop trigger if exists trg_item_corridas_touch on fabrill.item_corridas;
create trigger trg_item_corridas_touch before update on fabrill.item_corridas
  for each row execute function fabrill.touch_updated_at();

-- ---------- 3) RLS ----------
alter table fabrill.plano_itens   enable row level security;
alter table fabrill.item_corridas enable row level security;

-- plano: lê quem tem acesso; grava PCP/admin
drop policy if exists plano_itens_sel on fabrill.plano_itens;
create policy plano_itens_sel on fabrill.plano_itens for select to authenticated
  using (fabrill.has_access((select auth.uid())) or fabrill.is_pcp((select auth.uid())));
drop policy if exists plano_itens_ins on fabrill.plano_itens;
create policy plano_itens_ins on fabrill.plano_itens for insert to authenticated
  with check (fabrill.is_pcp((select auth.uid())) or fabrill.is_admin((select auth.uid())));
drop policy if exists plano_itens_upd on fabrill.plano_itens;
create policy plano_itens_upd on fabrill.plano_itens for update to authenticated
  using      (fabrill.is_pcp((select auth.uid())) or fabrill.is_admin((select auth.uid())))
  with check (fabrill.is_pcp((select auth.uid())) or fabrill.is_admin((select auth.uid())));
drop policy if exists plano_itens_del on fabrill.plano_itens;
create policy plano_itens_del on fabrill.plano_itens for delete to authenticated
  using (fabrill.is_pcp((select auth.uid())) or fabrill.is_admin((select auth.uid())));

-- corridas: lê quem tem acesso; grava quem acessa a máquina (líder do setor) ou PCP/admin
drop policy if exists item_corridas_sel on fabrill.item_corridas;
create policy item_corridas_sel on fabrill.item_corridas for select to authenticated
  using (fabrill.has_access((select auth.uid())) or fabrill.is_pcp((select auth.uid())));
drop policy if exists item_corridas_ins on fabrill.item_corridas;
create policy item_corridas_ins on fabrill.item_corridas for insert to authenticated
  with check (fabrill.user_can_access_machine((select auth.uid()), machine_id)
              or fabrill.is_admin((select auth.uid())));
drop policy if exists item_corridas_upd on fabrill.item_corridas;
create policy item_corridas_upd on fabrill.item_corridas for update to authenticated
  using      (fabrill.user_can_access_machine((select auth.uid()), machine_id) or fabrill.is_admin((select auth.uid())))
  with check (fabrill.user_can_access_machine((select auth.uid()), machine_id) or fabrill.is_admin((select auth.uid())));
drop policy if exists item_corridas_del on fabrill.item_corridas;
create policy item_corridas_del on fabrill.item_corridas for delete to authenticated
  using (fabrill.user_can_access_machine((select auth.uid()), machine_id) or fabrill.is_admin((select auth.uid())));

grant select, insert, update, delete on fabrill.plano_itens, fabrill.item_corridas to authenticated;
grant all on fabrill.plano_itens, fabrill.item_corridas to service_role;

-- ---------- 4) "Juntar itens" passa a mexer nas tabelas novas ----------
create or replace function fabrill.merge_items(p_de uuid, p_para uuid)
returns integer language plpgsql security definer set search_path = fabrill, public
as $$
declare n1 integer; n2 integer;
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
  -- plano: se o mesmo setor/dia já tem o item destino, soma as quantidades
  update fabrill.plano_itens d
     set quantidade = d.quantidade + o.quantidade
    from fabrill.plano_itens o
   where o.item_id = p_de and d.item_id = p_para
     and d.area_id = o.area_id and d.day = o.day
     and d.machine_id is not distinct from o.machine_id;
  delete from fabrill.plano_itens o
   where o.item_id = p_de
     and exists (select 1 from fabrill.plano_itens d
                  where d.item_id = p_para and d.area_id = o.area_id and d.day = o.day
                    and d.machine_id is not distinct from o.machine_id);
  update fabrill.plano_itens set item_id = p_para where item_id = p_de;
  get diagnostics n1 = row_count;
  update fabrill.item_corridas set item_id = p_para where item_id = p_de;
  get diagnostics n2 = row_count;
  delete from fabrill.items where id = p_de;
  return n1 + n2;
end $$;

revoke all on function fabrill.merge_items(uuid, uuid) from public, anon;
grant execute on function fabrill.merge_items(uuid, uuid) to authenticated;

-- ---------- 5) sai o "das/até" do PCP (tabela vazia) ----------
do $$
begin
  if exists (select 1 from information_schema.tables
              where table_schema = 'fabrill' and table_name = 'area_day_items') then
    if exists (select 1 from fabrill.area_day_items) then
      raise exception 'fabrill.area_day_items tem dados: não apaguei. Avise o Claude.';
    end if;
    drop table fabrill.area_day_items;
  end if;
end $$;

commit;

notify pgrst, 'reload schema';

-- Conferência: 2 tabelas com RLS e 4 policies cada; area_day_items não existe mais
select c.relname, c.relrowsecurity,
       (select count(*) from pg_policies p where p.schemaname = 'fabrill' and p.tablename = c.relname) as policies
  from pg_class c join pg_namespace n on n.oid = c.relnamespace
 where n.nspname = 'fabrill' and c.relname in ('plano_itens', 'item_corridas', 'area_day_items');

-- ---------- Reversão (só se precisar desfazer) ----------
-- drop table if exists fabrill.item_corridas;
-- drop table if exists fabrill.plano_itens;
-- (para voltar o "das/até", rodar de novo a parte 2 de fabrill_setor_pessoas_itens.sql,
--  a parte 3 de fabrill_itens_cadastro.sql e a parte 3 de fabrill_pessoas_itens_por_posto.sql)
