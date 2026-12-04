-- Segurança: novos pesos dos critérios a partir de NOVEMBRO/2026 + troca do líder da Marcenaria
-- Pedido do Filipe (SESMT) em 03/12/2026:
--   * "Liberação dos CIPISTAS para atividades da CIPA" vira
--     "Participação e liberação da equipe para ações de SST" e passa de 5 para 10 pontos
--   * "Cumprimento dos Planos de Ação" passa de 15 para 10 pontos
--   * Liderança continua somando 60; agora todos os itens valem 10
--   * Meses ATÉ outubro/2026 mantêm os pesos antigos (notas antigas não mudam)
--   * Líder da Marcenaria passa a ser DANIEL RADMANN CUNHA a partir de novembro/2026
-- Idempotente: pode rodar mais de uma vez.
-- Sem dependências: nenhuma view usa a coluna `nota` (gestao_tv só lê dentro de função plpgsql).

-- 1. Recria a coluna gerada `nota` com peso dependente do período
--    (coluna gerada não pode ser alterada in-place: dropa e recria)
ALTER TABLE seguranca.avaliacoes DROP COLUMN IF EXISTS nota;

ALTER TABLE seguranca.avaliacoes ADD COLUMN nota integer GENERATED ALWAYS AS (
  GREATEST(0,
    (CASE WHEN c_dds   THEN 10 ELSE 0 END) +
    (CASE WHEN c_reun  THEN 10 ELSE 0 END) +
    (CASE WHEN c_cip   THEN (CASE WHEN ano * 100 + mes >= 202611 THEN 10 ELSE  5 END) ELSE 0 END) +
    (CASE WHEN c_pa    THEN (CASE WHEN ano * 100 + mes >= 202611 THEN 10 ELSE 15 END) ELSE 0 END) +
    (CASE WHEN c_mel   THEN 10 ELSE 0 END) +
    (CASE WHEN c_epi   THEN 10 ELSE 0 END) +
    (CASE WHEN c_uso   THEN 10 ELSE 0 END) +
    (CASE WHEN c_org   THEN  5 ELSE 0 END) +
    (CASE WHEN c_trein THEN 10 ELSE 0 END) +
    (CASE WHEN c_pdds  THEN  5 ELSE 0 END) +
    (CASE WHEN c_com   THEN 10 ELSE 0 END) -
    LEAST(ocorrencias_count, 3) * 40
  )
) STORED;

-- 2. Novo líder da Marcenaria (cadastro) e na avaliação de nov/2026 já criada
UPDATE seguranca.setores
   SET lider = 'DANIEL RADMANN CUNHA'
 WHERE nome = 'Marcenaria';

UPDATE seguranca.avaliacoes
   SET lider = 'DANIEL RADMANN CUNHA'
 WHERE setor = 'Marcenaria' AND ano * 100 + mes >= 202611;

notify pgrst, 'reload schema';

-- 3. Conferência: notas até out/2026 devem ser as mesmas de antes
-- select setor, ano, mes, lider, nota from seguranca.avaliacoes order by ano, mes, setor;

-- ROTEIRO DE REVERSÃO
-- ALTER TABLE seguranca.avaliacoes DROP COLUMN IF EXISTS nota;
-- (recriar com a fórmula de migracao/seguranca_ocorrencias_count.sql: c_cip 5, c_pa 15 fixos)
-- UPDATE seguranca.setores SET lider = 'JOÃO SANTANA' WHERE nome = 'Marcenaria';
-- UPDATE seguranca.avaliacoes SET lider = 'JOÃO SANTANA' WHERE setor = 'Marcenaria' AND ano * 100 + mes >= 202611;
