-- Solicitações (inovacao): aumenta o limite dos campos de texto de 4000 para 20000
-- caracteres. Pedidos com prompt colado no "Como você gostaria que funcionasse?"
-- estouravam o check e davam "violates check constraint solicitacoes_como_quer_check".
-- Idempotente: pode rodar mais de uma vez.

alter table inovacao.solicitacoes drop constraint if exists solicitacoes_o_que_quer_check;
alter table inovacao.solicitacoes drop constraint if exists solicitacoes_como_quer_check;
alter table inovacao.solicitacoes drop constraint if exists solicitacoes_finalidade_check;

alter table inovacao.solicitacoes
  add constraint solicitacoes_o_que_quer_check check (length(btrim(o_que_quer)) between 1 and 20000),
  add constraint solicitacoes_como_quer_check  check (length(btrim(como_quer))  between 1 and 20000),
  add constraint solicitacoes_finalidade_check check (length(btrim(finalidade)) between 1 and 20000);
