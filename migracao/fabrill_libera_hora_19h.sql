-- ============================================================
-- HORA A HORA (schema fabrill): libera o lançamento das 19h
-- Rodar no SQL Editor do Supabase SMERP. Pode rodar mais de uma vez.
-- O app mostra as horas 08h..19h (hour_slot 0 a 10), mas o banco só
-- aceitava até 9 (18h) e recusava o lançamento das 19h.
-- Não altera nenhum lançamento existente.
-- ============================================================
begin;

alter table fabrill.production_entries
  drop constraint if exists production_entries_hour_slot_check;

alter table fabrill.production_entries
  add constraint production_entries_hour_slot_check check (hour_slot between 0 and 10);

commit;

-- Conferência: deve mostrar o limite 10
select conname, pg_get_constraintdef(oid)
  from pg_constraint
 where conname = 'production_entries_hour_slot_check'
   and conrelid = 'fabrill.production_entries'::regclass;
