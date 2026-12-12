-- ============================================================
-- HORA A HORA (schema fabrill): produção somada por dia (para o Dev Dashboard)
-- Rodar no SQL Editor do Supabase SMERP. Pode rodar mais de uma vez.
--
-- O Dev Dashboard lia hora por hora (11 linhas por máquina por dia). Para
-- períodos longos e "Todos os setores" isso fica pesado. Esta view entrega
-- 1 linha por máquina por dia. security_invoker: cada usuário só vê o que a
-- RLS de production_entries já deixa ver (nada muda nas permissões).
-- ============================================================
create or replace view fabrill.v_producao_dia
with (security_invoker = true) as
select machine_id,
       entry_date,
       sum(quantity)::integer as quantity
  from fabrill.production_entries
 group by machine_id, entry_date;

grant select on fabrill.v_producao_dia to authenticated, service_role;

notify pgrst, 'reload schema';

-- Conferência: deve trazer linhas com a soma do dia
select * from fabrill.v_producao_dia order by entry_date desc limit 5;

-- ---------- Reversão ----------
-- drop view if exists fabrill.v_producao_dia;
