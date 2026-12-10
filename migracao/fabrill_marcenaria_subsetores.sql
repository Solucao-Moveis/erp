-- ============================================================
-- Hora a Hora (schema fabrill): subsetores na MARCENARIA
--   Tampo Professor (tampo + painel) e Mesa Cadeirante.
-- Cada OPERAÇÃO vira um posto próprio, com meta e lançamento próprios.
-- Os 3 postos antigos são renomeados (não apagados), para não perder
-- o histórico que já existe neles.
-- "Sec Homag" e "Seccionadora Homag" são a mesma máquina.
-- Idempotente: pode rodar de novo sem duplicar.
-- ============================================================
begin;

alter table fabrill.machines add column if not exists subsetor text;

-- 1) postos antigos viram a operação equivalente
update fabrill.machines m
   set name = v.novo
  from fabrill.areas a,
       (values
         ('Seccionadora',       'Seccionadora Homag · Corte aglomerado CJP-01'),
         ('Centro de usinagem', 'Biesse · Copiadora tampo CJP-01'),
         ('Coladeira de borda', 'Homag · Colar borda no painel CJP-01')
       ) as v(antigo, novo)
 where a.id = m.area_id and a.slug = 'marcenaria' and m.name = v.antigo;

-- 2) todas as operações (insere as que faltam, ajusta subsetor e ordem)
insert into fabrill.machines (area_id, name, subsetor, sort_order)
select a.id, v.nome, v.subsetor, v.ordem
  from fabrill.areas a,
       (values
         ( 1, 'Tampo Professor', 'Vitap · Acabamento fita de borda tampo CJP-01'),
         ( 2, 'Tampo Professor', 'Vitap · Colar fita de borda tampo CJP-01'),
         ( 3, 'Tampo Professor', 'Biesse · Copiadora tampo CJP-01'),
         ( 4, 'Tampo Professor', 'Prensa · Prensa 2 peça c/ porca garra e fórmica CJP-01'),
         ( 5, 'Tampo Professor', 'Prensa · Prensa 1 aglomerado e capa fenólica CJP-01'),
         ( 6, 'Tampo Professor', 'Faremac (bancada) · Fixar porca garra tampo professor'),
         ( 7, 'Tampo Professor', 'Biesse · Furação prensa 1 tampo professor'),
         ( 8, 'Tampo Professor', 'Seccionadora Homag · Corte aglomerado CJP-01'),
         ( 9, 'Tampo Professor', 'Seccionadora Homag · Corte fórmica CJP-01'),
         (10, 'Tampo Professor', 'Seccionadora Homag · Corte capa fenólica CJP-01'),
         (11, 'Tampo Professor', 'Homag · Acabamento coladeira de borda painel CJP-01'),
         (12, 'Tampo Professor', 'Homag · Colar borda no painel CJP-01'),
         (13, 'Tampo Professor', 'Seccionadora Homag · Corte serra MDP dupla face 18mm CJP-01 (painel)'),
         (14, 'Mesa Cadeirante', 'Vitap · Acabamento tampo cadeirante MA-02'),
         (15, 'Mesa Cadeirante', 'Vitap · Colar fita de borda tampo cadeirante MA-02'),
         (16, 'Mesa Cadeirante', 'Biesse · Copiadora tampo cadeirante MA-02'),
         (17, 'Mesa Cadeirante', 'Prensa · Prensar tampo cadeirante MA-02'),
         (18, 'Mesa Cadeirante', 'Seccionadora Homag · Corte fórmica tampo cadeirante MA-02'),
         (19, 'Mesa Cadeirante', 'Faremac (bancada) · Fixar porca garra tampo cadeirante MA-02'),
         (20, 'Mesa Cadeirante', 'Biesse · Furo aglomerado tampo cadeirante MA-02'),
         (21, 'Mesa Cadeirante', 'Seccionadora Homag · Corte aglomerado tampo cadeirante MA-02'),
         (22, 'Mesa Cadeirante', 'Biesse · Furo capa fenólica tampo cadeirante MA-02'),
         (23, 'Mesa Cadeirante', 'Seccionadora Homag · Corte capa fenólica tampo cadeirante MA-02')
       ) as v(ordem, subsetor, nome)
 where a.slug = 'marcenaria'
on conflict (area_id, name) do update
   set subsetor = excluded.subsetor, sort_order = excluded.sort_order;

commit;

notify pgrst, 'reload schema';

-- Conferência: Tampo Professor = 13 e Mesa Cadeirante = 10
select m.subsetor, count(*) as operacoes
  from fabrill.machines m
  join fabrill.areas a on a.id = m.area_id
 where a.slug = 'marcenaria'
 group by m.subsetor
 order by m.subsetor desc;
