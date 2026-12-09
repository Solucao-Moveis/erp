-- ============================================================
-- HORA A HORA (schema fabrill): TV com dois setores na mesma tela
-- Rodar no SQL Editor do Supabase SMERP. Pode rodar mais de uma vez.
-- Rodar DEPOIS do deploy do app: a versão antiga não conhece a coluna
-- nova e mostraria só a Pintura.
-- As policies de tv_screens continuam as mesmas (só entra uma coluna).
-- ============================================================

-- area_id = setor de cima; area_id_2 = setor de baixo (vazio = TV de um setor só)
alter table fabrill.tv_screens
  add column if not exists area_id_2 uuid references fabrill.areas(id) on delete set null;

-- TV da montagem vira Pintura (em cima) + Montagem (embaixo). O link não muda.
update fabrill.tv_screens
   set area_id   = '2af5b346-0071-4038-9f59-7b79dfb87215', -- Pintura
       area_id_2 = '24dc96c7-fcd3-45b1-8392-f3e58c519288', -- Montagem
       name      = 'Pintura + Montagem'
 where token = 'e8f4cdaf3e0b6de66044648c7eb92ae3783c';

-- Faz a API enxergar a coluna nova
notify pgrst, 'reload schema';

-- Conferência: deve mostrar Pintura | Montagem
select t.name, a1.name as em_cima, a2.name as embaixo
  from fabrill.tv_screens t
  left join fabrill.areas a1 on a1.id = t.area_id
  left join fabrill.areas a2 on a2.id = t.area_id_2
 where t.area_id_2 is not null;

-- ============================================================
-- REVERSÃO
-- update fabrill.tv_screens
--    set area_id = '24dc96c7-fcd3-45b1-8392-f3e58c519288', area_id_2 = null, name = 'montagem'
--  where token = 'e8f4cdaf3e0b6de66044648c7eb92ae3783c';
-- alter table fabrill.tv_screens drop column if exists area_id_2;
-- notify pgrst, 'reload schema';
-- ============================================================
