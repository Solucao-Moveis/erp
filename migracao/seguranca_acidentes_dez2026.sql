-- ============================================================
-- Pedidos do SESMT, dez/2026. Rodar inteiro no SQL Editor do SMERP ANTES
-- de publicar os apps (seguranca, acidentes e rh). Idempotente.
--   1) Segurança: mais de uma ocorrência excepcional por mês
--   2) RH: função do colaborador (o RH preenche em Cadastro do Efetivo)
--   3) Acidentes: puxa a função do RH
-- ============================================================
begin;

-- ---------- 1) SEGURANÇA ----------
-- Lista de ocorrências do mês: [{"grupo": "lideranca|equipe", "desc": "..."}].
-- A nota continua saindo de ocorrencias_count (fórmula não muda).
alter table seguranca.avaliacoes
  add column if not exists ocorrencias jsonb not null default '[]'::jsonb;

update seguranca.avaliacoes
   set ocorrencias = jsonb_build_array(jsonb_build_object('grupo', ocorrencia_grupo, 'desc', ocorrencia_desc))
 where ocorrencia and ocorrencias = '[]'::jsonb;

-- ---------- 2) RH ----------
alter table rh.colaboradores add column if not exists funcao text;

-- Carga inicial: exportação de colaboradores de 10/07/2026 (só quem está ativo).
-- Não sobrescreve função já preenchida pelo RH.
update rh.colaboradores c
   set funcao = v.funcao
  from (values
  ('ADEILSON CUSTODIO GOMES', 'Abastecedor de Linha de Produção I'),
  ('ADEIR PEREIRA DOMINGOS', 'Almoxarife'),
  ('ALESSANDRO LUIZ MARTINS DOS SANTOS', 'Abastecedor de Linha de Produção I'),
  ('AMANDA MARIZA FIGUEIREDO DA SILVA', 'Abastecedor de Linha de Produção I'),
  ('AMON TALAT FERREIRA E LIMA', 'Operador de Máquina de Usinagem CNC I'),
  ('ANA CAROLINA RAMIRO DA SILVA', 'Abastecedor de Linha de Produção I'),
  ('ANA VITORIA SANTIAGO DOS SANTOS', 'Abastecedor de Linha de Produção I'),
  ('ANDREA DE OLIVEIRA', 'Decapador'),
  ('ANNA FABIA DE SOUZA ARAUJO', 'Abastecedor de Linha de Produção I'),
  ('ARILSON SANTANA AZEVEDO', 'Operador de Esmeril e Serra de Disco'),
  ('ARTUR FARIA GOMES GUERRA', 'Auxiliar Fiscal'),
  ('AVESTA SHOKRIAN DOS SANTOS', 'Coordenador de Projetos'),
  ('BRUNA PEREIRA DA SILVA', 'Operador de Máquina de Usinagem CNC I'),
  ('BRUNO HENRIQUE DE SOUZA PERES', 'Soldador I'),
  ('CAIO AUGUSTO CALISTO GERMANO', 'Soldador I'),
  ('CARLA VERONICA SILVA DE JESUS', 'Abastecedor de Linha de Produção I'),
  ('CARLOS HENRIQUE BARBOSA MARQUES', 'Gerente Administrativo'),
  ('CLEIDER TEODORO DA SILVA', 'Abastecedor de Linha de Produção I'),
  ('DAIANE PINTO DOS SANTOS', 'Operador de Robô de Soldagem'),
  ('DAIANE SILVA FERREIRA', 'Operador de Máquina de Usinagem CNC I'),
  ('DANIEL DOMINGUES MONTEIRO', 'Coordenador de Planejamento e Produção'),
  ('DANIELLE ADRIANE DE ALMEIDA', 'Analista de PCP (Programação e Controle de Produção)'),
  ('DIANA ESTEFANIA APARECIDA DOS SANTOS', 'Abastecedor de Linha de Produção I'),
  ('DIVINA DO SOCORRO APARECIDA DE SOUZA', 'Auxiliar de Limpeza'),
  ('EFIGENIA PEREIRA DOS SANTOS SILVA', 'Auxiliar de Limpeza'),
  ('ELVINA MESSIAS DA CRUZ', 'Auxiliar de Logística'),
  ('ERICK DEYVISON REIS ANICIO', 'Abastecedor de Linha de Produção I'),
  ('ERIK DOUGLAS PEREIRA SANTOS', 'Técnico de Manutenção Elétrica'),
  ('ESTER BARBOSA GOMES', 'Ajudante de Soldador I'),
  ('EVANDO FEITOSA LIRA', 'Motorista de Ônibus'),
  ('EXPEDITO DORNELES DOS REIS JUNIOR', 'Motorista de Ônibus'),
  ('FABRIZIO DE ALMEIDA RODRIGUES', 'Decapador'),
  ('FERNANDO VANDERLEI GOMES MENDONÇA', 'Operador de Máquina II'),
  ('FILIPE SOUZA ZAPOTOCZNY COSTA', 'Arquiteto de Automação e IA'),
  ('FLAVIANO ANICIO BEGATI', 'Operador de Robô de Soldagem'),
  ('GABRIEL HENRIQUE PEREIRA SILVA', 'Operador de Máquina de Usinagem CNC I'),
  ('GERALDO SIMOES RIBEIRO', 'Auxiliar Fiscal'),
  ('GLICIA LOPES PEREIRA', 'Operador de Máquina I'),
  ('GOUBIAH PABLO DE OLIVEIRA MENDES', 'Analista de Produção'),
  ('GUILHERME HENRIQUE MACHADO SOARES', 'Operador de Máquina de Usinagem CNC I'),
  ('GUILHERME SANTOS VITAL ALMEIDA', 'Ajudante de Soldador I'),
  ('GUSTAVO REZENDE DE SOUZA MATOS', 'Soldador I'),
  ('HERZI VALADARES FILHO', 'Abastecedor de Linha de Produção I'),
  ('ISABELA VITORIA DE SOUZA', 'Abastecedor de Linha de Produção I'),
  ('JAISSON JUNIOR DE SOUZA', 'Abastecedor de Linha de Produção I'),
  ('JEAN PIERRE DORNELAS PEREIRA DOS REIS', 'Engenheiro de Manutenção Elétrica'),
  ('JOAO LUIS SANTANA', 'Gerente de Produção'),
  ('JOAO VICTOR DA SILVA RODRIGUES', 'Pintor I'),
  ('JOSE CALIXTO DUARTE', 'Operador de Esmeril e Serra de Disco'),
  ('JOSE MACIEL MOREIRA', 'Inspetor de Qualidade'),
  ('JOSIAS DE ANDRADE', 'Técnico Mecânico I'),
  ('JUCELIA MARQUES DA SILVA', 'Abastecedor de Linha de Produção I'),
  ('JUCIVAL SAO PEDRO DOS SANTOS', 'Operador de Ponte Rolante'),
  ('JULIA VITORIA LOPES SANTOS SILVA', 'Assistente de Departamento Pessoal'),
  ('JULYA EMANUELLY RODRIGUES ARAUJO', 'Operador de Máquinas'),
  ('KAROLAINE PATRICIA DE PAULA', 'Estoquista'),
  ('KAUA SILVA LEITE', 'Auxiliar de Logística'),
  ('KELVEN HENRIQUE SOUZA REIS', 'Abastecedor de Linha de Produção I'),
  ('LEONARDO DIOGO DA SILVA', 'Pintor I'),
  ('LUCIANA DIONISIO DE SOUZA', 'Operador de Máquina de Usinagem CNC I'),
  ('LUCIMAR LOPES DA COSTA', 'Abastecedor de Linha de Produção I'),
  ('MARCELO LOPES DUARTE', 'Abastecedor de Linha de Produção I'),
  ('MARCELO RODRIGUES BRITO', 'Analista de PCP (Programação e Controle de Produção)'),
  ('MARCOS ALESSANDRO DE OLIVEIRA', 'Contador'),
  ('MARIA EDUARDA MAGNO DA SILVA', 'Ajudante de Soldador I'),
  ('MARILON ERMELINDO MARTINELE FERREIRA', 'Operador de Máquina de Usinagem CNC I'),
  ('MARIO HENRIQUE MARTINS RODRIGUES', 'Operador de Máquinas de Usinar Madeira (CNC)'),
  ('MARLON BILLY BRAGANÇA FRAGA', 'Operador de Máquina de Usinagem CNC I'),
  ('MARSELL BRETAS CARVALHO', 'Líder de Produção - Solda'),
  ('MICHAEL DA SILVA BESSA', 'Abastecedor de Linha de Produção I'),
  ('MISAEL MARLEY SIQUEIRA DE SOUZA', 'Caldeireiro (Chapas de Ferro e Aço)'),
  ('NATHALIA VIEIRA DA SILVA', 'Abastecedor de Linha de Produção I'),
  ('NATHALIA VITORIA ALVES DA SILVA', 'Abastecedor de Linha de Produção I'),
  ('NEIMAR ACACIO BEGATI', 'Operador de Máquina de Usinagem CNC I'),
  ('NIVALDO SOARES DE BARROS', 'Operador de Esmeril e Serra de Disco'),
  ('NIVEA PAULA DA SILVA', 'Abastecedor de Linha de Produção I'),
  ('PALOMA PRINCESS MALTA E SILVA', 'Operador de Robô de Soldagem'),
  ('PAULO GONCALVES DA SILVA', 'Abastecedor de Linha de Produção I'),
  ('PAULO HENRIQUE INACIO OLIVEIRA', 'Soldador I'),
  ('PHELIPE PORTO NUNES', 'Líder de Produção - Metalurgia'),
  ('RAFAEL JUNIO BELAMINO PEREIRA', 'Operador de Máquina de Usinagem CNC I'),
  ('RAUREY DA COSTA SILVA', 'Abastecedor de Linha de Produção I'),
  ('RICARDO MARTINS SANTIAGO', 'Analista de Compras'),
  ('ROBSON GUIMARES OLIVEIRA', 'Soldador I'),
  ('RODRIGO DA CUNHA PEREIRA', 'Caldeireiro (Chapas de Ferro e Aço)'),
  ('RONILSON MARTINS DE BARROS', 'Abastecedor de Linha de Produção I'),
  ('ROSA MARIA SILVEIRA PIRES', 'Analista Administrativo'),
  ('RYAN MARCIO SILVERIO OLIVEIRA', 'Auxiliar de Elétrica'),
  ('SAMUEL DUARTE DE OLIVEIRA', 'Soldador I'),
  ('TAIS SANTOS GUIMARAES', 'Abastecedor de Linha de Produção I'),
  ('VANESSA DOS SANTOS SOARES', 'Abastecedor de Linha de Produção I'),
  ('VICTORIA LETICIA DE OLIVEIRA', 'Abastecedor de Linha de Produção I'),
  ('VINICIOS BARBOSA FELIPE MATOS', 'Líder de Produção - Montagem'),
  ('VITOR RENAN SILVA DA CONCEICAO', 'Engenheiro Mecânico Júnior'),
  ('WAINE RODRIGUES ILDEFONSO SANTOS', 'Analista de DEPTO Pessoal'),
  ('WEMERSON DA SILVA NUNES', 'Caldeireiro (Chapas de Ferro e Aço)'),
  ('WISLA CRISTIANE RODRIGUES SOUZA', 'Engenheiro de Segurança do Trabalho')
  ) as v(nome, funcao)
 where c.nome = v.nome and c.ativo and c.funcao is null;

-- ---------- 3) ACIDENTES ----------
alter table teste.acidentes add column if not exists funcao text;

-- Mesma view de teste_papeis_acesso.sql, com a coluna funcao no fim.
create or replace view teste.colaboradores_rh as
  select nome, setor, admissao, funcao
  from rh.colaboradores
  where ativo = true
    and teste.is_editor(auth.uid())
  order by nome;

grant select on teste.colaboradores_rh to authenticated, service_role;

commit;

notify pgrst, 'reload schema';

-- Conferência: deve mostrar 97 com função e 33 sem
-- (muda se o RH cadastrar ou desligar alguém antes).
select count(funcao) as com_funcao, count(*) - count(funcao) as sem_funcao
from rh.colaboradores where ativo;
