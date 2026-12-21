-- ============================================================
-- HORA A HORA (schema fabrill): QTD CLB obrigatória pelo LÍDER
-- Rodar no SQL Editor do Supabase SMERP. Pode rodar mais de uma vez.
--
-- 1) areas.exige_qtd_clb: setores em que o líder é obrigado a informar
--    a QTD CLB antes de lançar (todos, menos Metalurgia, Solda e Prototipagem).
-- 2) area_day_qtd_clb_hist: histórico de toda alteração da QTD CLB
--    (quem, quando, de quanto para quanto). O líder pode corrigir, mas fica registrado.
-- 3) fabrill.salvar_qtd_clb(...): única forma de gravar a QTD CLB pelo app.
--    Líder do setor, PCP ou admin. Grava e registra no histórico.
-- Não altera nenhum dado existente.
-- ============================================================
begin;

-- ---------- 1) setores que exigem QTD CLB ----------
alter table fabrill.areas
  add column if not exists exige_qtd_clb boolean not null default true;

update fabrill.areas set exige_qtd_clb = false
 where name in ('Metalurgia', 'Solda') or mode = 'tasks';

-- ---------- 2) histórico ----------
create table if not exists fabrill.area_day_qtd_clb_hist (
  id             uuid primary key default gen_random_uuid(),
  area_id        uuid not null references fabrill.areas(id) on delete cascade,
  day            date not null,
  machine_id     uuid references fabrill.machines(id) on delete cascade,
  people_antes   smallint,
  people_depois  smallint,
  created_by     uuid default auth.uid() references auth.users(id) on delete set null,
  created_at     timestamptz not null default now()
);
create index if not exists idx_fabrill_qtd_clb_hist_area_day
  on fabrill.area_day_qtd_clb_hist (area_id, day);

alter table fabrill.area_day_qtd_clb_hist enable row level security;

drop policy if exists qtd_clb_hist_sel on fabrill.area_day_qtd_clb_hist;
create policy qtd_clb_hist_sel on fabrill.area_day_qtd_clb_hist for select to authenticated
  using (fabrill.has_access((select auth.uid())) or fabrill.is_pcp((select auth.uid())));
-- Sem policy de escrita: só a função salvar_qtd_clb (security definer) grava aqui.

grant select on fabrill.area_day_qtd_clb_hist to authenticated;
grant all on fabrill.area_day_qtd_clb_hist to service_role;

-- ---------- 3) gravar QTD CLB (líder do setor, PCP ou admin) ----------
create or replace function fabrill.salvar_qtd_clb(
  p_area_id    uuid,
  p_day        date,
  p_machine_id uuid,
  p_people     smallint
) returns void
language plpgsql
security definer
set search_path = fabrill, public
as $$
declare
  v_uid   uuid := auth.uid();
  v_antes smallint;
begin
  if v_uid is null then
    raise exception 'Faça login de novo.';
  end if;
  if not (fabrill.user_can_access_area(v_uid, p_area_id) or fabrill.is_admin(v_uid)) then
    raise exception 'Você não é líder deste setor.';
  end if;
  if p_people is not null and (p_people < 0 or p_people > 500) then
    raise exception 'QTD CLB inválida.';
  end if;
  if p_machine_id is not null and not exists (
    select 1 from fabrill.machines where id = p_machine_id and area_id = p_area_id
  ) then
    raise exception 'Estação não pertence ao setor.';
  end if;

  select people into v_antes
    from fabrill.area_day_people
   where area_id = p_area_id and day = p_day
     and machine_id is not distinct from p_machine_id
   for update;

  if v_antes is not distinct from p_people then
    return; -- nada mudou
  end if;

  if p_people is null then
    delete from fabrill.area_day_people
     where area_id = p_area_id and day = p_day
       and machine_id is not distinct from p_machine_id;
  elsif found then
    update fabrill.area_day_people set people = p_people
     where area_id = p_area_id and day = p_day
       and machine_id is not distinct from p_machine_id;
  else
    insert into fabrill.area_day_people (area_id, day, machine_id, people, created_by)
    values (p_area_id, p_day, p_machine_id, p_people, v_uid);
  end if;

  insert into fabrill.area_day_qtd_clb_hist (area_id, day, machine_id, people_antes, people_depois, created_by)
  values (p_area_id, p_day, p_machine_id, v_antes, p_people, v_uid);
end $$;

revoke all on function fabrill.salvar_qtd_clb(uuid, date, uuid, smallint) from public, anon;
grant execute on function fabrill.salvar_qtd_clb(uuid, date, uuid, smallint) to authenticated;

commit;

notify pgrst, 'reload schema';

-- Conferência 1: Metalurgia, Solda e Prototipagem com exige_qtd_clb = false
select name, mode, exige_qtd_clb from fabrill.areas order by sort_order;
-- Conferência 2: tabela de histórico com RLS ligado e 1 policy
select c.relname, c.relrowsecurity,
       (select count(*) from pg_policies p where p.schemaname = 'fabrill' and p.tablename = c.relname) as policies
  from pg_class c join pg_namespace n on n.oid = c.relnamespace
 where n.nspname = 'fabrill' and c.relname = 'area_day_qtd_clb_hist';

-- ---------- Reversão (só se precisar desfazer) ----------
-- drop function if exists fabrill.salvar_qtd_clb(uuid, date, uuid, smallint);
-- drop table if exists fabrill.area_day_qtd_clb_hist;
-- alter table fabrill.areas drop column if exists exige_qtd_clb;
