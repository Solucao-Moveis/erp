-- ============================================================
-- HORA A HORA (schema fabrill): QTD CLB e itens POR ESTAÇÃO
-- Rodar no SQL Editor do Supabase SMERP. Pode rodar mais de uma vez.
-- Rodar ANTES do deploy do app.
--
-- Na Montagem, a Cadeira e a Mesa trabalham ao mesmo tempo, com equipes e
-- itens diferentes. Então, nesse setor, a QTD CLB e os itens do dia são
-- lançados por estação (machine_id). Nos outros setores continua por setor
-- (machine_id vazio).
-- O setor que trabalha assim é marcado em areas.por_posto (só Montagem hoje).
-- ============================================================
begin;

-- ---------- 1) setor que lança por estação ----------
alter table fabrill.areas add column if not exists por_posto boolean not null default false;
update fabrill.areas set por_posto = true where name = 'Montagem';

-- ---------- 2) QTD CLB por estação ----------
alter table fabrill.area_day_people
  add column if not exists machine_id uuid references fabrill.machines(id) on delete cascade;
-- 1 linha por setor + dia + estação (estação vazia = setor todo)
alter table fabrill.area_day_people drop constraint if exists area_day_people_area_id_day_key;
alter table fabrill.area_day_people drop constraint if exists area_day_people_area_day_machine_key;
alter table fabrill.area_day_people
  add constraint area_day_people_area_day_machine_key unique nulls not distinct (area_id, day, machine_id);

-- ---------- 3) itens do dia por estação ----------
alter table fabrill.area_day_items
  add column if not exists machine_id uuid references fabrill.machines(id) on delete cascade;
create index if not exists idx_fabrill_area_day_items_machine on fabrill.area_day_items (machine_id);

commit;

notify pgrst, 'reload schema';

-- Conferência: Montagem com por_posto = true e as 2 colunas novas
select name, por_posto from fabrill.areas order by sort_order;
select table_name, column_name from information_schema.columns
 where table_schema = 'fabrill' and column_name = 'machine_id'
   and table_name in ('area_day_people', 'area_day_items');

-- ---------- Reversão (só se precisar desfazer) ----------
-- alter table fabrill.area_day_items drop column if exists machine_id;
-- alter table fabrill.area_day_people drop constraint if exists area_day_people_area_day_machine_key;
-- alter table fabrill.area_day_people drop column if exists machine_id;
-- alter table fabrill.area_day_people add constraint area_day_people_area_id_day_key unique (area_id, day);
-- alter table fabrill.areas drop column if exists por_posto;
