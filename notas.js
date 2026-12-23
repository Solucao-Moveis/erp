/* ============================================================
   SMERP — NOTAS DE ATUALIZAÇÃO (para o usuário final)
   ------------------------------------------------------------
   REGRA OBRIGATÓRIA (ver REGRAS-DE-COMMIT.md):
   Todo commit que muda algo que o usuário percebe DEVE adicionar
   aqui uma entrada, em linguagem simples, dizendo:
     - o_que: O QUE foi feito/adicionado
     - como:  COMO a funcionalidade FUNCIONA (passo a passo de uso)
   Entradas mais novas primeiro (topo da lista).
   ============================================================ */
window.SMERP_NOTAS = [
  {
    versao: '7.25',
    data: '23/12/2026',
    titulo: 'PCP: nova aba CODI, Produção do dia',
    mudancas: [
      { o_que: 'A aba CODI do PCP agora lê os relatórios do CODI e mostra a eficiência de cada máquina e setor no dia.',
        como: 'No PCP, abra CODI e clique em "Inserir relatórios". Escolha de uma vez os PDFs ou Excel de "Produção por hora por item" e "Histórico de paradas" do dia. Confira a prévia e clique em "Salvar no histórico". Importar os mesmos arquivos de novo não muda os números.' },
      { o_que: 'Resumo por setor com o que fez a eficiência cair: parada, ritmo ou falta de item apontado.',
        como: 'Na aba "Resumo e setores" aparece a barra de cada setor e os 3 motivos que mais pesaram. Abaixo, a tabela por máquina. Dá para baixar em Excel ou PDF.' },
      { o_que: 'Gantt do dia com as paradas e os itens de cada máquina.',
        como: 'Na aba "Gantt", escolha 7h às 19h ou 24 horas. Toque num bloco para ver o item, o horário, as peças, o padrão e o motivo da parada.' },
      { o_que: 'Comparação do ritmo com a cronoanálise e com o padrão cadastrado no CODI.',
        como: 'Na aba "Cronoanálise" cada item mostra quanto ficou acima ou abaixo do padrão e se o cadastro do CODI está Coerente, em Atenção ou para Revisar.' },
      { o_que: 'Paradas com o item afetado e as peças que deixaram de sair.',
        como: 'Na aba "Paradas" aparece o resumo por motivo e a lista uma a uma. O PCP pode corrigir o motivo pelo lápis; o motivo original do CODI fica guardado.' },
      { o_que: 'Onde a peça sai mais rápido, comparando só máquinas da mesma operação.',
        como: 'Na aba "Item por máquina", digite o código da peça. Na solda manual não tem ranking: cada box é comparado com a faixa das cronoanálises dos boxes.' },
    ],
  },
  {
    versao: '7.24',
    data: '23/12/2026',
    titulo: 'Cronoanálise: estudo que continua entre folhas e Painel do item completo',
    mudancas: [
      { o_que: 'Quando o estudo pede mais medições, a folha nova continua o estudo das folhas já salvas da mesma peça.',
        como: 'Na Folha de Apontamentos, escolha a mesma peça, operação, posto e pessoas no posto. Aparece marcado "Continuar o estudo das folhas anteriores": as leituras se somam até o padrão fechar, e a meta gravada é a do estudo todo. Desmarque para ver só a folha.' },
      { o_que: 'O Painel do item agora mostra o bloco completo de meta, igual ao da Folha.',
        como: 'Na Cronoanálise, aba Painel do item, escolha a peça e o posto. Aparecem as metas mínima, padrão e máxima, tempos, variação, confiabilidade, meta por pessoa, pessoas para a meta do dia, menor e maior medição e o campo para conferir o realizado.' },
      { o_que: 'O Painel do item voltou a encontrar as folhas salvas.',
        como: 'Antes ele podia aparecer vazio mesmo com folhas salvas. Agora busca todas as folhas da peça no posto escolhido.' },
      { o_que: 'A mesma folha não pode mais ser salva duas vezes.',
        como: 'Se você tentar salvar uma folha com as mesmas leituras de outra já salva, o sistema avisa quando ela foi salva. Para corrigir uma folha, use "Editar" na aba Salvos. Folhas repetidas antigas contam uma vez só no estudo.' },
    ],
  },
  {
    versao: '7.23',
    data: '22/12/2026',
    titulo: 'Cronoanálise / PCP: capacitação por experiência',
    mudancas: [
      { o_que: 'Novo menu "Capacitação" no PCP. Ele mostra, por setor, quantas pessoas são necessárias, quantas estão cadastradas, o saldo e quantas estão em cada nível de experiência (Novato, Em desenvolvimento, Experiente, Sênior e Master).',
        como: 'No menu do lado, clique em "Capacitação". A primeira aba é o "Painel por setor".' },
      { o_que: 'O nível sai sozinho pelo tempo de casa, a partir da data de admissão. Quem não tem a data aparece como "Falta admissão". A maioria das datas já veio do cadastro do RH.',
        como: 'Na aba "Equipe", clique no lápis da pessoa para completar o vínculo, o setor, as máquinas que ela opera, a admissão, a função, o líder e o turno.' },
      { o_que: 'Free lances e chapas ficam em uma tela separada e não entram no quadro CLT. A experiência deles conta por dias trabalhados (22 dias valem 1 mês).',
        como: 'Abra a aba "Free lances e chapas" e preencha os dias trabalhados de cada um.' },
      { o_que: 'Os setores e as máquinas / postos de cada setor (com código, centro de custo e pessoas necessárias) agora são um cadastro que dá para mudar na tela.',
        como: 'Abra a aba "Setores e postos". Use o lápis para editar ou "Posto" para criar um novo.' },
      { o_que: 'O líder dá uma nota técnica de 0 a 4 para cada pessoa em cada máquina. Fica guardado quem avaliou, quando e o histórico. Pode ensinar quem tem 6 meses ou mais de casa e nota 3 ou 4 naquela máquina. As notas só aparecem para o líder, o PCP e o admin.',
        como: 'Abra a aba "Notas técnicas", escolha o setor e clique na célula da pessoa com a máquina. A linha de cima avisa as máquinas que dependem de uma pessoa só.' },
      { o_que: 'O sistema sugere um instrutor para cada novato (mesma máquina, depois mesmo setor, depois mesmo turno), com no máximo 2 aprendizes por instrutor, e acompanha o treino em 4 etapas.',
        como: 'Abra a aba "Duplas", confira ou troque o instrutor sugerido e clique em "Confirmar dupla". Depois avance as etapas: observa, faz com ajuda, faz com conferência e faz sozinho.' },
      { o_que: 'Novo banco "Como resolver": o instrutor registra o problema, os sinais, a causa, o que verificar primeiro, a ação e quando parar e chamar o líder, com foto ou vídeo. Só aparece para todos depois que o líder aprova. Se mexer em parâmetro de máquina ou segurança, precisa também da aprovação da engenharia ou da segurança.',
        como: 'Abra a aba "Como resolver" e clique em "Nova solução". Para achar uma solução, busque pela máquina ou pelo problema. Funciona no celular.' },
      { o_que: 'A Cronoanálise ganhou a aba "Por experiência": tempo por máquina e por nível, comparando sempre a mesma peça e a mesma operação. Com menos de 5 medições aparece "amostra insuficiente". Serve para indicar treinamento, nunca para punição.',
        como: 'Na Cronoanálise, abra "Por experiência" e use os filtros (período, setor, máquinas, colaborador, nível, vínculo, turno e peça). O Excel e o PDF saem com os mesmos filtros.' }
    ]
  },
  {
    versao: '7.22',
    data: '22/12/2026',
    titulo: 'Cronoanálise: capacidade do conjunto (quantos por dia e onde trava)',
    mudancas: [
      { o_que: 'A Cronoanálise ganhou a aba "Capacidade". Nela você monta um estudo de capacidade de um conjunto, com a meta de conjuntos por dia, o turno e os postos de cada linha (ex.: Mesa M1 a M8, Cadeira C1 a C5, Embaladeira).',
        como: 'Abra a aba "Capacidade", clique em "Novo estudo", preencha o nome, a meta e o turno. Depois clique em "Adicionar posto" para cada posto.' },
      { o_que: 'Cada posto usa o tempo de um estudo da cronoanálise (da Folha ou do histórico), ou um tempo informado à mão. Atividades feitas na ociosidade da linha podem ser marcadas para não limitar a linha.',
        como: 'No cadastro do posto, busque o estudo pelo código, pela peça ou pela operação e clique nele. Se o conjunto foi escolhido no estudo, aparecem primeiro as peças dele.' },
      { o_que: 'O sistema calcula quantos conjuntos saem por dia, qual posto é o gargalo de cada linha, quem limita o conjunto, quanto falta para a meta e quantas pessoas são necessárias contra as posicionadas.',
        como: 'Veja os quadros do topo e a tabela por linha. O posto gargalo fica marcado em amarelo.' },
      { o_que: 'Dá para simular: mudando as pessoas posicionadas, a conta refaz na hora.',
        como: 'Na tabela de postos, troque o número da coluna "Posicionadas" e aperte Enter. Para levar o estudo, clique em "Excel".' }
    ]
  },
  {
    versao: '7.21',
    data: '22/12/2026',
    titulo: 'Cronoanálise: estrutura do conjunto e o que falta medir',
    mudancas: [
      { o_que: 'A Cronoanálise ganhou a aba "Estrutura". Ela mostra a estrutura do conjunto (vinda do Forwood) nível por nível e, em cada item, o setor e a situação da medição: Medido suficiente, Medido insuficiente, Sem medição ou Comprado (fora do estudo).',
        como: 'Abra a aba "Estrutura", busque o conjunto pelo código ou pelo nome e escolha na lista. Só aparecem os conjuntos que já passaram por lotes.' },
      { o_que: 'Em cada item aparece o melhor estudo, que é o mais confiável entre a Folha e o histórico, com a operação, o equipamento, as peças por hora e a meta por dia.',
        como: 'Veja a coluna "Melhor estudo". O ícone ao lado do código abre o Painel do item.' },
      { o_que: 'No topo aparece quantos itens fabricados o conjunto tem, quantos já estão medidos e quanto falta medir em cada setor.',
        como: 'Clique no setor em "Falta medir por setor" para ver só os itens que faltam nele. Para levar a lista, clique em "Excel".' },
      { o_que: 'As leituras da Folha lançadas antes de existir a meta agora entram nas metas do histórico.',
        como: 'Na aba Metas, essas peças aparecem com a etiqueta "Histórico".' }
    ]
  },
  {
    versao: '7.20',
    data: '22/12/2026',
    titulo: 'Cronoanálise: metas das medições antigas, separação por setor e correção de folha',
    mudancas: [
      { o_que: 'A aba Metas agora mostra também as metas calculadas das medições antigas (planilhas importadas). Elas aparecem com a etiqueta "Histórico", o período medido e quantas leituras ficaram fora da curva. Quando a peça ganha uma Folha nova, vale a da Folha.',
        como: 'Abra a aba Metas. Para ver só um tipo, use o filtro "Folha + histórico", "Só Folha" ou "Só histórico".' },
      { o_que: 'As metas aparecem separadas por setor: Metalurgia, Solda, Tratamento, Pintura, Montagem e os outros.',
        como: 'Na aba Metas, role a lista para ver cada setor, ou escolha um setor no filtro "Todos os setores".' },
      { o_que: 'Dá para corrigir uma folha já salva quando houve erro na hora de lançar. As medições e a meta daquela folha são trocadas pelas corrigidas.',
        como: 'Na aba Salvos, clique em "Editar" na folha. Ela abre na Folha de Apontamentos com uma faixa amarela. Corrija e clique em "Salvar correção". Para desistir, clique em "Cancelar correção".' },
      { o_que: 'O turno padrão dos postos passou a ser de 8,5 horas (7h30 às 17h, com 1 hora de almoço). A Folha ganhou a opção "8,5 horas".',
        como: 'Ao escolher o equipamento, a Folha já usa o turno do posto. Para mudar o turno de um posto, edite o posto na tela Máquinas / Recursos.' }
    ]
  },
  {
    versao: '7.19',
    data: '22/12/2026',
    titulo: 'Cronoanálise: Painel do item',
    mudancas: [
      { o_que: 'A Cronoanálise ganhou a aba "Painel do item". Ela junta todas as Folhas de Apontamentos salvas de uma peça num posto e mostra o tempo padrão, a confiabilidade, a meta do posto e a meta por pessoa.',
        como: 'Abra a aba "Painel do item", digite o código da peça e escolha o posto. Se a peça tiver mais de uma operação naquele posto, escolha a operação.' },
      { o_que: 'O painel escreve sozinho uma explicação de como chegou na meta: quantas leituras, quantas foram descartadas e por quê, a média, quantas medições faltam e a meta final.',
        como: 'Leia o quadro "Explicação do estudo". Ele também sai no PDF.' },
      { o_que: 'O painel mostra o gráfico de todas as leituras com a faixa aceita, o histórico de cada folha salva, a menor e a maior medição e, quando 2 ou mais operadores mediram a peça, uma tabela por operador. Nesse caso cada operador pesa igual no tempo padrão.',
        como: 'Role a tela do painel para ver cada parte.' },
      { o_que: 'O painel compara o tempo medido com o tempo cadastrado no CODI.',
        como: 'Veja a tabela "Comparação com o cadastro de performance do CODI". Acima de 100% quer dizer que o posto produz mais do que o CODI espera.' },
      { o_que: 'Folhas com quantidades diferentes de pessoas no posto viram estudos separados, porque o tempo é do posto inteiro. As medições antigas das planilhas aparecem só para comparar.',
        como: 'Use o campo "Pessoas no posto" do painel para trocar de estudo.' },
      { o_que: 'O Resumo por item × máquina ganhou as colunas Pessoas, Meta do posto por dia, Menor e maior tempo, Confiabilidade e Faltam.',
        como: 'Na aba Resumo, clique no ícone no fim da linha para abrir o Painel do item daquela peça. Na aba Metas, o mesmo ícone fica ao lado do código.' },
      { o_que: 'O Painel do item pode ser exportado em PDF.',
        como: 'No painel, clique em "PDF".' }
    ]
  },
  {
    versao: '7.18',
    data: '22/12/2026',
    titulo: 'Cronoanálise: confiabilidade do estudo e meta por pessoa',
    mudancas: [
      { o_que: 'A Folha de Apontamentos tem o campo "Pessoas no posto" e a opção "Trabalho em dupla". Os dois vêm do cadastro do equipamento.',
        como: 'Escolha o equipamento: as pessoas aparecem sozinhas. Se no dia tiver outra quantidade, troque o número antes de salvar. O tempo cronometrado é sempre do posto inteiro.' },
      { o_que: 'Com 5 medições ou mais, o sistema descarta sozinho a leitura muito fora da curva. Ela fica riscada como "Atípico (automático)".',
        como: 'Se a leitura estiver certa, clique em "Manter" e ela volta a contar. Para deixar o sistema descartar de novo, clique em "mantida".' },
      { o_que: 'Ao descartar uma medição à mão, agora você escolhe o tipo: Interferência ou Atípico.',
        como: 'Clique em "Descartar", escolha o tipo e escreva o motivo (obrigatório).' },
      { o_que: 'Cada peça mostra se o estudo é confiável: a porcentagem de confiança, quantas medições faltam e a classificação (Insuficiente, Não confiável, Padrão fechado, Boa, Média ou Baixa).',
        como: 'Veja o quadro "Meta de produção" abaixo da tabela. Se aparecer "faltam X", faça mais medições daquela peça.' },
      { o_que: 'A meta aparece para o posto inteiro e para cada pessoa (ou dupla).',
        como: 'No quadro da meta, o cartão "Meta por pessoa" mostra a meta do posto dividida pelas pessoas.' },
      { o_que: 'Dá para saber quantas pessoas são necessárias para bater uma meta do dia.',
        como: 'No cartão "Pessoas para uma meta do dia", digite a quantidade (ex.: 1200). Aparece quantas pessoas o posto precisa.' },
      { o_que: 'O quadro mostra a menor e a maior medição, com a linha, o operador e a observação que explica o tempo.',
        como: 'Escreva na coluna Observação o que aconteceu na medição (ex.: "andou mais para pegar peça"). Se faltar, aparece "sem observação".' },
      { o_que: 'PDF, Excel, Word, a aba Metas e o Caderno agora mostram as pessoas, a meta por pessoa, a confiabilidade e a classificação.',
        como: 'Use os botões e as abas como antes.' }
    ]
  },
  {
    versao: '7.17',
    data: '22/12/2026',
    titulo: 'Cronoanálise: cadastro de postos de trabalho',
    mudancas: [
      { o_que: 'Cada máquina ou posto agora tem os dados de posto de trabalho: se é máquina ou posto manual, o processo, quantas pessoas trabalham (mínimo e máximo), se é em dupla, as horas por turno e as operações que ele faz.',
        como: 'No PCP, abra Máquinas / Recursos, clique em "Editar" na máquina e preencha a parte "Posto de trabalho (Cronoanálise)". Depois clique em Salvar.' },
      { o_que: 'Para marcar as operações do posto, dá pra ver o que já foi medido naquela máquina.',
        como: 'No mesmo formulário, clique em "Sugerir do histórico". Aparecem as operações com a quantidade de medições. Clique nas certas para marcar. Atenção: o histórico tem lançamentos errados, então confira antes.' },
      { o_que: 'Na Folha de Apontamentos, se a operação escolhida não estiver entre as operações do posto, aparece um aviso amarelo mostrando o que aquele posto faz.',
        como: 'Escolha a operação e o equipamento como sempre. Se aparecer o aviso, confira se escolheu certo. O aviso não impede de salvar.' },
      { o_que: 'O cartão de cada máquina mostra o tipo, o processo, as pessoas, as horas por turno e quantas operações tem. Quando não tem nenhuma, aparece "sem operações" em amarelo.',
        como: 'Basta abrir Máquinas / Recursos.' }
    ]
  },
  {
    versao: '7.16',
    data: '22/12/2026',
    titulo: 'Desenvolvimento: mover chamado não dá mais "permission denied"',
    mudancas: [
      { o_que: 'Com a página do Desenvolvimento aberta por muito tempo, mover um chamado no quadro dava o erro "permission denied". Agora o sistema renova o acesso sozinho antes de mover, salvar as datas ou excluir.',
        como: 'Use o quadro normalmente. Se o acesso não puder ser renovado, aparece o aviso para atualizar a página (F5) e tentar de novo.' }
    ]
  },
  {
    versao: '7.15',
    data: '22/12/2026',
    titulo: 'Cronoanálise: mínimo, máximo e meta de produção',
    mudancas: [
      { o_que: 'A Folha de Apontamentos agora mostra, para cada peça, a meta mínima (do tempo mais lento), a meta padrão (do tempo médio) e a meta máxima (do tempo mais rápido), em peças por hora e por dia.',
        como: 'Preencha a folha como sempre. Logo abaixo da tabela aparece o quadro "Meta de produção" de cada código de peça, atualizado a cada linha.' },
      { o_que: 'A medição mais rápida fica marcada como MÍN (verde) e a mais lenta como MÁX (vermelho).',
        como: 'Olhe a coluna "Situação" da folha.' },
      { o_que: 'Dá para descartar uma medição que saiu fora do normal (ex.: parada para abastecer). Ela fica riscada na folha, mas não entra nas contas.',
        como: 'Na linha, clique em "Descartar" e escreva o motivo (obrigatório). Para voltar a valer, clique na setinha ao lado do motivo.' },
      { o_que: 'Quando o tempo varia mais de 30% entre a medição mais rápida e a mais lenta, aparece o alerta "Processo instável". Na Solda, Montagem, Dobradeiras EMT e BLM e na OMP, o alerta fica em vermelho.',
        como: 'O alerta aparece sozinho no quadro da meta. Verifique abastecimento, método ou se alguma medição saiu fora do padrão.' },
      { o_que: 'O quadro da meta mostra quantas medições já foram feitas e quantas ainda faltam (Nº Rep.).',
        como: 'Veja o cartão "Válidas × Nº Rep.". Se aparecer "faltam X medições", continue medindo.' },
      { o_que: 'Dá para conferir o que foi produzido no dia contra a meta, com cores: vermelho (abaixo do mínimo), amarelo (entre o mínimo e o padrão), verde (na meta) e azul (acima do máximo: conferir o apontamento).',
        como: 'No quadro da meta ou na aba nova "Metas", digite as peças produzidas no dia no campo "Realizado". A cor aparece na hora.' },
      { o_que: 'Ao salvar a folha, a meta de cada peça fica gravada com a data e quem mediu. A aba nova "Metas" mostra a meta mais recente de cada peça, operação e equipamento.',
        como: 'Na Cronoanálise, abra a aba "Metas" e use a busca para achar a peça.' },
      { o_que: 'A folha avisa quando a operação escolhida nunca foi medida naquele equipamento.',
        como: 'Se aparecer o aviso amarelo "Operação e equipamento não combinam?", confira se escolheu a operação e o equipamento certos.' },
      { o_que: 'PDF, Excel e Word da folha agora saem com a coluna "Situação" e a tabela de metas. O Excel tem uma aba "Metas".',
        como: 'Use os botões PDF, Excel ou Word como antes.' }
    ]
  },
  {
    versao: '7.14',
    data: '21/12/2026',
    titulo: 'Hora a Hora: líder informa quantas pessoas trabalham antes de lançar',
    mudancas: [
      { o_que: 'Ao abrir o Apontamento, o líder tem que informar quantas pessoas estão trabalhando hoje em cada setor. Enquanto não preencher, o lançamento fica travado. Metalurgia e Solda não precisam.',
        como: 'Quando abrir o Apontamento de manhã, aparece a tela "Antes de começar". Digite o número de pessoas de cada setor (na Montagem, uma para Cadeira e outra para Mesa) e clique em "Salvar e começar".' },
      { o_que: 'Se mudar a quantidade de pessoas durante o dia, o líder pode corrigir. Toda correção fica registrada, com quem mudou e quando.',
        como: 'No Apontamento, na faixa "Pessoas hoje", clique em "Corrigir", ajuste o número e clique em "Salvar".' },
      { o_que: 'No Apontamento, cada hora agora mostra o período, para não confundir: 8h–9h, 16h–17h, 17h–17h30 e 17h30–18h30 (hora extra).',
        como: 'Lance a quantidade na caixa do período certo, como antes. Só o nome da hora mudou.' },
      { o_que: 'O Painel do Diretor (Gerencial) segue o expediente novo nas horas do Hora a Hora. A meta do dia na TV agora é igual à do Hora a Hora, mesmo com hora extra ligada.',
        como: 'Nada muda no uso: abra o Painel ou a TV normalmente. O esperado até agora e as barras por hora já usam o horário novo.' }
    ]
  },
  {
    versao: '7.13',
    data: '21/12/2026',
    titulo: 'Hora a Hora: expediente novo a partir de 21/12',
    mudancas: [
      { o_que: 'O Hora a Hora segue o expediente novo: de segunda a quinta das 8h às 17h30, e sexta, sábado e domingo das 8h às 16h30. A hora extra vai até 18h30 (segunda a quinta) e até 17h30 (sexta em diante).',
        como: 'No Apontamento, as colunas agora vão de 09h até 17h30 (ou 16h30 na sexta). A coluna 18h30 (ou 17h30 na sexta) é a hora extra. Os dias até 20/12 continuam com o horário antigo.' },
      { o_que: 'Todas as horas têm a mesma meta. A última meia hora do dia tem metade da meta.',
        como: 'O PCP continua digitando a meta do dia em Metas. O sistema divide sozinho pelas horas do dia. Com a hora extra ligada, a meta do dia não muda: ela só é dividida por mais horas.' },
      { o_que: 'A sexta-feira agora também pode ter hora extra.',
        como: 'Em Metas, escolha a data e ligue "Hora extra", igual aos outros dias.' }
    ]
  },
  {
    versao: '7.12',
    data: '12/12/2026',
    titulo: 'BIP: mesmo produto mais de uma vez na Programação',
    mudancas: [
      { o_que: 'Na simulação da Programação, agora dá pra adicionar o mesmo produto mais de uma vez.',
        como: 'Busque o produto e clique nele de novo: entra uma linha nova, com a quantidade de pacotes dela. Ao fechar o carregamento, as linhas do mesmo produto são somadas num item só.' },
      { o_que: 'Também dá pra mudar a quantidade de unidades da linha, para pacote incompleto. A medida e o m³ não mudam.',
        como: 'Na linha do produto, digite as unidades certas no campo Und (fica com borda laranja). Para voltar ao normal, clique em "padrão" embaixo do campo. Se mudar os pacotes, as unidades voltam ao padrão.' }
    ]
  },
  {
    versao: '7.11',
    data: '12/12/2026',
    titulo: 'Hora a Hora: pessoas e itens do dia, item no Apontamento, Dev Dashboard e hora das 19h',
    mudancas: [
      { o_que: 'Agora dá pra lançar a hora das 19h no Hora a Hora. Antes ela não salvava.',
        como: 'No Apontamento, preencha a coluna 19h normalmente, como as outras horas. Na Metalurgia, a contagem do CODI já separa as 18h das 19h sozinha.' },
      { o_que: 'Nas Metas, cada setor ganhou o campo QTD CLB, para informar quantas pessoas trabalharam no setor naquele dia.',
        como: 'Em Metas, digite o número no campo QTD CLB, ao lado do nome do setor, e clique em "Salvar" do setor. Só o PCP preenche. O líder continua lançando igual.' },
      { o_que: 'Nas Metas, o PCP lança quais itens o setor tem que fazer no dia e quanto de cada um. O item é escolhido de uma lista, para não ter o mesmo item escrito de jeitos diferentes.',
        como: 'Embaixo do nome do setor, clique em "Adicionar item", clique em "Escolher item", busque pelo código e digite a quantidade. Repita para cada item do dia e clique em "Salvar" do setor.' },
      { o_que: 'No Apontamento, o líder marca qual item a máquina está fazendo: inicia o item, troca quando muda e finaliza quando acaba. Cada hora mostra o item, e o plano do dia mostra quanto já saiu de cada item.',
        como: 'No cartão da máquina, clique em "Iniciar item", escolha o item da lista do PCP (ou "Outro item") e a hora. Quando mudar de item, clique em "Trocar", escolha o novo item, a hora e quantas peças do item antigo saíram nessa hora. No fim, clique em "Finalizar". Lance as horas normalmente.' },
      { o_que: 'Item novo é cadastrado uma vez só. Se já existir um parecido (por exemplo CJA-01 e "cja 1"), o sistema avisa e não deixa repetir.',
        como: 'Na lista de itens, clique em "+ Novo item", digite o código e, se quiser, uma descrição, e clique em "Cadastrar". Se aparecer "Já existe...", clique em "Usar" para escolher o que já existe.' },
      { o_que: 'Nova aba Itens, com a lista de itens cadastrados e quantas vezes cada um foi usado.',
        como: 'No menu do Hora a Hora, abra "Itens". O administrador pode clicar em "Renomear" para corrigir o nome, ou em "Juntar" para passar tudo de um item duplicado para o certo.' },
      { o_que: 'Na Montagem, a QTD CLB e os itens são lançados por estação (Cadeira e Mesa), e o setor mostra o total de pessoas.',
        como: 'Em Metas, na Montagem, preencha a QTD CLB e os itens dentro de cada estação, ao lado da meta dela. O total aparece no topo do setor.' },
      { o_que: 'Nova aba Dev Dashboard, ainda em teste, com a produtividade do setor: quanto produziu, quantas vezes bateu a meta, média produzida contra a média da meta, peças por pessoa por hora e números por item (planejado, produzido e % do plano).',
        como: 'No menu do Hora a Hora, abra "Dev Dashboard", escolha o setor e o período (esta semana, semana passada, este mês ou "Escolher datas"). Na Montagem dá pra ver uma estação só. As abas com o selo DEV piscando estão em ajuste e os números podem mudar.' },
      { o_que: 'No Dev Dashboard, o aviso "Meta fora da realidade" mostra quando a meta está bem acima do que o setor consegue fazer, e sugere uma meta alcançável.',
        como: 'O aviso aparece sozinho, em amarelo, abaixo dos números do topo, quando a meta foi batida em menos de 30% dos dias e a produção média ficou abaixo de 80% da meta. O dia de hoje aparece como "em andamento" e só entra na conta depois que acaba.' },
      { o_que: 'No Dev Dashboard, a opção "Todos os setores" compara os setores lado a lado.',
        como: 'No seletor de setor, escolha "Todos os setores". Cada linha mostra o produzido, a meta, o % da meta, quantas vezes bateu e a situação. Clique num setor para ver o detalhe.' }
    ]
  },
  {
    versao: '7.10',
    data: '09/12/2026',
    titulo: 'Segurança: várias ocorrências no mês e função do colaborador',
    mudancas: [
      { o_que: 'Em Segurança, agora dá pra lançar até 3 ocorrências excepcionais no mesmo mês, cada uma com a sua descrição.',
        como: 'No Lançamento, clique em "Adicionar ocorrência", escolha Liderança ou Equipe e marque o que aconteceu. Para mais uma, clique em "Adicionar outra ocorrência" e depois salve.' },
      { o_que: 'Em Acidentes e Afastamentos, a função do colaborador vem preenchida. Nas ocorrências internas, o cargo também.',
        como: 'Escolha o nome na lista que aparece ao digitar. Se a função vier vazia ou errada, digite a certa no campo.' },
      { o_que: 'No RH, o cadastro do colaborador ganhou o campo Função.',
        como: 'Em Colaboradores, aba Cadastro do Efetivo, clique em "Editar" e preencha a Função. O aviso amarelo mostra quem ainda está sem.' }
    ]
  },
  {
    versao: '7.09',
    data: '09/12/2026',
    titulo: 'BIP: porcentagem dos carregamentos voltou a funcionar',
    mudancas: [
      { o_que: 'A porcentagem e a quantidade de pacotes bipados voltaram a aparecer certas na tela inicial do BIP, que estava mostrando 0%. Nenhum bipe foi perdido.',
        como: 'Abra o BIP e atualize a página. O cartão do carregamento mostra o andamento sem precisar clicar nele.' },
      { o_que: 'O relatório Gerencial do BIP também foi corrigido para períodos com muitos carregamentos.',
        como: 'Em Gerencial, escolha o período normalmente e confira os totais.' }
    ]
  },
  {
    versao: '7.08',
    data: '08/12/2026',
    titulo: 'Hora a Hora: hora extra não aumenta mais a meta do dia',
    mudancas: [
      { o_que: 'Ao ligar a hora extra (até 19h), a meta total de cada máquina continua a mesma que o PCP digitou. Antes ela aumentava sozinha.',
        como: 'Em Metas Diárias, digite a meta do dia de cada máquina e ligue "Hora extra (até 19h)" se for o caso. O total não muda, só a meta de cada hora fica menor, porque passa a ser dividida até as 19h.' }
    ]
  },
  {
    versao: '7.07.3',
    data: '04/12/2026',
    titulo: 'Manutenção: criar novas categorias de falha',
    mudancas: [
      { o_que: 'Ao fechar uma OS, dá pra criar uma categoria de falha nova quando nenhuma das existentes serve.',
        como: 'No campo "Categoria da falha", escolha "+ Nova categoria" no fim da lista, digite o nome e clique em "Criar e usar". A categoria já fica marcada na OS. Técnicos de manutenção e admin podem criar.' },
      { o_que: 'O admin ganhou a tela "Categorias de falha" para renomear ou desativar categorias.',
        como: 'Em Ordens de Serviço, clique em "Categorias de falha" (ao lado de "Abrir OS"). Mude o nome e clique em Salvar, ou desligue a chave para desativar. A desativada some do menu, mas as OS antigas e os indicadores continuam com ela.' },
      { o_que: 'As categorias novas entram sozinhas no Pareto de Falhas e no detalhe dos técnicos.',
        como: 'Não precisa fazer nada. Assim que uma OS for fechada com a categoria nova, ela aparece nos Indicadores.' }
    ]
  },
  {
    versao: '7.07.2',
    data: '04/12/2026',
    titulo: 'Manutenção: detalhe de cada técnico nos indicadores',
    mudancas: [
      { o_que: 'Na aba "Por Técnico" dos Indicadores, clicar no nome de um técnico abre o detalhe dele logo abaixo.',
        como: 'Clique na linha do técnico na tabela "Tempo médio de reparo por técnico". Para voltar a ver todos, clique de novo na linha ou em "Voltar para todos".' },
      { o_que: 'O detalhe mostra as 10 OS mais demoradas do técnico, as máquinas onde ele mais gastou tempo, o tempo dele em cada tipo de falha comparado com a equipe e quantas OS caíram em cada faixa de tempo.',
        como: 'Clique numa das OS mais demoradas para ver o problema, o diagnóstico, o serviço executado e as peças usadas. Tempo em verde está dentro da meta, em vermelho passou.' }
    ]
  },
  {
    versao: '7.07.1',
    data: '04/12/2026',
    titulo: 'Manutenção: indicadores por técnico',
    mudancas: [
      { o_que: 'Os Indicadores da Manutenção ganharam a aba "Por Técnico", que mostra o tempo médio de reparo (MTTR) de cada técnico.',
        como: 'Em Indicadores, clique em "Por Técnico" (ao lado de Geral e Por Setor). Escolha o período, o setor e o técnico, ou deixe "Todos" para ver o ranking da equipe.' },
      { o_que: 'A tela mostra quem é o técnico mais rápido, quantas OS foram analisadas, a meta de MTTR, o ranking e a evolução mês a mês de cada técnico contra a média da equipe.',
        como: 'Só entram OS que pararam a máquina e já foram fechadas, a mesma regra da aba Geral. Para aparecer como mais rápido, o técnico precisa de pelo menos 3 OS no período. O PCM não entra no ranking.' },
      { o_que: 'As OS fechadas sem técnico aparecem numa linha "Sem técnico" e num aviso amarelo.',
        como: 'Abra essas OS em Ordens de Serviço e preencha o técnico para elas passarem a contar no MTTR dele.' }
    ]
  },
  {
    versao: '7.07',
    data: '03/12/2026',
    titulo: 'BIP: cadastrar produto novo na Programação e excluir cadastros',
    mudancas: [
      { o_que: 'Ao cadastrar a medida de uma embalagem, agora dá pra criar um produto que ainda não existe no BIP.',
        como: 'Em Programação, aba Medidas das embalagens, clique em "Nova medida", depois no campo Produto clique em "Cadastrar produto novo" e digite o código e a descrição.' },
      { o_que: 'Na simulação, se o código buscado não existir, dá pra cadastrar na hora e ele já entra na conta.',
        como: 'Digite o código na busca da simulação. Se não aparecer, clique em "Não achou? Cadastrar", preencha a medida e salve.' },
      { o_que: 'Medidas, motoristas e caminhões agora podem ser excluídos, além de arquivados.',
        como: 'No cartão do item, clique em "Excluir" e confirme. Os carregamentos antigos continuam com o nome e a placa.' }
    ]
  },
  {
    versao: '7.06',
    data: '03/12/2026',
    titulo: 'Segurança: novos pontos a partir de novembro e líder de cada mês',
    resumo: 'Na Liderança, todos os itens passam a valer 10 pontos a partir de novembro/2026. O item da CIPA mudou de nome. O painel agora mostra o líder de cada mês, então trocar o líder não muda mais o histórico.',
    mudancas: [
      {
        app: 'Segurança: item da CIPA com nome novo',
        o_que: 'O item "Liberação dos CIPISTAS para atividades da CIPA" agora se chama "Participação e liberação da equipe para ações de SST", porque nem toda equipe tem CIPISTA e há outras ações para avaliar.',
        como: 'Nada muda no uso: o item continua no mesmo lugar do Lançamento, só com o nome novo.',
      },
      {
        app: 'Segurança: pontos da Liderança a partir de novembro/2026',
        o_que: 'A partir de novembro/2026, o item de participação nas ações de SST passa de 5 para 10 pontos e o Cumprimento dos Planos de Ação passa de 15 para 10. A Liderança continua somando 60. Os meses até outubro mantêm os pontos antigos, então as notas já lançadas não mudam.',
        como: 'No Lançamento, ao escolher o mês, cada item já mostra quantos pontos vale naquele mês, e a nota ao vivo segue a regra do mês escolhido. Na página do setor, os critérios também mostram os pontos do mês avaliado.',
      },
      {
        app: 'Segurança: líder de cada mês no painel',
        o_que: 'O painel mostra o líder que estava no setor em cada mês, e não mais o líder atual em todos os meses. A Marcenaria passa a ter DANIEL RADMANN CUNHA como líder a partir de novembro/2026.',
        como: 'Ao trocar o líder na aba Líderes, os novos lançamentos já vêm com o nome novo, e os meses anteriores continuam com o líder da época. No modo trimestre, aparece o líder do mês mais recente avaliado.',
      },
    ],
  },
  {
    versao: '7.05',
    data: '02/12/2026',
    titulo: 'BIP: aba Programação (quanto cabe no caminhão)',
    resumo: 'A conta de m³ que era feita na planilha agora está no BIP. Dá para simular a carga, ver quanto ocupa do caminhão e, se quiser, já fechar o carregamento dali.',
    mudancas: [
      {
        app: 'BIP: Programação (simular)',
        o_que: 'Aba nova onde você escolhe os produtos, digita a quantidade de pacotes e o sistema mostra o m³ total e quanto ocupa do caminhão.',
        como: 'No menu, clique em "Programação". Escolha o caminhão (ou deixe "Só estudo, sem caminhão"), busque o produto pelo código ou nome e digite os pacotes. Embaixo aparecem o m³ total, a barra de ocupação (verde, amarela ou vermelha), quanto sobra e quantos pacotes ainda cabem. Quando o caminhão não tem altura cadastrada, o sistema usa 2,90 m. A simulação fica guardada até você clicar em "Limpar".',
      },
      {
        app: 'BIP: Fechar carregamento pela Programação',
        o_que: 'A simulação pode virar um carregamento de verdade, sem digitar tudo de novo. É opcional: o Novo Carregamento continua funcionando igual.',
        como: 'Com o caminhão escolhido e os pacotes preenchidos, clique em "Fechar carregamento". Escolha o motorista, preencha o número do pedido, a data e a cidade e clique em "Criar carregamento". A tela de bipagem abre em seguida.',
      },
      {
        app: 'BIP: Medidas das embalagens',
        o_que: 'As medidas de cada pacote (altura, largura, comprimento e unidades por pacote) vieram da planilha de cálculo de m³. Os produtos que ainda não têm medida ficam marcados.',
        como: 'Na Programação, abra "Medidas das embalagens". Marque "Só sem medida" para ver o que falta, clique em "Editar" e preencha as medidas em metros (pode usar vírgula). Na simulação, um produto sem medida aparece com aviso e o link "cadastrar medida".',
      },
    ],
  },
  {
    versao: '7.04',
    data: '02/12/2026',
    titulo: 'Desenvolvimento: solicitação não se perde mais',
    resumo: 'Quem demorava escrevendo uma solicitação recebia um erro na hora de enviar e perdia o texto. Agora o texto fica guardado e a tela explica o que fazer.',
    mudancas: [
      {
        app: 'Desenvolvimento: texto guardado enquanto você escreve',
        o_que: 'O que você digita em Nova solicitação fica guardado sozinho. Se fechar ou recarregar a página, o texto volta.',
        como: 'Não precisa fazer nada. Abra Nova solicitação e os campos voltam preenchidos com o que você estava escrevendo. Depois que a solicitação é enviada, o rascunho é apagado.',
      },
      {
        app: 'Desenvolvimento: aviso de login vencido',
        o_que: 'Se a página ficou aberta muito tempo e o login venceu, aparece o aviso "Sua sessão expirou" no lugar do erro em inglês.',
        como: 'Quando aparecer o aviso, volte ao SMERP e abra o Desenvolvimento de novo. O texto vai estar lá; é só colar os prints outra vez e clicar em Enviar solicitação.',
      },
      {
        app: 'Desenvolvimento: prints aparecem e textos maiores',
        o_que: 'As miniaturas dos prints colados agora aparecem certinho (antes ficavam quebradas). Os campos de texto aceitam até 20 mil caracteres.',
        como: 'Cole o print com Ctrl+V ou arraste a imagem; a miniatura aparece embaixo. Se algum campo passar do limite, a tela avisa qual é antes de enviar.',
      },
    ],
  },
  {
    versao: '7.03',
    data: '02/12/2026',
    titulo: 'BIP: cadastro de Motoristas e Caminhões',
    resumo: 'O BIP ganhou uma aba para guardar os motoristas de frete e os caminhões, com o tamanho de cada caminhão. Na hora de criar o carregamento é só escolher da lista, e o tamanho do caminhão sai no PDF.',
    mudancas: [
      {
        app: 'BIP: Motoristas e Caminhões',
        o_que: 'Aba nova no menu do BIP com duas listas: Motoristas (nome, transportadora e telefone) e Caminhões (placa, comprimento, largura e, se quiser, altura). Qualquer pessoa do BIP pode cadastrar e editar.',
        como: 'No menu, clique em "Motoristas e Caminhões" (no celular fica em "Mais"). Use "Novo motorista" ou "Novo caminhão", preencha e salve. As medidas são em metros e podem ser digitadas com vírgula (11,5). Quem não for mais usado pode ser arquivado; ele sai das sugestões, mas os carregamentos antigos continuam com o nome.',
      },
      {
        app: 'BIP: Escolher motorista e placa no carregamento',
        o_que: 'No Novo Carregamento, ao editar um carregamento e no Registro de Carregamento, os campos Motorista e Placa mostram o que já está cadastrado.',
        como: 'Comece a digitar o nome ou a placa e clique na sugestão. Ao escolher a placa, o tamanho do caminhão aparece embaixo do campo. Se o motorista ou o caminhão ainda não existir, clique em "Cadastrar" logo abaixo do campo e salve sem sair da tela.',
      },
      {
        app: 'BIP: Tamanho do caminhão no PDF',
        o_que: 'O PDF do Registro de Carregamento e o Relatório de Carregamento mostram o tamanho do caminhão ao lado da placa.',
        como: 'Não precisa fazer nada: se a placa estiver cadastrada com as medidas, o tamanho aparece sozinho no PDF (ex.: AZR0D70, caminhão 11,5 × 2,5 m).',
      },
    ],
  },
  {
    versao: '7.02',
    data: '10/11/2026',
    titulo: 'Hora a Hora: Metalurgia e Solda lançadas sozinhas pela contagem do CODI',
    resumo: 'Na Metalurgia e na Solda, as peças de cada hora agora entram sozinhas no Hora a Hora, direto da contagem do CODI. O líder só lança à mão quando quiser corrigir ou quando a contagem parar.',
    mudancas: [
      {
        app: 'Hora a Hora: Lançamento automático (Solda)',
        o_que: 'Na Solda, os Box 1 a 7 e o Robô 3 também recebem as peças de cada hora sozinhas, igual ao que o CODI contou. Os Robôs 1 e 2 continuam com lançamento manual.',
        como: 'Funciona igual à Metalurgia: a hora que veio do CODI aparece com borda azul e a etiqueta "CODI" no Apontamento; para corrigir, digite o número físico na hora.',
      },
      {
        app: 'Hora a Hora: Lançamento automático (Metalurgia)',
        o_que: 'As máquinas da Metalurgia ligadas ao CODI (K6 151, K6 152, Viterbo, OMP, BLM, Robótica e EMT dobra) recebem as peças de cada hora sozinhas, igual ao que o CODI contou. A TV atualiza junto. A EMT furo continua manual porque não está no CODI.',
        como: 'Não precisa digitar nada. Na tela de Apontamento, a hora que veio do CODI aparece com borda azul brilhante e a etiqueta "CODI". O que o CODI contar entre 12h e 13h entra na hora 14h. Se aparecer "estorno" com número negativo, é porque alguém corrigiu um apontamento no CODI naquela hora; o total do dia continua certo.',
      },
      {
        app: 'Hora a Hora: Corrigir com a contagem física',
        o_que: 'O líder pode trocar o número de qualquer hora pela contagem física. A partir daí o CODI não mexe mais naquela hora.',
        como: 'Digite o número no campo da hora e clique fora. A hora troca a borda azul por um contorno laranja com a etiqueta "MANUAL", mostrando que foi alterada à mão, com o botão "CODI: (número) · usar" embaixo. Clique nesse botão se quiser voltar a usar o número do CODI.',
      },
      {
        app: 'Hora a Hora: Aviso de contagem parada',
        o_que: 'Se a contagem do CODI parar de chegar por mais de 3 minutos, aparece uma faixa vermelha na TV e na tela de Apontamento do líder. O PCP também vê o aviso se passar de 15 minutos.',
        como: 'Quando aparecer a faixa, o líder lança as horas à mão no Apontamento. Quando o CODI voltar, a faixa some sozinha e as horas que ficaram vazias são completadas automaticamente; o que o líder lançou fica como está.',
      },
    ],
  },
  {
    versao: '7.00',
    data: '03/11/2026',
    titulo: 'Acidentes e Afastamentos: nova área de Ocorrências Internas',
    resumo: 'O app de Acidentes e Afastamentos ganhou a área "Interno", que substitui a planilha de controle de ocorrências: lançamento com fotos pelo celular, lista de registros, gráficos e comparativo com 2025.',
    mudancas: [
      {
        app: 'Acidentes: Menu Interno',
        o_que: 'No menu da esquerda apareceu o item "Interno". Ele abre e fecha mostrando as telas das ocorrências internas: Lançamento, Registros e fotos, Gráficos e Comparativo 2025 x 2026.',
        como: 'Clique em "Interno" no menu para abrir a lista e escolha a tela. Clique de novo na setinha para fechar.',
      },
      {
        app: 'Acidentes: Lançar ocorrência',
        o_que: 'As ocorrências internas (CPT, SPT, incidente e atendimento ambulatorial) agora são lançadas direto no sistema, com fotos, em vez da planilha. Só a equipe autorizada lança; os demais só consultam.',
        como: 'Em Interno > Lançamento, preencha data, líder, empregado (digite o nome para buscar), tipo de evento, descrição e se houve lesão ou hospital. Se marcar SIM em "Houve lesão?", escreva na linha "Parte do corpo atingida" (ex.: mão esquerda). Toque em "Adicionar fotos" para tirar foto ou escolher da galeria e depois em "Salvar ocorrência". Se alguma foto não subir, toque em "Tentar de novo".',
      },
      {
        app: 'Acidentes: Registros e fotos',
        o_que: 'Lista de todas as ocorrências internas com as fotos em miniatura, já com os registros de 2026 trazidos da planilha.',
        como: 'Em Interno > Registros e fotos, escolha o ano no filtro "Ano:" e, se quiser, o mês no filtro "Mês:" (ou Todos). Toque numa miniatura para ver a foto grande. Se aparecer "Foto não carregou", toque em "Tentar de novo". Lembre: são dados de saúde dos colaboradores, não compartilhe prints fora da equipe de segurança.',
      },
      {
        app: 'Acidentes: Editar e excluir',
        o_que: 'Quem lança as ocorrências internas agora pode corrigir ou excluir um registro. Os registros trazidos da planilha aparecem como "A revisar" até alguém conferir e salvar.',
        como: 'Em Interno > Registros e fotos, toque no lápis ao lado da ocorrência, corrija o que precisar (pode incluir ou remover fotos) e toque em "Salvar alterações": o aviso "A revisar" some. Para apagar, toque na lixeira e confirme em "Excluir". A exclusão não tem volta.',
      },
      {
        app: 'Acidentes: Gráficos e comparativo',
        o_que: 'Gráficos das ocorrências internas, com cor fixa por tipo: CPT vermelho, SPT dourado, Incidente cinza escuro e Atendimento ambulatorial azul. Incidentes e atendimentos ambulatoriais têm gráfico próprio, separados dos acidentes (CPT e SPT). Também há um comparativo mês a mês entre 2025 e 2026.',
        como: 'Em Interno > Gráficos escolha o ano e, se quiser, o mês nos filtros "Ano:" e "Mês:". No topo aparecem os cartões: Total de eventos (cada registro conta uma vez, mesmo marcado com mais de um tipo), CPT (com perda de tempo), SPT (sem perda de tempo), Incidentes, Atendimentos ambulatoriais e Setores envolvidos. Veja "Ocorrências por mês e tipo" (CPT e SPT lado a lado), "Incidentes por mês" e "Atendimentos ambulatoriais por mês". Em Interno > Comparativo 2025 x 2026 veja lado a lado quantas ocorrências teve em cada mês nos dois anos.',
      },
      {
        app: 'Acidentes: Setores',
        o_que: 'Na lista de setores, "Segurança" passou a se chamar "SESMT", e Desempeno e Inspeção viraram um setor só: "Desempeno / Inspeção".',
        como: 'Ao lançar um acidente ou uma ocorrência interna, escolha "SESMT" para o setor de segurança do trabalho e "Desempeno / Inspeção" para quem é do desempeno ou da inspeção. Os registros antigos desses setores passam a aparecer com o nome novo.',
      },
    ],
  },
  {
    versao: '6.99',
    data: '26/10/2026',
    titulo: 'Gerencial: botões Hoje e Dia anterior voltaram a funcionar',
    resumo: 'No painel do Gerencial, clicar em "Hoje" ou "Dia anterior" na parte da fábrica deixava a tela com erro. Agora troca o dia normalmente.',
    mudancas: [
      {
        app: 'Gerencial: Hoje / Dia anterior',
        o_que: 'Os botões que trocam entre o dia de hoje e o dia anterior na produção da fábrica davam erro na tela ao serem clicados. O problema foi corrigido.',
        como: 'No painel do Gerencial, vá até a parte da produção da fábrica e clique em "Hoje" para ver o dia ao vivo ou em "Dia anterior" para ver o último dia fechado. Os números e setores mudam para o dia escolhido.',
      },
    ],
  },
  {
    versao: '6.98',
    data: '23/10/2026',
    titulo: 'Gestor de Frota abre em celular Android antigo',
    resumo: 'O Gestor de Frota e a tela de login do SMERP agora funcionam em celulares Android com o Chrome desatualizado (a partir da versão 85), mesmo sem conseguir atualizar pela Play Store.',
    mudancas: [
      {
        app: 'Frota: Celular antigo',
        o_que: 'Em celulares com Chrome antigo o Gestor de Frota abria sem visual ou não aparecia. Agora ele abre normal, com as telas, botões e janelas no lugar certo.',
        como: 'Nada muda no uso: entre no SMERP pelo celular, toque em "Gestor de Frota" e use como sempre. Se o celular ainda mostrar a tela em branco, feche o navegador e abra de novo para carregar a versão nova.',
      },
      {
        app: 'Frota: Janelas no celular',
        o_que: 'As janelas (abrir lançamento, solicitação, iniciar rota e outras) agora sempre cabem na tela do celular, com uma pequena margem, e ficaram mais compactas.',
        como: 'Toque no botão que abre a janela (ex.: "Novo lançamento"). Se o formulário for maior que a tela, arraste para cima dentro da janela para ver o resto e chegar no botão de salvar.',
      },
      {
        app: 'SMERP: Login no celular',
        o_que: 'Nos celulares com Chrome antigo, a caixa de login do SMERP ficava encostada no canto da tela. Agora ela aparece centralizada.',
        como: 'Abra o SMERP no celular, digite e-mail e senha e toque em "Entrar".',
      },
    ],
  },
  {
    versao: '6.97',
    data: '23/10/2026',
    titulo: 'Manutenção: editar OS e ajuste nos filtros',
    resumo: 'O administrador da manutenção agora pode editar uma OS já aberta, por exemplo para mudar a prioridade. O botão Excel saiu da barra de filtros.',
    mudancas: [
      {
        app: 'Manutenção: Editar OS',
        o_que: 'Novo botão "Editar" em cada OS, só para administradores. Permite corrigir título, setor, máquina, responsável, descrição, condição da máquina e prioridade.',
        como: 'Em Ordens de Serviço, clique em "Editar" na linha da OS. A janela abre com os dados atuais. Mude o que precisar (por exemplo, a prioridade de P3 para P1) e clique em "Salvar alterações". O que já foi registrado no atendimento e os tempos da OS não mudam. OS canceladas não podem ser editadas.',
      },
      {
        app: 'Manutenção: Lista de OS',
        o_que: 'Cada informação da linha da OS agora tem o nome na frente: Máquina, Setor, Solicitante, Técnico, Aberta em e Fechada em.',
        como: 'Basta abrir Ordens de Serviço. Embaixo do título de cada OS aparece o número e os dados com o nome de cada um, para saber na hora o que é o quê. Nas OS em aberto o botão é "Atender" (ou "Continuar"); o "Ver detalhes" aparece só nas OS fechadas e canceladas.',
      },
      {
        app: 'Manutenção: Modo escuro',
        o_que: 'Corrigido o fundo dos blocos amarelos (Classificação, Causa e rastreabilidade) e dos selos, que ficavam cinza e sem leitura no modo escuro.',
        como: 'Nada muda no uso. Com o modo escuro ligado, as janelas de abrir, editar e ver a OS agora ficam legíveis.',
      },
      {
        app: 'Manutenção: Classificação da OS',
        o_que: 'Prioridade e responsável só podem ser escolhidos pelo PCM da manutenção (administrador). A condição da máquina (amarela ou vermelha) continua sendo escolhida por quem abre a OS.',
        como: 'Ao abrir a OS, marque se a máquina está Amarela (operando com pendência) ou Vermelha (parada). Para quem não é administrador, a OS entra como P3 média e sem técnico; depois o PCM clica em "Editar" e ajusta a prioridade e o responsável.',
      },
      {
        app: 'Manutenção: Finalizar OS',
        o_que: 'Só o PCM da manutenção (administrador) pode finalizar uma OS. Os técnicos continuam atendendo e registrando o serviço.',
        como: 'O técnico abre a OS em "Atender", preenche defeito, categoria, serviço, materiais e fotos, e clica em "Salvar progresso". A OS fica "Em andamento". O PCM abre em "Continuar", revisa e clica em "Finalizar OS".',
      },
      {
        app: 'Manutenção: Quem atende a OS',
        o_que: 'O botão "Atender" só aparece para a equipe de manutenção (técnicos e PCM). Quem é da produção abre a OS e acompanha a lista, mas não atende.',
        como: 'Usuários da produção continuam abrindo OS pelo botão "Abrir OS" e vendo a situação de cada uma na lista. O atendimento é feito pelos técnicos da manutenção.',
      },
      {
        app: 'Manutenção: Filtros',
        o_que: 'O botão Excel foi retirado da barra de filtros.',
        como: 'Os filtros continuam iguais. Para salvar uma OS, use "Exportar PDF" dentro de "Ver detalhes".',
      },
    ],
  },
  {
    versao: '6.95',
    data: '23/10/2026',
    titulo: 'Manutenção: tela de Ordens de Serviço renovada',
    resumo: 'A tela de Ordens de Serviço do Pro-Care ficou mais organizada e fácil de ler. A OS agora tem título e prioridade, o histórico mostra os pedidos de compra com o tempo descontado, e dá para filtrar por data, exportar para Excel e salvar a OS em PDF.',
    mudancas: [
      {
        app: 'Manutenção: Abrir OS',
        o_que: 'A janela de abrir OS foi redesenhada e ganhou três campos: título da ordem, responsável (técnico) e prioridade de P1 a P4.',
        como: 'Em Ordens de Serviço, clique em "Abrir OS". Escreva um título curto (ex.: "Vibração no motor"), escolha a máquina e, se já souber, o técnico responsável ("Definir depois" deixa em branco). Descreva o problema. No bloco amarelo, marque a condição (amarela: operando com pendência, vermelha: máquina parada) e a prioridade: P1 crítica, P2 alta, P3 média ou P4 evolutiva. Clique em "Criar ordem de serviço". As OS antigas ficam como P3.',
      },
      {
        app: 'Manutenção: Lista de OS',
        o_que: 'As OS aparecem como linhas com uma bolinha de cor (vermelha se a máquina está parada), o título, a máquina, o setor e selos de prioridade, condição e status.',
        como: 'Na lista "OS em aberto", use "Atender" ou "Continuar" para registrar o serviço e "Ver detalhes" para consultar. Nas fechadas, clique na linha para abrir o histórico.',
      },
      {
        app: 'Manutenção: Filtros e Excel',
        o_que: 'O painel de filtros ganhou o período de abertura (de/até) e o botão Excel.',
        como: 'Escolha as datas em "Período de abertura" e os outros filtros que quiser. O botão "Excel" baixa uma planilha só com as OS que estão aparecendo na tela. "Limpar" volta tudo ao normal.',
      },
      {
        app: 'Manutenção: Histórico da OS',
        o_que: 'A visualização da OS mostra resumo, execução, causa, fotos em miniatura, linha do tempo e os pedidos de compra ligados à OS, com o tempo trabalhado, o tempo pausado esperando compra e o tempo total. Também dá para salvar em PDF.',
        como: 'Clique em "Ver detalhes" em qualquer OS. No bloco "Pedidos de compra" aparece cada solicitação com número, situação e quanto tempo a OS ficou pausada esperando por ela. Embaixo, o tempo trabalhado já vem descontando essas pausas, com a mesma conta da tela de atender. O botão "Exportar PDF", no topo, baixa a OS em PDF.',
      },
    ],
  },
  {
    versao: '6.94',
    data: '19/10/2026',
    titulo: 'Novo módulo: Marcenaria (cronômetro de máquina e hora a hora)',
    resumo: 'A marcenaria ganhou um sistema próprio. O líder controla cada máquina com START, PAUSA e FIM, lança as peças com o tempo correndo, e o sistema monta sozinho o hora a hora, o tempo rodando, o tempo parado e os motivos de parada.',
    mudancas: [
      {
        app: 'Marcenaria: Controle',
        o_que: 'Tela com um cartão por máquina: cronômetro ao vivo do tempo rodando no dia, peças feitas, peças por hora, tempo parado e a barra da meta do dia, com a marca de quanto já deveria ter sido feito até agora.',
        como: 'No Hub, abra Fábrica / Produção e clique em "Marcenaria". Quando a máquina começar, toque em START. Durante o trabalho, toque em +1, +5, +10 ou +N para lançar as peças (a seta desfaz o último lançamento). Se a máquina parar, toque em PAUSA e escreva o motivo, ou escolha um dos botões prontos (Almoço, Manutenção, Falta de material...). Para voltar, toque em RETOMAR. No fim, toque em FIM. "Encerrar tudo" fecha todas as máquinas de uma vez. A tela se atualiza sozinha em todos os aparelhos.',
      },
      {
        app: 'Marcenaria: Pausa planejada',
        o_que: 'Almoço e café podem ser marcados como pausa planejada, e aí não contam como máquina parada no indicador.',
        como: 'Ao pausar, escolha "Almoço" ou "Café / intervalo", ou marque a caixa "Pausa planejada". As outras paradas contam como tempo parado.',
      },
      {
        app: 'Marcenaria: Dashboard',
        o_que: 'Números do dia (peças, meta, tempo rodando, tempo parado, disponibilidade e peças por hora), meta × realizado por máquina, hora a hora colorido igual ao Hora a Hora, linha do tempo de cada máquina, ranking dos motivos de parada e relatório em PDF.',
        como: 'No menu, clique em "Dashboard". Escolha a data e, se quiser, uma máquina. Passe o mouse (ou toque) nas barras da linha do tempo para ver o horário e o motivo. O selo "Conferido com o banco" confirma que a conta da tela bate com a do banco. O botão "PDF" baixa o relatório do dia.',
      },
      {
        app: 'Marcenaria: Velocímetros de ritmo',
        o_que: 'No topo do Dashboard, um velocímetro para cada máquina e um para a marcenaria toda, igual ao da aba Setores do Gerencial. O ponteiro sobe conforme as peças são lançadas e mostra se a máquina está no ritmo da meta.',
        como: 'Abra o Dashboard da Marcenaria. O ponteiro compara as peças feitas com as que já deveriam ter saído até agora: vermelho abaixo de 90%, amarelo de 90 a 99%, verde de 100% em diante. Embaixo aparece quantas peças estão acima (▲) ou abaixo (▼) do esperado, e se a máquina está rodando ou parada. Com uma máquina só (ou escolhendo uma no filtro), o velocímetro fica grande e mostra também o ritmo real, quantas peças por hora faltam para bater a meta e a previsão para o fim do turno. A tela se atualiza sozinha.',
      },
      {
        app: 'Marcenaria: Histórico, máquinas e metas',
        o_que: 'O líder pode corrigir horários e quantidades lançados errado, e cadastrar as máquinas com a meta diária. Máquina esquecida rodando fecha sozinha no fim do expediente e aparece como "fechado automático".',
        como: 'Em "Histórico", escolha o dia e toque no lápis ao lado do horário ou da quantidade para corrigir (quantidade 0 exclui). Toda correção fica registrada. Em "Máquinas e metas", adicione a máquina com a meta padrão por dia; para um dia diferente, use "Meta de um dia específico". Máquina que não é mais usada pode ser arquivada.',
      },
      {
        app: 'Hub: Usuários',
        o_que: 'A Marcenaria aparece na aba Usuários para liberar o acesso, com três tipos: Administrador, Líder e Visualizador.',
        como: 'Na aba Usuários do Hub, marque "Marcenaria" e escolha o papel. Líder e Administrador operam o cronômetro; Visualizador só acompanha.',
      },
    ],
  },
  {
    versao: '6.93',
    data: '15/10/2026',
    titulo: 'BIP: achar carregamentos antigos nos Finalizados',
    resumo: 'Antes, a lista de Finalizados do BIP mostrava só os 12 carregamentos mais recentes, e os mais antigos não tinham como ser abertos pela tela. Agora dá para buscar, filtrar por data e ver todos.',
    mudancas: [
      {
        app: 'BIP: Finalizados',
        o_que: 'A seção Finalizados ganhou um campo de busca, um filtro de data e um botão "Mostrar mais". Todos os carregamentos finalizados podem ser encontrados e abertos, com o relatório de cada um.',
        como: 'Na tela Carregamentos do BIP, desça até "Finalizados". Digite no campo de busca o número do pedido, da carga, o nome do motorista, a placa ou a cidade. Ou escolha uma data para ver só os carregamentos daquele dia. Clique em "Limpar" para voltar à lista normal. Sem filtro, a lista mostra os 12 mais recentes e o botão "Mostrar mais" carrega os próximos.',
      },
    ],
  },
  {
    versao: '6.92',
    data: '09/10/2026',
    titulo: 'Gerencial: novo Painel do Diretor (computador, TV e celular)',
    resumo: 'O Gerencial virou o Painel do Diretor: os números mais importantes da fábrica, mês a mês, com os mesmos valores que aparecem em cada sistema (BIP, Hora a Hora, Pro-Care, Compras, RH e Segurança).',
    mudancas: [
      {
        app: 'Gerencial: Painel do Diretor',
        o_que: 'Menu novo por assunto: Abertura, Entrega, Produção, Setores, Manutenção, Compras, RH e Segurança. Cada tela mostra o mês atual, como ele está contra o mês anterior e contra a meta, e a evolução dos últimos 12 meses. Os números são buscados direto dos sistemas e se atualizam sozinhos.',
        como: 'Entre no Gerencial pelo Hub. A Abertura mostra os 6 números principais; clique num card ou no menu para abrir o assunto. Clique em um mês no gráfico para ver aquele mês. Cada card diz de onde vem o número e até quando o dado foi lançado. O botão "Fórmulas" mostra como cada número é calculado.',
      },
      {
        app: 'Gerencial: Setores (ao vivo)',
        o_que: 'Tela nova com cada setor da fábrica no dia: quanto já produziu, a meta do dia e um velocímetro dizendo se, até a última hora lançada, o setor está batendo a meta. Avisa quais máquinas ainda não lançaram e quais estão produzindo sem meta.',
        como: 'No menu, clique em "Setores". Use "Hoje" ou "Dia anterior". Clique num setor para ver as máquinas dele. As contas são as mesmas do Hora a Hora.',
      },
      {
        app: 'Gerencial: Modo TV e celular',
        o_que: 'Modo TV para deixar o painel passando na televisão, e uma versão para celular em formato de stories.',
        como: 'No computador, clique em "Modo TV": a tela fica cheia e passa sozinha por todos os assuntos, com relógio. No celular, as telas passam sozinhas: toque à direita para avançar, à esquerda para voltar, ou segure 3 segundos para pausar e navegar; "Continuar" volta a rodar.',
      },
      {
        app: 'Gerencial: Metas',
        o_que: 'Tela de Metas com histórico: cada meta vale a partir de um mês, e mudar a meta não muda como os meses anteriores foram julgados.',
        como: 'Em Ferramentas, clique em "Metas" (só diretoria). Escolha a partir de qual mês e o valor novo e clique em "Salvar meta".',
      },
    ],
  },
  {
    versao: '6.91',
    data: '09/10/2026',
    titulo: 'Gestor de Projeto: nova aba "Agenda de Implantação" (FOCCO e Promob)',
    resumo: 'A agenda da implantação do FOCCO ERP e do Promob agora mora dentro do Gestor de Projeto: reuniões, entregas e pendências com dono e prazo, num lugar só.',
    mudancas: [
      {
        app: 'Gestor de Projeto: Agenda de Implantação (nova)',
        o_que: 'Novo item no menu "Agenda de Implantação" (no celular, fica em "Mais"). Traz a faixa vermelha "Atenção agora" com os atrasos, choques de agenda e datas a confirmar; os números-chave (atrasadas, em risco, vencem em 7 dias, sem dono ou prazo, % entregue) e 5 abas: Agenda 2 semanas, Mês, Pendências e entregas, Quem está devendo e Cronogramas. Já vem com os 69 itens da agenda atual.',
        como: 'Use os botões Todos / FOCCO / PROMOB e a busca para filtrar. Clique em qualquer item para editar, ou em "+ Novo item" para criar uma reunião, entrega ou pendência. O quadradinho da linha marca como feito (e grava a data de conclusão). Os números do topo são clicáveis e levam direto para a lista filtrada. Em "Quem está devendo", o botão "Copiar cobrança" monta a mensagem pronta para mandar no WhatsApp e registra a data da cobrança em cada item. O que uma pessoa muda aparece para todo mundo.',
      },
    ],
  },
  {
    versao: '6.90',
    data: '07/10/2026',
    titulo: 'Acidentes e Afastamentos saiu de teste e já pode ser liberado pra equipe',
    resumo: 'O módulo de Acidentes e Afastamentos (em Segurança do Trabalho) perdeu o "TESTE" do nome e deixou de ser só do master. Agora o acesso é liberado pessoa a pessoa, como nos outros sistemas.',
    mudancas: [
      {
        app: 'Segurança do Trabalho: Acidentes e Afastamentos',
        o_que: 'Nome novo no Hub e dentro do sistema: "Acidentes e Afastamentos", sem o "TESTE" na frente.',
        como: 'O card continua no mesmo lugar, dentro de Segurança do Trabalho. O endereço do sistema não mudou.',
      },
      {
        app: 'Hub: Usuários',
        o_que: 'Acidentes e Afastamentos aparece na aba Usuários com 3 tipos de acesso: Administrador, SESMT e Leitor.',
        como: 'Na aba Usuários, abra a pessoa e marque o tipo de acesso. Administrador e SESMT lançam, editam e excluem acidentes e ações corretivas. Leitor só consulta o Dashboard e os Registros: para ele o menu Lançamento some e a ficha do acidente abre só para leitura.',
      },
    ],
  },
  {
    versao: '6.89',
    data: '07/10/2026',
    titulo: 'Manutenção: nova tela "Indicadores por Máquina"',
    resumo: 'Até agora só dava pra ver os indicadores (Disponibilidade, MTTR, MTBF) somados por fábrica ou por setor. Agora dá pra abrir o histórico de UMA máquina só.',
    mudancas: [
      {
        app: 'Manutenção — Indicadores por Máquina (novo)',
        o_que: 'Novo item no menu "Indicadores por Máquina": lista todas as máquinas, agrupadas por setor (igual ao Dashboard), com busca por nome ou código.',
        como: 'Clique numa máquina pra abrir o raio-x dela: Disponibilidade, MTTR, MTTR Total, MTBF e OS no Período calculados só com o histórico daquela máquina, mais o Pareto de falhas e os gráficos de evolução mensal. O período padrão é o mês atual; dá pra trocar pra "Personalizado" e escolher qualquer intervalo de datas, igual já existe no Relatório de PCM. Botão "Voltar à lista" retorna pra lista de máquinas.',
      },
    ],
  },
  {
    versao: '6.88',
    data: '07/10/2026',
    titulo: 'Manutenção: Relatório de PCM agora pode ser visto por setor',
    resumo: 'O Relatório de PCM (aba Indicadores) só mostrava os números somados de toda a fábrica. Agora dá pra olhar separado, setor por setor, com metas próprias pra cada um.',
    mudancas: [
      {
        app: 'Manutenção — Indicadores',
        o_que: 'Nova aba "Por Setor", ao lado da aba "Geral", no topo do Relatório de PCM.',
        como: 'Clique em "Por Setor" e escolha o setor no campo que aparece ao lado. Todos os gráficos, o Top 5 de equipamentos, o Pareto de falhas e a tabela comparativa recalculam só com as máquinas daquele setor. O PDF exportado também sai só com o que está na tela.',
      },
      {
        app: 'Manutenção — Indicadores',
        o_que: 'Metas (Disponibilidade, MTTR, MTBF) podem ter um valor diferente por setor.',
        como: 'Com a aba "Por Setor" selecionada, o botão "Metas" edita a meta só daquele setor. Setor que não tiver meta própria cadastrada continua usando a meta geral.',
      },
    ],
  },
  {
    versao: '6.87',
    data: '07/10/2026',
    titulo: 'Cronoanálise/PCP: cenários salvos no Simulador e caderno virtual de páginas',
    resumo: 'O Simulador de Carga só guardava um estado no navegador (sumia ao trocar de aba ou de computador). Agora dá pra salvar vários cenários nomeados. E cada apontamento salvo na Folha vira uma página permanente, consultável depois — tipo um caderno.',
    mudancas: [
      {
        app: 'Cronoanálise/PCP — Simulador de Carga',
        o_que: 'Novos botões "Salvar cenário" e "Cenários salvos".',
        como: 'Monte a simulação normalmente e clique em "Salvar cenário" pra dar um nome e guardar no banco. Em "Cenários salvos" você abre qualquer um deles de volta (substitui a tela atual) ou exclui os que não precisa mais.',
      },
      {
        app: 'Cronoanálise/PCP — Folha de Apontamentos',
        o_que: 'Nova aba "Salvos" — um caderno com todas as folhas já lançadas.',
        como: 'Toda vez que você clica em "Salvar no banco" na Folha de Apontamentos, aquele lançamento aparece na aba "Salvos", organizado por mês, com o resumo e o gráfico de volta igual na hora que foi salvo — sem precisar guardar PDF por fora.',
      },
    ],
  },
  {
    versao: '6.86',
    data: '17/09/2026',
    titulo: 'RH: acesso de líder por setor; Cronoanálise: setor Solda/Dobra corrigido',
    resumo: 'RH ganhou um jeito de dar acesso restrito aos líderes de cada setor, sem abrir o sistema inteiro. E corrigimos um cadastro invertido na Cronoanálise que jogava dado de Dobra e Solda no setor errado.',
    mudancas: [
      {
        app: 'RH — Ajustes (novo)',
        o_que: 'Novo papel "Líder": só consulta os colaboradores e ocorrências do próprio setor, sem editar nada.',
        como: 'Em Ajustes → Líderes, quem já tem acesso completo escolhe "Líder (só consulta)" pra uma pessoa e marca o(s) setor(es) que ela acompanha. Essa pessoa passa a ver só a aba Colaboradores, filtrada pro setor dela.',
      },
      {
        app: 'RH — Colaboradores',
        o_que: 'Novo filtro por setor na aba Ranking.',
        como: 'Escolha um setor no campo acima da tabela pra ver só os colaboradores daquele setor.',
      },
      {
        app: 'Cronoanálise/PCP',
        o_que: 'Corrigido um cadastro que jogava lançamentos de Dobra e Solda no setor errado.',
        como: 'Novos lançamentos sem código de item reconhecido agora caem no setor certo automaticamente (Dobra em Metalurgia, Solda em Solda).',
      },
    ],
  },
  {
    versao: '6.85',
    data: '15/09/2026',
    titulo: 'Cronoanálise/PCP: cadastro de Operadores e máquinas atualizado direto no sistema',
    resumo: 'A lista de operadores e a de máquinas da Folha de Apontamentos estavam congeladas desde a migração do sistema — quem saía da empresa continuava aparecendo, quem entrava não aparecia, e cadastrar máquina nova não refletia no apontamento. Agora tudo isso é mantido dentro do próprio sistema.',
    mudancas: [
      {
        app: 'Cronoanálise/PCP — Operadores (tela nova)',
        o_que: 'Nova tela "Operadores" pra manter a lista de quem trabalha na fábrica sempre em dia.',
        como: 'Em Operadores, clique em "Importar PDF do SMERP" e suba o relatório de funcionários ativos — o sistema mostra quem vai entrar e quem vai sair antes de aplicar. Quem sai é só marcado como inativo (nunca apagado, pra não perder histórico). Também dá pra cadastrar/editar operador manualmente.',
      },
      {
        app: 'Cronoanálise/PCP — Folha de Apontamentos',
        o_que: 'Os campos "Equipamento" e "Operador" agora vêm direto do cadastro (Máquinas e Operadores), em vez de uma lista fixa.',
        como: 'Cadastrar uma máquina nova em "Máquinas" já faz ela aparecer no apontamento na hora — antes não aparecia.',
      },
      {
        app: 'Cronoanálise/PCP — Inspeção',
        o_que: 'O setor "Inspeção", que existia cadastrado duas vezes, foi unificado; e ganhou os 6 boxes físicos como opção de máquina no apontamento.',
        como: 'Ao apontar um item da Inspeção, agora dá pra escolher "INSPEÇÃO BOX 1" até "BOX 6" no lugar de um setor genérico.',
      },
    ],
  },
  {
    versao: '6.84',
    data: '15/09/2026',
    titulo: 'Primeira rodada de pedidos do quadro de Desenvolvimento (Inovação)',
    resumo: 'Atendemos 5 pedidos abertos por vocês no quadro de Desenvolvimento: melhorias em Manutenção, Hora a Hora, Compras e Caderno.',
    mudancas: [
      {
        app: 'Manutenção — Estoque',
        o_que: 'A tela de estoque ganhou busca e sugestão automática de código pra item novo.',
        como: 'Digite qualquer parte do código, descrição, local ou máquina no campo de busca pra filtrar a lista. Ao clicar em "Novo item", o código já vem preenchido com o próximo número da sequência (ainda dá pra editar).',
      },
      {
        app: 'Hora a Hora — Apontamento',
        o_que: 'Agora dá pra apagar um lançamento de hora feito sem querer.',
        como: 'Em cada campo já preenchido aparece um "×" no canto — clique pra limpar o lançamento e o campo volta pro "—" (sem apontamento), em vez de ficar travado com o número errado.',
      },
      {
        app: 'Compras — Solicitações',
        o_que: 'A busca de solicitações agora também encontra pelo código do item.',
        como: 'Digite o código do produto na busca da tela de Solicitações e os pedidos que contêm aquele item aparecem na lista.',
      },
      {
        app: 'Caderno — Livro',
        o_que: '"Copiar" e "Ordenar", na tela do livro, que antes só mostravam "Em breve", agora funcionam.',
        como: '"Copiar" duplica o livro inteiro (capítulos e páginas) pra você editar a cópia sem mexer no original. "Ordenar" abre uma janela pra arrastar e reordenar capítulos e páginas do jeito que quiser.',
      },
      {
        app: 'Caderno — Anexos',
        o_que: 'Arquivos de Word, Excel e PowerPoint anexados numa página agora abrem pra visualizar, sem precisar baixar.',
        como: 'Clique no anexo e ele abre numa janela de visualização (só leitura); se precisar do arquivo de verdade, tem um link "Baixar original" ali dentro.',
      },
    ],
  },
  {
    versao: '6.83',
    data: '21/08/2026',
    titulo: 'Compras: filtros, ações e anexos ajustados para o celular',
    resumo: 'Alguns pontos do Compras (o app de referência do ERP) ainda ficavam apertados no celular: filtro de datas dos Indicadores, os botões de ação da Solicitação e a lista de anexos.',
    mudancas: [
      {
        app: 'Compras — Indicadores',
        o_que: 'O filtro de período "Desde o início / Mais recente" não fica mais cortado no celular.',
        como: 'Os dois campos de data e o botão "Limpar" quebram para a linha de baixo quando não cabem lado a lado.',
      },
      {
        app: 'Compras — Solicitação (detalhe)',
        o_que: 'Os botões de ação (Editar, Cancelar, Excluir) não ficam mais espremidos no celular.',
        como: 'Quando há vários botões disponíveis, eles quebram para uma segunda linha em vez de cortar.',
      },
      {
        app: 'Compras — Anexos (Solicitação, novo pedido, edição)',
        o_que: 'Nome de arquivo anexado longo não empurra mais o botão de baixar/remover pra fora da tela.',
        como: 'O nome do anexo é cortado com "..." quando necessário, mantendo o botão sempre visível e clicável.',
      },
    ],
  },
  {
    versao: '6.82',
    data: '21/08/2026',
    titulo: 'Caderno: barra de edição e tabelas de página ajustadas para o celular',
    resumo: 'A barra de botões ao editar uma página e as tabelas criadas dentro do texto ficavam apertadas ou cortadas no celular.',
    mudancas: [
      {
        app: 'Caderno — Editor de página',
        o_que: 'A barra no topo do editor (Voltar, Definir resumo, Salvar, menu) não estoura mais a tela no celular.',
        como: 'No celular, os botões da barra de edição mostram só o ícone (sem o texto), deixando tudo visível numa linha só.',
      },
      {
        app: 'Caderno — Tabelas dentro da página',
        o_que: 'Tabelas criadas dentro do texto de uma página não ficam mais cortadas no celular.',
        como: 'Se a tabela tiver mais colunas do que cabe na tela, agora dá pra arrastar o dedo pro lado pra ver o resto.',
      },
    ],
  },
  {
    versao: '6.81',
    data: '21/08/2026',
    titulo: 'PCP: kanban agora funciona no celular',
    resumo: 'O quadro Kanban de Ordens de Produção só podia ser operado arrastando os cards — algo que não funciona em celular/tablet. Agora dá pra mover pelo toque também.',
    mudancas: [
      {
        app: 'PCP — Kanban',
        o_que: 'Cada card do Kanban ganhou um campo "mover para" além do arrastar.',
        como: 'No celular, toque no campo de status dentro do card e escolha o setor de destino — a OP muda de coluna na hora, sem precisar arrastar.',
      },
    ],
  },
  {
    versao: '6.80',
    data: '21/08/2026',
    titulo: 'Manutenção, Planejamento de Carga, Produção/CODI, Gerencial, Segurança e Gestor de Projeto ajustados para o celular',
    resumo: 'Revisão completa de responsividade mobile nesses 6 módulos: barras de filtro que cortavam botões, formulários com colunas apertadas demais, mapa e gráficos grandes demais pra tela do celular, e nomes longos empurrando elementos pra fora da tela.',
    mudancas: [
      {
        app: 'Manutenção, Planejamento de Carga, Produção/CODI, Gerencial, Segurança, Gestor de Projeto',
        o_que: 'Diversos ajustes de layout pra celular em cada módulo: barras de filtro e cabeçalhos de tela agora quebram linha em vez de cortar botões; formulários com 2-3 campos lado a lado agora empilham; nomes longos (setor, cidade, produto) não empurram mais badges/valores pra fora da tela.',
        como: 'Ao usar qualquer um desses módulos pelo celular, os filtros, formulários e cabeçalhos se ajustam automaticamente ao tamanho da tela — nada fica cortado ou escondido.',
      },
      {
        app: 'Planejamento de Carga — Rota',
        o_que: 'O mapa da rota agora ocupa menos altura da tela no celular.',
        como: 'Ao abrir a tela de Rota pelo celular, o mapa fica mais baixo (280px em vez de 480px), sobrando mais espaço pra ver a lista de paradas e cubagem sem precisar rolar tanto.',
      },
    ],
  },
  {
    versao: '6.79',
    data: '21/08/2026',
    titulo: 'Todos os módulos: tabelas não quebram mais o texto no celular',
    resumo: 'Em quase todos os módulos do sistema (Compras, Hora a Hora, BIP, RH, Sobras, Manutenção, Gestor de Projeto, Frota, Segurança, Gerencial, Planejamento, Produção/CODI, PCP), quando uma tabela tinha mais colunas do que cabia na tela do celular, o texto (nomes, descrições) quebrava em várias linhas e ficava difícil de ler. Agora, nesse caso, a tabela deixa passar o dedo pro lado pra ver o resto — o texto não quebra mais.',
    mudancas: [
      {
        app: 'Todos os módulos com tabelas',
        o_que: 'Correção padronizada aplicada de uma vez em todos os módulos: tabelas largas agora rolam para os lados no celular em vez de espremer e quebrar o texto das células.',
        como: 'Ao abrir qualquer tela com tabela pelo celular, se ela não couber inteira na largura da tela, dá pra arrastar o dedo pra ver as colunas de fora — o texto de cada célula fica sempre em uma linha só.',
      },
      {
        app: 'Todos os módulos com pop-ups (janelas de cadastro/edição)',
        o_que: 'As janelas de cadastro/edição (pop-ups) não ficam mais coladas nas bordas da tela no celular.',
        como: 'Ao abrir qualquer pop-up (novo item, editar, confirmar) pelo celular, agora sobra uma margem dos dois lados — antes a janela ia de ponta a ponta da tela.',
      },
    ],
  },
  {
    versao: '6.78',
    data: '21/08/2026',
    titulo: 'Gestor de Expedição (BIP): relatório e cadastro de carga ajustados para o celular',
    resumo: 'O relatório de conferência de carregamento e a tela de colar itens de carga ficavam ilegíveis no celular; corrigido.',
    mudancas: [
      {
        app: 'BIP — Relatório de carregamento',
        o_que: 'As tabelas do relatório (Produtos do Carregamento e Móveis Bipados) não ficam mais cortadas na tela do celular.',
        como: 'Ao abrir "Ver Relatório para Impressão" no celular, agora dá pra arrastar o dedo pros lados pra ver todas as colunas da tabela, sem que ela estoure a tela.',
      },
      {
        app: 'BIP — Cadastro de carga (colar tabela)',
        o_que: 'Os campos de cada item colado (Código, Descrição, Qtd, Pedido, NF) não ficam mais espremidos em uma única linha no celular.',
        como: 'Ao usar "Colar tabela" pra montar uma carga pelo celular, os campos de cada item agora se organizam em 2 linhas em vez de 6 campos minúsculos lado a lado.',
      },
    ],
  },
  {
    versao: '6.77',
    data: '21/08/2026',
    titulo: 'Hora a Hora: telas ajustadas para o celular',
    resumo: 'Alguns pontos do Hora a Hora ficavam apertados ou cortados quando acessados pelo celular: o filtro de datas dos Indicadores, o cabeçalho do link público de visualização e o gráfico de Meta vs Realizado.',
    mudancas: [
      {
        app: 'Hora a Hora — Indicadores',
        o_que: 'O filtro de datas "De/Até" não fica mais cortado no celular.',
        como: 'Na tela de Indicadores, os campos de data quebram para a linha de baixo quando não cabem ao lado do título.',
      },
      {
        app: 'Hora a Hora — Link público',
        o_que: 'O cabeçalho do link "Somente leitura" (compartilhado com quem não tem login) não empurra mais o selo "Somente leitura" pra fora da tela quando o nome do visualizador é longo.',
        como: 'O título e o nome do visualizador agora são cortados com "..." quando necessário, mantendo o selo sempre visível.',
      },
      {
        app: 'Hora a Hora — Painel',
        o_que: 'O gráfico "Meta vs Realizado por máquina" fica mais legível no celular.',
        como: 'No celular, os nomes das máquinas ocupam menos espaço no gráfico, sobrando mais área pras barras de Meta e Realizado.',
      },
    ],
  },
  {
    versao: '6.76',
    data: '21/08/2026',
    titulo: 'RH: telas ajustadas de verdade para o celular',
    resumo: 'O RH tinha vários pontos que ficavam ruins de usar no celular: gráficos espremidos, o filtro de Ano/Mês/Período amassado no topo, e as tabelas quebrando o nome do colaborador em várias linhas em vez de deixar rolar. Todos corrigidos.',
    mudancas: [
      {
        app: 'RH — Painel e Colaboradores',
        o_que: 'Gráficos do Painel e os indicadores do cadastro de cada colaborador não ficam mais espremidos lado a lado no celular.',
        como: 'No celular, os gráficos do Painel aparecem um embaixo do outro e os indicadores do cadastro do colaborador aparecem em 2 colunas — ficando legíveis. No computador continua igual a antes.',
      },
      {
        app: 'RH — Filtro de Ano/Mês/Período',
        o_que: 'O filtro de período não fica mais amassado dentro do topo da tela.',
        como: 'No celular, o filtro agora aparece como uma barra normal logo abaixo do topo, com espaço pra cada campo — em vez de espremido ao lado do menu.',
      },
      {
        app: 'RH — Tabelas (Colaboradores, Por Setor, Lançamentos Mensais, Painel)',
        o_que: 'As tabelas não quebram mais o texto em várias linhas no celular.',
        como: 'Quando a tabela é larga demais pra tela do celular, agora dá pra arrastar o dedo pros lados pra ver as colunas, em vez do nome do colaborador ficar cortado em 3-4 linhas.',
      },
    ],
  },
  {
    versao: '6.75',
    data: '19/08/2026',
    titulo: 'RH: colaborador some da lista de férias assim que o período termina',
    resumo: 'Corrigido um problema em que, ao usar "Copiar dia anterior" no Diário, colaboradores que já tinham voltado das férias continuavam aparecendo no card "Colaboradores de Férias" mesmo depois do fim do período.',
    mudancas: [
      {
        app: 'RH — Diário',
        o_que: 'O botão "Copiar dia anterior" não traz mais colaboradores cujas férias já terminaram.',
        como: 'Ao abrir um dia novo e clicar em "📋 Copiar dia anterior", só aparecem no card de Férias os colaboradores cujo período (De/Até) ainda cobre aquele dia — quem já voltou não é mais copiado para o dia seguinte.',
      },
    ],
  },
  {
    versao: '6.74',
    data: '14/08/2026',
    titulo: 'Gerencial: indicadores manuais da Visão Geral agora somam por semana',
    resumo: 'Os 5 indicadores manuais da Visão Geral (Faturamento, NC Injetado, Taxa de perda no corte, Assistência, Aderência ao PCP) são lançados semana a semana. Agora, ao olhar um período maior (mês, trimestre), o sistema soma ou tira a média das semanas lançadas em vez de mostrar "—".',
    mudancas: [
      {
        app: 'Gerencial — Visão Geral',
        o_que: 'Novo preset de período "Semana (seg-sex)", que virou o padrão da Visão Geral e da tela Preencher indicadores. Valores manuais agora combinam (soma ou média, conforme o indicador) todas as semanas lançadas dentro do período selecionado.',
        como: 'Ao abrir a Visão Geral ou a tela de preenchimento, já vem selecionada a semana atual (segunda a sexta) — mesmo intervalo tanto pra quem lança o valor na sexta quanto pra quem olha depois. Se escolher um período maior (ex. "Mês atual"), o valor mostrado é a soma (Faturamento, Assistência) ou a média (indicadores em %) das semanas lançadas nesse mês. Editar um valor só fica disponível olhando exatamente 1 semana.',
      },
    ],
  },
  {
    versao: '6.73',
    data: '14/08/2026',
    titulo: 'Gerencial: nova aba "Visão Geral" com 12 indicadores executivos',
    resumo: 'O Painel Executivo (Gerencial) ganhou uma aba "Visão Geral" — um resumo de 12 indicadores cruzando Comercial, Expedição, PCP, Qualidade, Manutenção e Produção numa tela só, com meta e comparação com o período anterior.',
    mudancas: [
      {
        app: 'Gerencial',
        o_que: 'Nova aba "Visão Geral": Faturamento, OTIF, Caminhões, Leadtime do Pedido, Aderência ao PCP, NC Injetado, Disponibilidade de máquina, MTTR, MTBF, Máquina em operação, Assistência e Taxa de perda no corte de aço — cada um com valor, meta e variação vs período anterior, em verde quando bate a meta e vermelho quando não bate. Visível só pra diretoria.',
        como: '7 indicadores atualizam sozinhos (OTIF, Caminhões, Leadtime, Disponibilidade/MTTR/MTBF, Máquina em operação); os outros 5 (Faturamento, NC Injetado, Taxa de perda no corte, Assistência, Aderência ao PCP) são preenchidos à mão, porque ainda não existe esse dado automatizado no sistema. Quem não é diretoria mas foi autorizado a preencher algum desses 5 usa a nova página "Preencher indicadores", que mostra só o(s) indicador(es) atribuídos a essa pessoa.',
      },
    ],
  },
  {
    versao: '6.72',
    data: '13/08/2026',
    titulo: 'Manutenção: Indicadores travava ao abrir',
    resumo: 'A aba Indicadores (Relatório de PCM) demorava demais pra abrir. A causa: a busca de pausas por pedido de compra dependia de listar antes TODAS as Ordens de Serviço do período (por padrão, desde 1º de janeiro) pra montar uma consulta gigante com o número de cada uma — corrigido.',
    mudancas: [
      {
        app: 'Manutenção — Indicadores',
        o_que: 'Corrigida a consulta que buscava as pausas de pedido de compra, que dependia de uma lista enorme de IDs de OS e deixava a tela travada.',
        como: 'Não muda nada visualmente — só deve abrir rápido agora.',
      },
    ],
  },
  {
    versao: '6.71',
    data: '13/08/2026',
    titulo: 'Manutenção: correção de lentidão (índices + fotos de máquina)',
    resumo: 'O sistema de Manutenção estava lento pra tudo — abrir telas, carregar fotos das máquinas, até abrir/fechar OS. Duas causas encontradas e corrigidas: faltavam índices na tabela de Ordens de Serviço, e o Dashboard gerava um link temporário pra CADA foto de máquina toda vez que abria (e a cada minuto).',
    mudancas: [
      {
        app: 'Manutenção',
        o_que: 'Adicionados índices na tabela de Ordens de Serviço (e Preventivas/Máquinas) que faltavam desde o início — toda busca ou gravação de OS varria a tabela inteira. E as fotos de máquina do Dashboard passaram a carregar direto, sem gerar link temporário pra cada uma.',
        como: 'Não muda nada na forma de usar — só deve sentir o sistema mais rápido pra navegar entre telas, abrir/atender/fechar OS e carregar as fotos das máquinas no Dashboard.',
      },
    ],
  },
  {
    versao: '6.70',
    data: '13/08/2026',
    titulo: 'Manutenção: Metas foram pro Relatório de PCM, com cor verde/vermelho',
    resumo: 'O botão "Metas" saiu do Dashboard e passou pro Relatório de PCM (aba Indicadores), que é onde os indicadores por período realmente vivem agora. E lá, em vez das cores fixas (azul, roxo, laranja) que cada card tinha, o número fica verde quando bate a meta e vermelho quando não bate.',
    mudancas: [
      {
        app: 'Manutenção — Indicadores',
        o_que: 'Botão "Metas" (editar metas dos indicadores) movido do Dashboard pra cá. Os cards de Disponibilidade, MTTR, MTTR (Total) e MTBF agora ficam verdes quando estão dentro da meta e vermelhos quando não estão, em vez da cor fixa por card.',
        como: 'Na aba Indicadores, o botão "Metas" aparece acima dos cards (só pra admin/manutenção). MTTR Pausado e OS no Período não têm meta cadastrada, então ficam em cinza neutro. O Dashboard não tem mais botão de Metas.',
      },
    ],
  },
  {
    versao: '6.69',
    data: '13/08/2026',
    titulo: 'Manutenção: Disponibilidade e Backlog do Dashboard agora são tempo real',
    resumo: 'O Dashboard perdeu o seletor de data e o botão "Incluir manuais" — Disponibilidade e Backlog de OS deixaram de ser cálculo por período e passaram a mostrar sempre o estado agora, atualizando sozinhos a cada minuto.',
    mudancas: [
      {
        app: 'Manutenção — Dashboard',
        o_que: 'Removidos o filtro de data e o botão "Incluir manuais" do topo. Disponibilidade virou "% de máquinas não paradas agora" (não mais a média de um período) e a tela atualiza sozinha a cada 60 segundos.',
        como: 'A tela abre já mostrando o estado atual, sem precisar escolher período. Se quiser olhar um intervalo específico ou comparar com o mês anterior, use a aba Indicadores (Relatório de PCM), que continua com filtro de data.',
      },
    ],
  },
  {
    versao: '6.68',
    data: '13/08/2026',
    titulo: 'Manutenção: Dashboard mais enxuto — MTTR/MTBF e falhas foram pro Relatório de PCM',
    resumo: 'O Dashboard da Manutenção ficou só com Disponibilidade e Backlog de OS. Os cards de MTTR/MTBF e os gráficos de Top 5 Falhas e Pareto de Falhas saíram de lá porque já estão no Relatório de PCM (aba Indicadores), que é o lugar certo pra olhar indicador por período.',
    mudancas: [
      {
        app: 'Manutenção — Dashboard',
        o_que: 'Removidos do Dashboard os cards MTTR (Técnico), MTTR Pausado (Média), MTTR (Total), MTBF e os gráficos Top 5 Equipamentos com mais falhas e Pareto de Falhas.',
        como: 'O Dashboard agora mostra só Disponibilidade e Backlog de OS (que refletem o estado atual, não um período). Pra ver MTTR, MTBF, Top 5 e Pareto, use a aba Indicadores (Relatório de PCM), onde eles já estavam disponíveis com filtro de período e comparação.',
      },
    ],
  },
  {
    versao: '6.67',
    data: '13/08/2026',
    titulo: 'Manutenção: Top 5 Falhas e Pareto de Falhas no Relatório de PCM',
    resumo: 'O Relatório de PCM ganhou os dois gráficos que já existiam no Dashboard — quais equipamentos mais deram problema e quais tipos de falha são mais frequentes — agora também no relatório oficial, com PDF incluído.',
    mudancas: [
      {
        app: 'Manutenção — Indicadores',
        o_que: 'Dois novos gráficos no Relatório de PCM, logo acima da "Evolução de Disponibilidade": "Top 5 Equipamentos com mais falhas" e "Pareto de Falhas".',
        como: 'Na aba Indicadores, os gráficos aparecem no topo do relatório, já respeitando o período selecionado. O Top 5 mostra as máquinas com mais chamados que pararam a produção; o Pareto agrupa por tipo de falha (desgaste, elétrica, ajuste, mecânica, programa) com a linha de % acumulado. Entram também no PDF exportado.',
      },
    ],
  },
  {
    versao: '6.66',
    data: '13/08/2026',
    titulo: 'Manutenção: MTTR Pausado e MTTR Total no Relatório de PCM',
    resumo: 'O Relatório de PCM (aba Indicadores da Manutenção) ganhou dois indicadores que já existiam no Dashboard, ao lado do MTTR: o tempo médio parado esperando pedido de compra, e o tempo total de reparo sem descontar essa espera.',
    mudancas: [
      {
        app: 'Manutenção — Indicadores',
        o_que: 'Dois novos cards no topo do Relatório de PCM: "MTTR Pausado (Média)" e "MTTR (Total)".',
        como: 'Na aba Indicadores, os cards aparecem logo depois do MTTR. "MTTR (Total)" conta o tempo de reparo inteiro (abertura até fechamento da OS); "MTTR Pausado (Média)" mostra, só entre as OS que tiveram pedido de compra vinculado, quanto tempo em média ficou pausado esperando a peça chegar. Os dois já funcionam com o botão "Comparar" (período atual x anterior), igual os outros indicadores.',
      },
    ],
  },
  {
    versao: '6.65',
    data: '12/08/2026',
    titulo: 'RH: férias por período, com lançamento automático',
    resumo: 'No Diário do painel de RH, agora dá pra registrar as férias de um colaborador informando a data de início e fim — o sistema já lança automaticamente em todos os dias do período, sem precisar repetir dia a dia.',
    mudancas: [
      {
        app: 'RH — Diário',
        o_que: 'O card "Colaboradores de Férias" ganhou período (De/Até) com lançamento automático, e o nome/setor agora vêm do cadastro de colaboradores.',
        como: 'Clique em "+ Adicionar" no card de Férias, digite o nome (o setor preenche sozinho ao escolher da lista) e informe De/Até — a pessoa aparece automaticamente como de férias em todos os dias desse período. Pra cancelar, clique no "✕" ao lado do nome: ele confirma e remove de todos os dias restantes do período de uma vez.',
      },
    ],
  },
  {
    versao: '6.64',
    data: '11/08/2026',
    titulo: 'Segurança: setores Tratamento e Pintura unificados',
    resumo: 'No painel de Segurança (SST), os setores "Tratamento" e "Pintura" viraram um único setor "Tratamento e Pintura" — as avaliações já lançadas foram unificadas, e o lançamento não mostra mais meses anteriores a julho/2026, quando o sistema começou a ser usado.',
    mudancas: [
      {
        app: 'Segurança — SESMT',
        o_que: '"Tratamento" e "Pintura" passam a ser um único setor "Tratamento e Pintura" em todo o painel (dashboard, ranking, lançamento e registros).',
        como: 'No lançamento mensal, pódio e mural do dashboard, aparece só "Tratamento e Pintura" no lugar dos dois separados. No dropdown de mês do lançamento, meses antes de julho/2026 não aparecem mais.',
      },
    ],
  },
  {
    versao: '6.63',
    data: '07/08/2026',
    titulo: 'RH: registro de advertências por colaborador',
    resumo: 'A tela de Colaboradores ganhou uma coluna "Advertências" no Ranking, mostrando quantas cada pessoa recebeu no período — clicando dá pra ver a data e o motivo de cada uma, e registrar, editar ou excluir.',
    mudancas: [
      {
        app: 'RH — Colaboradores',
        o_que: 'Nova coluna "Advertências" na aba Ranking, com o histórico de cada registro (data + motivo).',
        como: 'Na tela de Colaboradores, aba Ranking, clique no número da coluna "Advertências" de um colaborador — abre uma lista com data e motivo de cada advertência recebida no período selecionado. Clique em "+ Nova advertência" para registrar uma nova, ou use "Editar"/"Excluir" nas já lançadas.',
      },
    ],
  },
  {
    versao: '6.62',
    data: '31/07/2026',
    titulo: 'Compras: produtos comprados e histórico de preço na tela do fornecedor',
    resumo: 'A tela de cada fornecedor ganhou uma seção "Produtos comprados", mostrando os itens vinculados a ele, com preço médio, última compra e se o preço está subindo ou caindo — clicando num produto, abre o gráfico de como o preço variou ao longo do tempo.',
    mudancas: [
      {
        app: 'Compras — Fornecedores',
        o_que: 'Nova seção "Produtos comprados" na tela de detalhe do fornecedor, com seta de tendência de preço e gráfico por produto ao clicar.',
        como: 'Abra um fornecedor e role até "Produtos comprados". Por enquanto essa lista só aparece depois que o produto for vinculado ao fornecedor — o vínculo em massa (por planilha de CNPJ) ainda vai ser feito numa próxima etapa, então a seção começa vazia.',
      },
    ],
  },
  {
    versao: '6.61',
    data: '30/07/2026',
    titulo: 'Compras: fornecedor agora mostra a classificação fiscal certa',
    resumo: 'A etiqueta que antes só dizia "Simples Nacional: Não" agora mostra qual é de fato o regime tributário do fornecedor — Simples Nacional, MEI, Lucro Real, Lucro Presumido etc.',
    mudancas: [
      {
        app: 'Compras — Fornecedores',
        o_que: 'Etiqueta de classificação fiscal corrigida na lista, na tela de detalhe e na prévia do cadastro.',
        como: 'Em vez de só responder "Simples Nacional: Sim/Não", a etiqueta agora mostra a classificação real do fornecedor (Simples Nacional, MEI, ou o regime tributário mais recente registrado na Receita Federal, como Lucro Real ou Lucro Presumido).',
      },
    ],
  },
  {
    versao: '6.60',
    data: '30/07/2026',
    titulo: 'Compras: botão "Importar" em Fornecedores (planilha em lote)',
    resumo: 'Agora dá pra cadastrar vários fornecedores de uma vez só, subindo uma planilha com uma lista de CNPJs — o sistema busca cada um na Receita Federal e cadastra automaticamente, mostrando no final o que deu certo, o que já estava cadastrado e o que não foi encontrado.',
    mudancas: [
      {
        app: 'Compras — Fornecedores',
        o_que: 'Botão "Importar" na tela de Fornecedores, para cadastro em lote via planilha (.xlsx ou .csv).',
        como: 'Clique em "Importar", escolha uma planilha com uma coluna de CNPJ (com ou sem outras colunas junto) — o sistema encontra os CNPJs automaticamente, mostra quantos achou e, ao confirmar, busca e cadastra um por um, com um resumo no final (importado / já cadastrado / não encontrado).',
      },
    ],
  },
  {
    versao: '6.59',
    data: '30/07/2026',
    titulo: 'Compras: nova aba "Fornecedores" com consulta automática de CNPJ',
    resumo: 'Nova aba no Compras pra cadastrar fornecedores de verdade: você digita o CNPJ, o sistema busca os dados oficiais na Receita Federal (razão social, endereço, situação cadastral, sócios, se é Simples Nacional etc.) e salva tudo automaticamente — sem digitar nada manualmente.',
    mudancas: [
      {
        app: 'Compras — Fornecedores (novo)',
        o_que: 'Cadastro de fornecedores com busca de CNPJ gratuita e automática.',
        como: 'Acesse "Fornecedores" no menu lateral, clique em "Novo fornecedor", digite o CNPJ e clique em "Buscar" — os dados aparecem na tela pra conferência; clique em "Salvar fornecedor" pra cadastrar. Qualquer usuário logado pode cadastrar. Os dados vêm direto da Receita Federal e não podem ser editados manualmente (evita erro de digitação); se cadastrar um CNPJ errado, é só apagar e cadastrar de novo.',
      },
      {
        app: 'Compras — Fornecedores (novo)',
        o_que: 'Tela de detalhe do fornecedor com todos os dados oficiais: endereço, sócios, CNAE, regime tributário, se é optante pelo Simples Nacional, situação cadastral (ativa/baixada/etc.).',
        como: 'Clique no nome do fornecedor na lista pra ver todos os detalhes.',
      },
    ],
  },
  {
    versao: '6.58',
    data: '27/07/2026',
    titulo: 'Compras: card SAVE agora destaca o total economizado',
    resumo: 'O número grande do card SAVE, em Indicadores, era a média por produto — agora é o total economizado no período, com a média aparecendo como informação secundária.',
    mudancas: [
      {
        app: 'Compras — Indicadores',
        o_que: 'Card SAVE passou a mostrar o total economizado em destaque, com a média por produto e a quantidade de produtos como legenda.',
        como: 'Nenhuma ação necessária — o card já aparece com o total em destaque na tela de Indicadores.',
      },
    ],
  },
  {
    versao: '6.57',
    data: '27/07/2026',
    titulo: 'Compras: card SAVE não conta mais o item Despesa Geral',
    resumo: 'O item genérico "0000000 — Despesa Geral" estava entrando no cálculo de economia do card SAVE, mas como a descrição dele varia a cada solicitação, comparar preço unitário nesse item não faz sentido — foi excluído do cálculo.',
    mudancas: [
      {
        app: 'Compras — Indicadores',
        o_que: 'Item "Despesa Geral" (código 0000000) não entra mais na conta de economia do card SAVE nem na tabela de detalhe.',
        como: 'O card e a tabela por produto agora só mostram economia de itens reais do catálogo.',
      },
    ],
  },
  {
    versao: '6.56',
    data: '27/07/2026',
    titulo: 'Compras: card SAVE — economia média por produto em Indicadores',
    resumo: 'Novo card "SAVE" na tela de Indicadores, logo abaixo dos 3 cards de tempo médio, mostrando quanto em média cada produto rendeu de economia quando o comprador conseguiu um preço menor do que na compra anterior do mesmo item.',
    mudancas: [
      {
        app: 'Compras — Indicadores',
        o_que: 'Card "SAVE — economia média por produto" com o valor médio e o total geral do período filtrado; clique abre o detalhe produto a produto (total economizado, nº de vezes que o preço caiu, média por queda).',
        como: 'Aparece automaticamente na tela de Indicadores, abaixo dos cards de tempo médio. Segue o mesmo filtro De/Até do topo da página — mude o período pra ver a economia de outro mês ou de todo o histórico.',
      },
    ],
  },
  {
    versao: '6.55',
    data: '27/07/2026',
    titulo: 'Compras: título e filtro de Indicadores sobem pro topo; padrão vira mês atual',
    resumo: 'O título "Indicadores" e o filtro De/Até agora aparecem acima dos cards de tempo médio (antes ficavam embaixo). Além disso, a tela já abre filtrada no mês atual, em vez de mostrar todo o histórico por padrão.',
    mudancas: [
      {
        app: 'Compras — Indicadores',
        o_que: 'Título e filtro De/Até reposicionados para o topo da página; filtro passa a abrir já com o mês atual selecionado.',
        como: 'Ao entrar em Indicadores, os dados já vêm filtrados pro mês corrente. Clique em "Limpar" no filtro pra ver todo o histórico, ou escolha outro período no calendário.',
      },
    ],
  },
  {
    versao: '6.54',
    data: '27/07/2026',
    titulo: 'Compras: cards de tempo médio do topo de Indicadores agora seguem o filtro',
    resumo: 'Os 3 cards no topo de Indicadores (Abertura→Aprovação, Aprovação→Compra, Compra→Chegada) sempre mostravam o mês atual de verdade, mesmo quando você mudava o período no filtro De/Até — agora eles acompanham o período selecionado, igual ao resto da tela.',
    mudancas: [
      {
        app: 'Compras — Indicadores',
        o_que: 'Os 3 cards do topo passaram a considerar o período (De/Até) selecionado, em vez de sempre o mês corrente.',
        como: 'Sem filtro, os cards mostram a média de todo o histórico; ao escolher um período no calendário De/Até, eles atualizam pra mostrar só a média daquele intervalo — igual aos gráficos e às outras tabelas da tela.',
      },
    ],
  },
  {
    versao: '6.53',
    data: '27/07/2026',
    titulo: 'Compras: filtro De/Até de Indicadores agora usa calendário',
    resumo: 'O filtro de período da tela de Indicadores, que antes era escolher o mês numa lista, agora abre um calendário pra escolher a data direto — mais rápido e visual.',
    mudancas: [
      {
        app: 'Compras — Indicadores',
        o_que: 'Os campos "De" e "até" do filtro de período viraram um calendário de data.',
        como: 'Clique no campo "De" ou "até" no topo de Indicadores — abre um calendário pra escolher o dia; datas fora do período com dados registrados ficam desabilitadas. Os gráficos continuam mostrando por mês, só a forma de escolher o período mudou.',
      },
    ],
  },
  {
    versao: '6.52',
    data: '27/07/2026',
    titulo: 'Compras: rótulos dos gráficos de Indicadores corrigidos',
    resumo: 'O rótulo do ponto mais alto do gráfico "Saúde de prazo (%)" estava sendo cortado no topo, e o gráfico "Tempos médios (dias)" tinha ficado sem os rótulos de valor. Os dois foram corrigidos.',
    mudancas: [
      {
        app: 'Compras — Indicadores',
        o_que: 'Rótulo de valor adicionado também no gráfico "Tempos médios (dias)"; corte no topo do gráfico "Saúde de prazo (%)" resolvido.',
        como: 'Os dois gráficos agora mostram o valor de cada ponto de forma legível, sem cortar, inclusive quando o filtro cai num único mês.',
      },
    ],
  },
  {
    versao: '6.51',
    data: '27/07/2026',
    titulo: 'Compras: percentual visível nos pontos do gráfico Saúde de prazo',
    resumo: 'Ao filtrar Indicadores pra um único mês, o gráfico "Saúde de prazo (%)" virava só 4 pontos soltos, sem dar pra ler o valor. Agora cada ponto mostra o percentual ao lado, tanto filtrando 1 mês quanto vários.',
    mudancas: [
      {
        app: 'Compras — Indicadores',
        o_que: 'Rótulo com o percentual adicionado em cada ponto do gráfico "Saúde de prazo (%)".',
        como: 'Não precisa fazer nada diferente — ao passar o mouse ou já olhando o gráfico, o valor de cada indicador aparece escrito ao lado do ponto correspondente.',
      },
    ],
  },
  {
    versao: '6.50',
    data: '27/07/2026',
    titulo: 'Compras: descrição liberada para o item "Despesa Geral"',
    resumo: 'Ao escolher um item do catálogo, a descrição normalmente só pode ser editada pelo comprador. Agora, especificamente para o item "0000000 — Despesa Geral", qualquer solicitante pode escrever a descrição, já que esse código é genérico e o texto muda a cada solicitação.',
    mudancas: [
      {
        app: 'Compras — Nova solicitação / Editar solicitação',
        o_que: 'Campo Descrição liberado para edição por qualquer usuário quando o item escolhido é "0000000 — Despesa Geral".',
        como: 'Ao selecionar esse código no Item, o campo Descrição fica digitável normalmente (antes só o comprador conseguia editar). Para os demais itens do catálogo, continua bloqueado como antes.',
      },
    ],
  },
  {
    versao: '6.49',
    data: '27/07/2026',
    titulo: 'Compras: gráficos de setor/status/centro de custo agora seguem o filtro De/Até',
    resumo: 'Os gráficos "Solicitações por setor", "Distribuição por status" e "Valor de compras por centro de custo" da tela de Indicadores não respeitavam o período selecionado no topo da página — agora acompanham o mesmo filtro De/Até dos outros gráficos.',
    mudancas: [
      {
        app: 'Compras — Indicadores',
        o_que: 'Os 3 gráficos passaram a considerar apenas o período (De/Até) selecionado no topo da tela.',
        como: 'Escolha o mês (ou intervalo) desejado nos campos "De" e "até" no topo de Indicadores — os gráficos de setor, status e centro de custo atualizam junto com os demais, inclusive pra ver só o mês atual.',
      },
    ],
  },
  {
    versao: '6.48',
    data: '27/07/2026',
    titulo: 'Compras: aba "Dashboard" removida, Indicadores agora é a tela inicial',
    resumo: 'A aba Dashboard foi removida do menu de Compras — todos os gráficos e alertas que estavam lá já tinham sido migrados pra Indicadores, que agora é a tela que abre ao entrar no sistema.',
    mudancas: [
      {
        app: 'Compras',
        o_que: 'Aba "Dashboard" removida do menu lateral; a página foi apagada.',
        como: 'Ao entrar no sistema (ou fazer login), você cai direto em "Indicadores", que já reúne tudo que estava no Dashboard antigo. Links salvos ou favoritados pro Dashboard antigo deixam de funcionar.',
      },
    ],
  },
  {
    versao: '6.47',
    data: '27/07/2026',
    titulo: 'Compras: gráficos de setor/status/centro de custo agora ficam em Indicadores',
    resumo: 'Os gráficos "Solicitações por setor", "Distribuição por status" e "Valor de compras por centro de custo" saíram do Dashboard e passaram a viver na tela de Indicadores, logo abaixo dos Tempos médios — o Dashboard fica focado só nos alertas de prazo/SLA.',
    mudancas: [
      {
        app: 'Compras — Indicadores',
        o_que: 'Os 3 gráficos de setor, status e centro de custo (com filtro de mês e detalhe por clique) foram movidos do Dashboard para cá.',
        como: 'Acesse "Indicadores" no menu lateral e role até abaixo do gráfico de Tempos médios — os gráficos de setor e status aparecem lado a lado, e o de centro de custo logo abaixo (clique numa barra pra ver as compras daquele centro de custo). Eles não aparecem mais no Dashboard.',
      },
    ],
  },
  {
    versao: '6.46',
    data: '24/07/2026',
    titulo: 'Compras: nova tela "Indicadores" com tendência mensal de prazo e SLA',
    resumo: 'Nova tela dedicada a acompanhar prazo e SLA de compras ao longo do tempo, separada do Dashboard de custo. Mostra a evolução mês a mês de quatro indicadores de saúde de prazo, os tempos médios do processo, e uma tabela com o detalhe de cada solicitação.',
    mudancas: [
      {
        app: 'Compras — Indicadores (novo)',
        o_que: 'Gráfico de tendência mensal com 4 indicadores: SC aberta tardia, Fora do prazo acordado, Entregue no prazo da necessidade, e Fornecedor cumpriu o prometido.',
        como: 'Acesse pelo menu lateral "Indicadores". Cada linha do gráfico mostra o percentual mês a mês — inclusive para as solicitações antigas, já que o histórico foi classificado. "Fornecedor cumpriu o prometido" é novo: mede se a entrega chegou na data que o próprio fornecedor prometeu, separado de saber se essa promessa estava dentro do prazo aceito pela empresa.',
      },
      {
        app: 'Compras — Indicadores (novo)',
        o_que: 'Gráfico de tempos médios (Abertura→Aprovação, Aprovação→Compra, Compra→Chegada) em tendência mensal.',
        como: 'Mesmos tempos que já apareciam no Dashboard, agora mostrados mês a mês pra dar pra ver se o processo está melhorando ou piorando ao longo do tempo.',
      },
      {
        app: 'Compras — Indicadores (novo)',
        o_que: 'Tabela paginada com todas as solicitações, uma linha por SC, mostrando as 4 datas (necessidade, abertura, aprovação, compra, prevista, real) e os 4 indicadores.',
        como: 'Role até o final da página de Indicadores; use os botões de página pra navegar. Clique no número da SC pra abrir o detalhe dela.',
      },
    ],
  },
  {
    versao: '6.45',
    data: '24/07/2026',
    titulo: 'Compras: SLA automático de entrega e alerta de "fora do prazo acordado"',
    resumo: 'Assim que a solicitação é aprovada, o sistema já calcula o prazo máximo de entrega (15 dias pra matéria-prima, 5 pra insumos, 1 dia se for urgente). Quando o comprador registra a previsão do fornecedor além desse prazo, precisa justificar — e a solicitação fica marcada com um alerta "Fora do prazo acordado".',
    mudancas: [
      {
        app: 'Compras — Detalhe da solicitação',
        o_que: 'Prazo limite (SLA) calculado automaticamente e mostrado ao comprador ao lado do campo de previsão de entrega.',
        como: 'Ao abrir uma SC aprovada, o comprador vê "Prazo limite (SLA): dd/mm/aaaa" — a data da aprovação mais o prazo padrão do tipo de compra (ou 1 dia se for urgente).',
      },
      {
        app: 'Compras — Detalhe da solicitação',
        o_que: 'Justificativa obrigatória quando a previsão do fornecedor passa do prazo-limite.',
        como: 'Se o comprador escolher uma data de entrega além do prazo, aparece um campo de justificativa obrigatório antes de salvar. Depois de salvar, a SC ganha uma tag âmbar "Fora do prazo acordado" com o motivo visível pra quem acompanhar.',
      },
    ],
  },
  {
    versao: '6.44',
    data: '24/07/2026',
    titulo: 'Compras: tipo de compra, urgência com justificativa e rejeição de item na aprovação',
    resumo: 'Toda solicitação de compra agora exige classificar o tipo (matéria-prima ou insumos/outros), dá pra marcar como urgente com justificativa obrigatória, o aprovador pode rejeitar itens específicos de uma solicitação com vários itens (aprovando o resto) e reverter uma aprovação já feita se precisar.',
    mudancas: [
      {
        app: 'Compras — Nova solicitação / Editar',
        o_que: 'Campo obrigatório "Tipo de compra" (Matéria-prima ou Insumos / Outros).',
        como: 'Ao abrir ou editar uma solicitação, escolha o tipo no formulário. Se a data de necessidade escolhida for menor que o prazo padrão de entrega desse tipo, aparece um aviso — mas não impede o envio.',
      },
      {
        app: 'Compras — Nova solicitação / Editar',
        o_que: 'Marcação de "Urgente" com justificativa obrigatória.',
        como: 'Ative o botão "Urgente" e escreva o motivo — o campo de justificativa só aparece quando ligado e é obrigatório pra salvar. Solicitações urgentes ganham uma tag vermelha "Urgente" no detalhe e na fila de aprovação.',
      },
      {
        app: 'Compras — Detalhe da solicitação',
        o_que: 'O aprovador pode rejeitar itens específicos de uma solicitação com vários itens, aprovando o restante.',
        como: 'Na tela de aprovação, marque a caixinha de "rejeitar" do item e escreva o motivo antes de clicar em Aprovar. O item rejeitado fica marcado na lista e não entra mais nas etapas de compra e chegada — a solicitação segue seu fluxo normal com os itens restantes.',
      },
      {
        app: 'Compras — Detalhe da solicitação',
        o_que: 'Botão para reverter uma aprovação já feita.',
        como: 'Enquanto nada foi comprado ainda, aparece o botão "Reverter aprovação" — pede um motivo, volta a solicitação para "pendente" e limpa as rejeições de item, pra o aprovador decidir tudo de novo (ex.: descobriu depois que a urgência não se justificava).',
      },
    ],
  },
  {
    versao: '6.43',
    data: '23/07/2026',
    titulo: 'Compras: percentuais no Dashboard e novo indicador de prazo de compra (36h)',
    resumo: 'Os cards de prazo do Dashboard de Compras agora mostram o percentual ao lado do número, o card "Atrasadas" separa o que ainda nem foi comprado do que já foi comprado mas a entrega está atrasada, e entrou um novo indicador que cobra um prazo máximo de 36 horas entre a aprovação da solicitação e o registro da compra.',
    mudancas: [
      {
        app: 'Compras — Dashboard',
        o_que: 'Os 4 cards da linha de prazo (Atrasadas, Compradas em trânsito, Não compradas no prazo, Compradas e entregues no prazo) agora mostram o percentual ao lado do número.',
        como: 'O percentual é sobre o total de solicitações em aberto, exceto no card "Compradas e entregues no prazo", que mostra a taxa de pontualidade das entregas (percentual sobre o total já entregue, no prazo ou atrasado).',
      },
      {
        app: 'Compras — Dashboard',
        o_que: 'O card Atrasadas agora separa quantas ainda nem foram compradas de quantas já foram compradas mas a entrega está atrasada.',
        como: 'Dentro do card Atrasadas aparecem duas linhas: "Ainda não comprada" e "Comprada — entrega atrasada", cada uma com sua contagem e percentual — assim dá pra saber se o atraso é porque falta comprar ou porque o fornecedor está atrasando a entrega.',
      },
      {
        app: 'Compras — Dashboard',
        o_que: 'Novo indicador de prazo para a etapa de compra: máximo de 36 horas entre a aprovação da solicitação e o registro da compra.',
        como: 'Uma nova linha de cards mostra "Compradas dentro do prazo (36h da aprovação)" e "Não compradas no prazo (36h da aprovação)". Esse prazo não é a data de necessidade do item — é contado a partir do momento em que a solicitação foi aprovada. Clique no card pra ver a lista das solicitações.',
      },
    ],
  },
  {
    versao: '6.42',
    data: '23/07/2026',
    titulo: 'Manutenção: excluir e cancelar Ordem de Serviço, restrito a admin',
    resumo: 'Quem tem papel de admin no sistema de Manutenção agora pode excluir uma OS de vez ou cancelar uma OS aberta por engano — a cancelada some da lista de abertas, fica guardada numa aba própria pra histórico, e não conta em nenhum indicador (MTTR, MTBF, disponibilidade).',
    mudancas: [
      {
        app: 'Pro-Care — Manutenção → Ordens de Serviço',
        o_que: 'Botão de excluir OS definitivamente, visível só para quem é admin.',
        como: 'Na lista de OS (abertas, fechadas ou canceladas), o admin clica no ícone de lixeira na linha da OS e confirma. Apaga o registro do banco, não tem como desfazer.',
      },
      {
        app: 'Pro-Care — Manutenção → Ordens de Serviço',
        o_que: 'Botão de cancelar OS (ícone de proibido), visível só para quem é admin — pra chamados abertos por engano.',
        como: 'Na lista de OS em aberto, o admin clica no ícone de cancelar, escreve o motivo e confirma. A OS sai da lista de abertas e passa para uma nova aba "OS canceladas", mantida pra consulta/histórico — mas o tempo que ela ficou aberta não entra em nenhuma conta de indicador (Dashboard e Indicadores) nem no contador de chamados pendentes do sino.',
      },
    ],
  },
  {
    versao: '6.41',
    data: '23/07/2026',
    titulo: 'Compras: vários pedidos de compra por solicitação, vínculo com itens, nota fiscal anexada e recebimento por item',
    resumo: 'Uma solicitação agora pode ter vários pedidos de compra (cada um com sua nota fiscal), cada pedido pode ser vinculado aos itens que ele cobre pra dar baixa automática na chegada, o recebimento do material passa a ser lançado item por item — inclusive parcial — e o comprador pode registrar a previsão de entrega do fornecedor.',
    mudancas: [
      {
        app: 'Compras → Solicitações → detalhe',
        o_que: 'Pedidos de compra agora são uma lista (pode ter mais de um por solicitação), cada um com a opção de vincular os itens que cobre e de anexar a nota fiscal.',
        como: 'Abra uma solicitação aprovada. Em "Pedidos de compra", o comprador/admin clica em "Adicionar pedido de compra": informa o número e, se quiser, marca quais itens (e quanto de cada) esse pedido cobre — um mesmo item pode ser dividido entre pedidos diferentes. Pedidos já cadastrados antes também podem ser abertos pra vincular os itens depois, clicando em "Vincular itens" (ou no contador de itens, pra editar). Depois de criado, aparece o botão "Anexar NF" para subir o arquivo da nota; uma vez anexada, qualquer um pode clicar em "Ver NF" para baixar.',
      },
      {
        app: 'Compras → Solicitações → detalhe',
        o_que: 'Recebimento do material passa a ser lançado por item, podendo ser parcial (uma parte agora, o resto depois) — ou de uma vez só por pedido de compra, se ele tiver itens vinculados.',
        como: 'Na tabela de itens já comprados, a coluna "Chegada" mostra quanto já chegou de cada um. Informe a quantidade recebida de cada item e clique em "Registrar chegada" (ou "Registrar chegada parcial" se ainda faltar algo) — a solicitação só passa para "Finalizado" quando todos os itens chegarem 100%. Se um pedido de compra tem itens vinculados, aparece também a opção "Registrar chegada" dele na seção de Ações: um clique só dá baixa em todos os itens daquele pedido, na quantidade exata vinculada, sem precisar digitar de novo.',
      },
      {
        app: 'Compras → Solicitações → detalhe',
        o_que: 'Novo campo "Previsão de entrega do fornecedor", preenchido pelo comprador.',
        como: 'No card de Detalhes da solicitação, o comprador/admin escolhe uma data e clica em "Salvar" — os demais usuários só visualizam a data.',
      },
      {
        app: 'Compras → Solicitações',
        o_que: 'Item já com compra registrada não pode mais ser removido ou ter a descrição alterada por quem não é comprador.',
        como: 'Ao editar uma solicitação, itens que já tiveram alguma quantidade comprada ficam com a lixeira desabilitada (com aviso) para quem não é comprador/admin — evita apagar um item que já foi pago.',
      },
    ],
  },
  {
    versao: '6.40',
    data: '22/07/2026',
    titulo: 'Desenvolvimento: Quadro aberto pra todos + datas de início/previsão editáveis',
    resumo: 'Agora todo mundo pode ver o Quadro completo se movendo (só o gestor arrasta os cards), e o gestor pode marcar início e previsão de entrega a qualquer momento, não só ao mover o card.',
    mudancas: [
      {
        app: 'Inovação → Desenvolvimento → Quadro',
        o_que: 'Quadro completo (todas as colunas e cards) agora é visível pra qualquer usuário — antes só o gestor via.',
        como: 'Abra "Desenvolvimento" → "Quadro". Se você não for gestor, vê os cards se movendo entre as colunas mas não consegue arrastar nem abrir o formulário de mover — é só acompanhamento. O gestor continua sendo o único que arrasta os cards de coluna.',
      },
      {
        app: 'Inovação → Desenvolvimento → detalhe do card',
        o_que: 'Data de início e previsão de entrega agora podem ser definidas/editadas pelo gestor a qualquer momento, direto no card — não precisam mais ser setadas só no momento de arrastar o card pra "Em Desenvolvimento".',
        como: 'Clique em qualquer card do Quadro. Se você é gestor, aparecem os campos "Data de início" e "Previsão de entrega" com um botão "Salvar datas" — edite quando quiser, mesmo com o card já em outra coluna. Quem não é gestor (inclusive quem abriu o pedido) vê essas datas no card e em "Minhas solicitações", mas não edita.',
      },
      {
        app: 'Inovação → Desenvolvimento → detalhe do card',
        o_que: 'Correção: o texto do card (O que quer / Como quer / Finalidade) ficava cortado quando era mais longo que a altura do modal, sem barra de rolagem.',
        como: 'O corpo do card de detalhe agora rola internamente quando o conteúdo é grande — nenhuma ação necessária, é só abrir o card normalmente.',
      },
      {
        app: 'Inovação → Desenvolvimento → detalhe do card',
        o_que: 'Gestor agora pode excluir um chamado direto do card.',
        como: 'Abra o card no Quadro e clique em "Excluir chamado" no fim do detalhe (só aparece pra gestor). Pede confirmação antes de apagar — a ação não pode ser desfeita.',
      },
    ],
  },
  {
    versao: '6.39',
    data: '15/07/2026',
    titulo: 'Novo setor Inovação → Desenvolvimento: peça uma melhoria pro dev',
    resumo: 'Todo mundo agora pode abrir um pedido de desenvolvimento direto pelo ERP, com print de tela, e acompanhar o andamento até ser entregue.',
    mudancas: [
      {
        app: 'Inovação → Desenvolvimento (novo)',
        o_que: 'Kanban de solicitações de desenvolvimento (Solicitação → Em Análise/Priorizado → Em Desenvolvimento → Finalizado ou Recusado) + Dashboard de solicitações resolvidas, numa tela própria.',
        como: 'Clique no card do setor "Inovação → Desenvolvimento" no ERP (ou no atalho "Desenvolvimento" na barra lateral). Preencha título, o que você quer, como gostaria que funcionasse e a finalidade do pedido — os quatro são obrigatórios. Se quiser, cole um print da tela com Ctrl+V ou arraste a imagem pro quadro de anexo (opcional). Depois de enviar, acompanhe o status em "Minhas solicitações" — você recebe um aviso (badge na barra + notificação do navegador) a cada mudança: entrou em análise, começou o desenvolvimento (com a previsão de entrega), foi finalizado ou recusado (com o motivo).',
      },
    ],
  },
  {
    versao: '6.37',
    data: '14/07/2026',
    titulo: 'BOM: tempo total corrigido + ocultar/mostrar matéria-prima',
    resumo: 'O tempo estimado agora soma corretamente todos os sub-componentes da estrutura. Um novo botão permite ocultar ou mostrar os itens de matéria-prima para deixar a lista mais limpa.',
    mudancas: [
      {
        app: 'Painel de Produção → Itens / BOM → detalhe do produto',
        o_que: 'Correção do tempo total estimado + toggle de matéria-prima.',
        como: 'No cabeçalho da estrutura, o "Tempo estimado" agora soma os tempos de todos os níveis (antes só somava o nível 1, mostrando zero quando os tempos estavam em sub-componentes). Ao lado dos níveis, há um botão "+ Matéria-prima (N)" que mostra quantos itens de matéria-prima estão ocultos — clique para exibi-los. Clique em "Ocultar matéria-prima" para voltar à visão limpa.',
      },
    ],
  },
  {
    versao: '6.36',
    data: '13/07/2026',
    titulo: 'Painel de Produção: tempo por máquina em cada componente do BOM',
    resumo: 'Ao abrir a estrutura de um produto, cada componente agora mostra em quais máquinas é fabricado e quanto tempo leva. O cabeçalho exibe o tempo total estimado para fabricar o conjunto inteiro.',
    mudancas: [
      {
        app: 'Painel de Produção → Itens / BOM → detalhe do produto',
        o_que: 'Colunas "Máquinas" e "Tempo/un" adicionadas a cada linha da BOM, mais card "Tempo estimado" no topo.',
        como: 'Clique em qualquer produto na aba Itens / BOM. Cada componente na estrutura mostra agora: a(s) máquina(s) onde é processado (ex: LASER VITERBO → BLM) e o tempo médio por peça em minutos, com base nas cronometragens do PCP. No cabeçalho da estrutura aparece o "Tempo estimado" total do produto, calculado somando o tempo de cada componente direto multiplicado pela quantidade.',
      },
    ],
  },
  {
    versao: '6.35',
    data: '13/07/2026',
    titulo: 'Painel de Produção: nova aba Itens / BOM com estrutura de produto',
    resumo: 'O painel ganhou uma nova aba "Itens / BOM" que lista todos os produtos acabados e mostra a estrutura completa de cada um — código, nome e quantidade de cada componente por nível.',
    mudancas: [
      {
        app: 'Painel de Produção → Itens / BOM',
        o_que: 'Nova aba com catálogo de produtos acabados e estrutura de produto (BOM).',
        como: 'Clique em "Itens / BOM" na barra lateral. A lista mostra todos os produtos acabados cadastrados. Use a busca para filtrar por nome. Clique em um produto para ver a estrutura completa: cada componente aparece com seu código, descrição e quantidade, recuado conforme o nível na árvore (nível 1 = filho direto, nível 2 = neto, etc.).',
      },
    ],
  },
  {
    versao: '6.34',
    data: '09/07/2026',
    titulo: 'Painel de Produção: novo visual do dashboard e detalhe por máquina',
    resumo: 'O dashboard ganhou um visual novo — medidor circular de produção, barra de status em tempo real, mini-grid do chão de fábrica clicável e alertas de paradas não programadas em destaque.',
    mudancas: [
      {
        app: 'Painel de Produção → Visão Geral',
        o_que: 'Dashboard redesenhado com medidor, barra de status e grid de máquinas.',
        como: 'O painel agora mostra um círculo com quantas máquinas estão produzindo (ex: "8 de 12"), uma barra colorida verde/laranja, mini-chips de cada máquina clicáveis e um bloco de alertas separado para paradas não programadas.',
      },
    ],
  },
  {
    versao: '6.33',
    data: '09/07/2026',
    titulo: 'Painel de Produção: detalhe por máquina com gráfico de produção por hora',
    resumo: 'Cada card de máquina agora é clicável e abre uma tela de detalhe com funcionário, item, performance e gráfico de barras de produção por hora.',
    mudancas: [
      {
        app: 'Painel de Produção → Máquinas',
        o_que: 'Cards de máquina agora abrem a tela de detalhe ao clicar.',
        como: 'Clique em qualquer card de máquina para ver: nome do funcionário, item em produção, performance do turno (%), disponibilidade (%), total de peças e gráfico de barras por hora com linha de meta.',
      },
    ],
  },
  {
    versao: '6.32',
    data: '09/07/2026',
    titulo: 'Painel de Produção: app no ar e integrado ao Hub',
    resumo: 'O Painel de Produção está disponível no Hub, na aba Fábrica / Produção. Mostra em tempo real as OFs abertas, o status de cada máquina e os alertas de parada direto do CODI — sem precisar abrir o CODI.',
    mudancas: [
      {
        app: 'Hub → Fábrica / Produção',
        o_que: 'Novo tile "Painel de Produção" acessível pelo Hub, com SSO (entra direto sem pedir login de novo).',
        como: 'No Hub, clique em Fábrica / Produção → Painel de Produção. O acesso é liberado pelo master conforme o papel (Gestor ou Leitor).',
      },
    ],
  },
  {
    versao: '6.31',
    data: '09/07/2026',
    titulo: 'Painel de Produção: status ao vivo das máquinas via WebSocket CODI',
    resumo: 'O Painel de Produção agora mostra o estado de cada máquina em tempo real — PRODUZINDO, parada e o motivo — com as mesmas cores do CODI (verde, vermelho, amarelo, preto). Os dados chegam via WebSocket do servidor CODI, sem precisar ficar atualizando a página.',
    mudancas: [
      {
        app: 'Painel de Produção',
        o_que: 'Cards de máquinas com status ao vivo: cor identica ao CODI (verde=produzindo, vermelho=parada não programada, amarelo=parada programada, preto=desconectado). Barra de produção mostra minutos produzindo vs. parada no turno.',
        como: 'Abra o Painel de Produção e vá na aba Máquinas. Cada card muda de cor e status em até 30 segundos quando o estado muda no chão de fábrica.',
      },
      {
        app: 'Painel de Produção — Dashboard',
        o_que: 'Dashboard mostra contador "Produzindo agora" ao vivo e lista de alertas (paradas não programadas em destaque laranja).',
        como: 'O ícone "Ao vivo" no canto superior direito confirma que o WebSocket está conectado.',
      },
    ],
  },
  {
    versao: '6.30',
    data: '09/07/2026',
    titulo: 'Novo sistema: Painel de Produção — OFs e carga de máquinas direto do CODI',
    resumo: 'O ERP ganhou um novo módulo em Fábrica/Produção que mostra, em tempo real, as Ordens de Fabricação abertas, quantas estão atrasadas, o percentual produzido e a carga de cada máquina (dias de fila). Os dados vêm do CODI (sistema legado da fábrica) via um coletor que roda internamente e atualiza a cada 5 minutos.',
    mudancas: [
      {
        app: 'Painel de Produção (novo)',
        o_que: 'Dashboard com KPIs ao vivo: total de OFs abertas, quantidade atrasadas, horas em fila e % médio produzido. Gráfico de barras com as 10 máquinas de maior carga (dias de fila). Lista das OFs mais atrasadas com barra de progresso.',
        como: 'Acesse pelo Hub em Fábrica/Produção → "Painel de Produção". O tile aparece só para quem tiver perfil no sistema (papel Gestor ou Leitor). Ao entrar, o SSO é automático — não pede login de novo.'
      },
      {
        app: 'Painel de Produção — Ordens de Fabricação',
        o_que: 'Tela /ofs com lista completa das OFs abertas: busca por produto, filtro "só atrasadas", atraso em dias, barra de progresso (produzido/pedido) e status.',
        como: 'Na barra lateral, clique em "Ordens de Fab.". Use o campo de busca para filtrar por produto ou número de OF. O switch "Só atrasadas" filtra as que já passaram da previsão.'
      },
      {
        app: 'Painel de Produção — Máquinas',
        o_que: 'Tela /maquinas com lista de máquinas ordenada por dias de fila; ao clicar, painel lateral mostra a fila de operações daquela máquina com progresso por operação.',
        como: 'Na barra lateral, clique em "Máquinas". Clique em qualquer máquina para expandir a fila de OFs/operações. A cor do badge indica urgência: azul (ok), laranja (>5 dias), vermelho (>10 dias).'
      }
    ]
  },
  {
    versao: '6.29',
    data: '09/07/2026',
    titulo: 'PCP: lista de equipamentos e operadores atualizada com todos os dados oficiais',
    resumo: 'A Folha de Apontamentos do PCP agora tem a lista completa de máquinas e funcionários da empresa. Antes havia apenas 20 equipamentos e 23 operadores; agora são 248 equipamentos (incluindo todas as ferramentas do patrimônio) e 137 funcionários ativos, exatamente conforme os relatórios do sistema Lógica.',
    mudancas: [
      {
        app: 'PCP — Folha de Apontamentos',
        o_que: 'Campo "Equipamento" substituído: de 20 máquinas para 248 (máquinas fixas 100–165 + ferramentas P0001–PO291). Campo "Operador" substituído: de 23 para 137 funcionários ativos. Dados extraídos dos relatórios oficiais 57605 e 57607.',
        como: 'Abra o PCP e acesse "Folha de Apontamentos". Nos campos Equipamento e Operador, comece a digitar o nome ou código — a lista filtrada aparece automaticamente. Os equipamentos estão agrupados por setor (Metalurgia, Solda, Marcenaria etc.) e os operadores por função.'
      }
    ]
  },
  {
    versao: '6.28',
    data: '08/07/2026',
    titulo: 'Site institucional: modelo visual definitivo escolhido, vídeos da fábrica sem corte',
    resumo: 'O site institucional público (solucaomoveis-erp.h5xdag.easypanel.host/institucional/modelo-c/) ganhou os vídeos da produção exibidos na íntegra — antes o vídeo era cortado para caber num quadro fixo. O seletor de modelos (A/B/C/D) foi removido e os modelos experimentais B e D foram apagados; o Modelo C ("História & Propósito") é o design oficial.',
    mudancas: [
      {
        app: 'Site institucional — Landing Solução Móveis',
        o_que: 'Vídeos da seção de produção (Corte a laser, Solda robotizada, Solda manual, Pintura) agora mostram o vídeo completo sem cortar as bordas. Removido o seletor flutuante de modelos (A/B/C/D). Modelos B e D descartados.',
        como: 'Acesse o site em /institucional/modelo-c/. Role até a seção de processos de produção — os 4 vídeos aparecem no tamanho natural, sem crop.'
      }
    ]
  },
  {
    versao: '6.27',
    data: '08/07/2026',
    titulo: 'Relatório de PCM com filtro mensal, comparação entre meses e exportação PDF',
    resumo: 'O Relatório de PCM (Manutenção) ficou muito mais prático: agora é possível consultar qualquer um dos últimos 12 meses, comparar dois meses lado a lado em todos os gráficos e baixar o relatório em PDF direto da tela.',
    mudancas: [
      {
        app: 'Manutenção — Relatório de PCM (Indicadores)',
        o_que: 'Seletor de mês (últimos 12), modo comparação e botão de exportação PDF. Os 4 KPIs (Disponibilidade, MTTR, OS, MTBF), os 4 gráficos e a tabela comparativa passam a refletir o mês escolhido. Os gráficos anuais destacam o mês selecionado com cor cheia. O cabeçalho do relatório agora mostra empresa, CNPJ, responsável e data de geração. Quando o período não tem dados, aparece aviso amigável em vez de tela em branco.',
        como: 'Abra o sistema de Manutenção e acesse "Indicadores" na barra lateral. Use o seletor de mês (canto superior direito) para navegar entre os últimos 12 meses — todos os números e gráficos atualizam na hora. Para ver dois meses lado a lado, clique em "Comparar": os gráficos viram 2 barras (mês anterior × selecionado) e os KPIs mostram a variação (↑↓). Para baixar o PDF, clique em "Exportar PDF" — o arquivo gerado reflete exatamente o que está na tela, incluindo o mês e o modo comparação se estiverem ativos.'
      }
    ]
  },
  {
    versao: '6.26',
    data: '08/07/2026',
    titulo: 'Novo sistema: Cronoanálise / PCP (estudos de tempo e sequenciamento)',
    resumo: 'O setor Fábrica / Produção ganhou o sistema de Cronoanálise / PCP, trazido com todo o histórico que já existia: mais de 137 mil medições de cronoanálise, 39 máquinas, 61 itens com roteiros e as ordens de produção. Nele o PCP registra estudos de tempo (quantos segundos leva cada peça em cada máquina), monta roteiros de produção, acompanha as OPs num kanban por etapa (metalurgia → solda → pintura → montagem), define prioridades por máquina e analisa OEE/eficiência (CODI).',
    mudancas: [
      {
        app: 'Cronoanálise / PCP (novo)',
        o_que: 'Sistema completo de PCP com: dashboard de carga por máquina; cadastro de setores, máquinas (recursos) e itens; cronoanálise com histórico de medições e importador de planilha; roteiros de tempo (ciclo/setup por máquina); lotes e ordens de produção com kanban por etapa; sequenciamento e prioridades por máquina; registro de paradas e produção diária; análises CODI (OEE); estudos/anexos; e um simulador de solda. Tudo que já estava no sistema antigo veio junto (medições, máquinas, itens, roteiros e OPs). O visual já chegou no padrão do ERP (mesma barra lateral e cores dos outros sistemas, com tema claro/escuro). Obs.: o botão "Backup no Google Drive" que existia no sistema antigo foi retirado — ele dependia de um serviço exclusivo da plataforma anterior; os dados agora ficam no banco do próprio ERP, coberto pelo backup do servidor.',
        como: 'Abra o SMERP e, no card "Fábrica / Produção", clique em "Cronoanálise / PCP". O acesso é liberado pela aba "Usuários" (papéis: Administrador e Analista PCP editam tudo; Supervisor e Operador consultam e registram produção/paradas). A entrada é automática com o login do ERP (SSO) — sem senha extra.'
      }
    ]
  },
  {
    versao: '6.25',
    data: '02/07/2026',
    titulo: 'Novo sistema: Segurança do Trabalho (SST)',
    resumo: 'O SMERP ganhou o Programa de Gestão e Desempenho em Segurança: a SESMT lança mensalmente, setor a setor, 11 indicadores de SST. O sistema calcula a nota (Liderança 60 + Equipe 40 = 100), exibe um pódio dos melhores setores, um mural com carinha e cor de cada setor (Excelente 😃 / Bom 🙂 / Atenção 😐 / Crítico ☹️), e um gráfico de evolução ao longo do ano. A premiação trimestral é definida pela média dos 3 meses. Uma ocorrência excepcional (acidente/incidente) zera a nota do setor naquele mês.',
    mudancas: [
      {
        app: 'Segurança do Trabalho (novo)',
        o_que: 'Novo sistema SST com 4 telas: (1) Painel — pódio top-3, mural dos 8 setores (Marcenaria, Desempeno, Metalurgia, Tratamento, Solda, Pintura, Protótipo, Montagem) com nota/carinha/cor e gráfico de evolução anual; toggle Mês/Trimestre. (2) Lançar — a SESMT escolhe o setor e o mês, marca os 11 critérios um a um, vê a nota calculada na hora; opção de registrar ocorrência excepcional (com descrição), que zera a nota e força "Crítico". (3) Registros — lista de todas as avaliações com filtros por setor, classificação e ano; botão de excluir (só SESMT/admin). (4) Detalhe do Setor — clicando em qualquer card do mural: breakdown dos 11 critérios, ocorrência, média do trimestre atual e premiação correspondente.',
        como: 'Abra o SMERP e procure o setor "Segurança do Trabalho". O acesso é liberado pela aba "Usuários" (papéis: SESMT lança/edita; Líder e Leitor só visualizam). Dentro do sistema: no Painel veja o ranking e a evolução; no "Lançar" (só SESMT), escolha o setor e o mês, marque os critérios e salve — o banco calcula a nota sozinho; nos Registros veja ou exclua avaliações anteriores; clique em qualquer card do mural para ver o detalhe do setor com o breakdown completo.'
      }
    ]
  },
  {
    versao: '6.24',
    data: '01/07/2026',
    titulo: 'Manutenção: arquivar máquinas (tira da lista sem perder o histórico)',
    resumo: 'No módulo de Manutenção agora dá para ARQUIVAR uma máquina em vez de apagar. A máquina arquivada some das listas do dia a dia (abertura de OS, preventivas, estoque, dashboard e indicadores), mas todo o histórico dela — ordens de serviço, preventivas e documentos — continua guardado, e ela pode ser trazida de volta a qualquer momento. Aproveitando: a pedido, foram arquivadas todas as parafusadeiras, rebitadeiras, esmerilhadeiras e máquinas de solda.',
    mudancas: [
      {
        app: 'Manutenção — Máquinas',
        o_que: 'Novo botão "Arquivar" em cada máquina: em vez de apagar de vez, você tira a máquina de circulação sem perder nada. A máquina arquivada deixa de aparecer na hora de abrir uma Ordem de Serviço, agendar preventiva, vincular peça de estoque, e some do Dashboard e dos Indicadores — mas o histórico dela fica intacto e ela pode ser restaurada quando quiser. O botão de apagar de vez continua existindo, mas agora pede confirmação (porque apagar remove junto as preventivas e documentos da máquina).',
        como: 'Abra Manutenção > Máquinas. Para tirar uma máquina da lista, clique no ícone de caixa (Arquivar). Para ver as que já estão arquivadas, clique em "Ver arquivadas" no topo — elas aparecem em cinza com a etiqueta "Arquivada"; ali dá para "Restaurar" e trazê-la de volta. Só quem edita (Manutenção/Admin) faz isso.'
      }
    ]
  },
  {
    versao: '6.23',
    data: '30/06/2026',
    titulo: 'Planejamento de Carga: nova aba Rota (com mapa) e cadastro de Motoristas',
    resumo: 'Duas novidades no Planejamento de Carga. (1) Uma aba "Rota": você escolhe um motorista e enche o caminhão com as fatias (os pedaços já fatiados, cada um com a sua cubagem), respeitando a cubagem do caminhão (~82). O sistema mostra num mapa o trajeto — saindo da fábrica (Santana do Paraíso/MG) e passando pelas cidades, já na melhor ordem. Cada fatia fica em uma rota só, e dá pra mover de um motorista para outro. (2) Uma aba "Motoristas", um cadastro simples (nome, telefone, placa, CNH) de onde você escolhe o motorista ao montar a rota.',
    mudancas: [
      {
        app: 'Planejamento de Carga — Rota',
        o_que: 'Nova aba "Rota". Você cria uma rota (nome + motorista + data) e enche o caminhão com as FATIAS (os pedaços já fatiados, cada um com a sua cubagem). A viagem controla a cubagem do caminhão (~82): uma barra mostra o quanto encheu e avisa se passar do limite. As cidades das fatias aparecem num mapa, agrupadas por cidade (cada cidade é uma parada), e o sistema sugere sozinho a melhor ordem (caminho mais curto a partir da fábrica, em Santana do Paraíso/MG). O trajeto no mapa é desenhado pela estrada (rodovia), com a distância e o tempo estimados da viagem. Cada fatia fica em uma rota só; dá pra remover uma fatia ou movê-la para a rota de outro motorista. O motorista escolhido na rota (que dá pra trocar a qualquer momento) também passa a ser o motorista das cargas daquelas fatias — então aparece na Grade. Dá também pra calcular o PEDÁGIO e o COMBUSTÍVEL estimados da viagem (num botão), escolhendo o número de eixos do caminhão — os valores vêm em reais, com o número de praças no caminho.',
        como: 'Abra o Planejamento de Carga e vá em "Rota". Clique em "Nova rota", dê nome, motorista e data. Na coluna "Fatias disponíveis", clique no + para jogar uma fatia na viagem — a barra de cubagem enche e a cidade entra no mapa, já na melhor ordem. Para tirar, use a lixeira; para passar a fatia para outra rota, use o seletor "Mover p/…". O botão "Sugerir melhor ordem" recalcula o caminho. Lembrando: as fatias nascem na aba "Fatiar".'
      },
      {
        app: 'Planejamento de Carga — Motoristas',
        o_que: 'Nova aba "Motoristas": um cadastro simples com nome, telefone, placa, CNH e se está ativo. É dessa lista que você escolhe o motorista na hora de montar uma rota.',
        como: 'Vá em "Motoristas", clique em "Novo motorista", preencha os dados e salve. Dá para editar (lápis) ou excluir (lixeira) — se excluir, as rotas daquele motorista apenas ficam sem motorista, sem perder nada. Quem tem acesso só de consulta vê a lista, mas não edita.'
      },
      {
        app: 'Planejamento de Carga — Grade (cor por motorista)',
        o_que: 'Na Grade dá pra escolher se as cargas são coloridas por destino (como já era) ou por MOTORISTA. Colorindo por motorista, todas as cargas do mesmo motorista ficam com a mesma cor — fica fácil enxergar de relance quais cargas são da mesma viagem.',
        como: 'Abra a Grade e, na barra de filtros, use o seletor "Cor por destino / Cor por motorista". Trocando para "motorista", as linhas se pintam pela cor de cada motorista.'
      }
    ]
  },
  {
    versao: '6.22',
    data: '29/06/2026',
    titulo: 'Planejamento de Carga: indicador OTIF e recálculo automático ao fatiar',
    resumo: 'Duas novidades no Planejamento de Carga. (1) Nos Indicadores, na aba "Lead time", aparece agora o OTIF — quanto dos pedidos saiu no prazo E completo —, com três números separados (OTIF, No prazo e Completos) e quantos pedidos foram avaliados; ele compara a saída real com a previsão de entrega e fica verde quando está bom (95%+). (2) No Assistente de fatiar, ao mexer na quantidade de uma fatia o sistema reequilibra sozinho as outras fatias do mesmo pedido para o total bater certinho, e cada fatia mostra "fatiado X / pedido Y".',
    mudancas: [
      {
        app: 'Planejamento de Carga — Indicadores (OTIF)',
        o_que: 'Na aba "Lead time" dos Indicadores entrou um bloco "OTIF — confiabilidade de embarque" com quatro cartões: OTIF (pedidos que saíram no prazo e completos), No prazo (On-Time), Completos (In-Full) e Pedidos avaliados. O cálculo considera os pedidos que tinham previsão de entrega no período escolhido; quem atrasou ou nem embarcou conta como falha. "No prazo" significa que a saída da fábrica aconteceu até a data de previsão; "Completo" significa que saiu toda a quantidade do pedido. O cartão de OTIF fica verde a partir de 95%.',
        como: 'Abra o Planejamento de Carga e vá em "Indicadores". Na aba "Lead time", os cartões de OTIF ficam no topo. Use o filtro de período (no canto) para mudar o intervalo — os números de OTIF olham para a previsão de entrega no período. Observação: pedidos sem previsão de entrega preenchida ficam de fora desse cálculo.'
      },
      {
        app: 'Planejamento de Carga — Assistente de fatiar',
        o_que: 'Ao fatiar um pedido em várias cargas, agora cada fatia mostra "fatiado X / pedido Y" e o total nunca passa do que falta planejar. Quando você aumenta a quantidade de uma fatia, o sistema desconta automaticamente das outras fatias do mesmo pedido (começando pela última carga); se uma fatia zera, ela some — e se a carga ficar vazia, ela some também. Quando você diminui uma fatia, a sobra volta para "Falta distribuir".',
        como: 'No Planejamento de Carga, abra "Assistente de fatiar", escolha o pedido e clique em "Sugerir cargas". Edite a quantidade de qualquer fatia: por exemplo, num pedido de 20 dividido em 10 + 10, se você colocar 15 na primeira, a outra vira 5 sozinha; se colocar 20, a outra some. O texto "fatiado / pedido" embaixo de cada item mostra se já bateu o total (fica verde quando fecha certinho).'
      }
    ]
  },
  {
    versao: '6.21',
    data: '29/06/2026',
    titulo: 'Manutenção: Programação Mensal (planilha por máquina) e exportar em PDF',
    resumo: 'Na tela de Preventivas agora dá para alternar entre o Calendário (do jeito que já era, com Agendar e registrar execução) e a nova "Programação Mensal": uma planilha igual à da manutenção, onde cada linha é uma máquina e cada coluna é um dia do mês. Os dias com preventiva ficam coloridos conforme a situação (Programada, No prazo, Antecipada, Atrasada, Prorrogada, Cancelada), os fins de semana aparecem destacados, e há um botão "Exportar para PDF" que abre a impressão já em paisagem para salvar ou imprimir o quadro do mês.',
    mudancas: [
      {
        app: 'Manutenção — Preventivas',
        o_que: 'Novo botão de alternância "Calendário | Programação Mensal" no topo da tela de Preventivas. A Programação Mensal mostra todas as máquinas em linhas (na ordem do código 01, 02, 03…, inclusive as que não têm preventiva no mês) contra os dias do mês nas colunas. Cada dia com preventiva fica pintado com a cor da situação; sábados e domingos ficam destacados. Tem legenda das cores.',
        como: 'Abra "Preventivas". Use as setas para escolher o mês. Clique em "Programação Mensal" para ver a planilha (ou "Calendário" para voltar à visão de antes). Passe o mouse sobre um quadradinho colorido para ver a máquina e a situação.'
      },
      {
        app: 'Manutenção — Preventivas (PDF)',
        o_que: 'Botão "Exportar para PDF" na Programação Mensal. Ele abre a janela de impressão do navegador já em paisagem (A4), com as cores preservadas, mostrando só a planilha (sem o menu lateral). O PDF sempre sai com o que estiver na agenda no momento.',
        como: 'Na "Programação Mensal", clique em "Exportar para PDF". Na janela de impressão, escolha "Salvar como PDF" e confirme. Dica: deixe "Gráficos de plano de fundo" ligado para o quadro sair colorido.'
      }
    ]
  },
  {
    versao: '6.20',
    data: '26/06/2026',
    titulo: 'Caderno: etiquetas (tags), anexos e comentários nas páginas',
    resumo: 'Os ícones que apareciam ao lado da página do Caderno agora funcionam de verdade. Você pode colocar etiquetas (tags) nas páginas para organizar e achar mais fácil, anexar arquivos (PDF, planilha, foto…) ou links, e conversar nos comentários no rodapé de cada página — inclusive respondendo uns aos outros. Enquanto edita, os painéis "Detalhes" (revisão e quem mexeu) e "Sumário" (lista de títulos para pular direto) também passaram a funcionar. Tudo no mesmo estilo do Caderno, respeitando quem pode ver cada página.',
    mudancas: [
      {
        app: 'Utilitários — Caderno (Tags)',
        o_que: 'Agora dá para colocar etiquetas (tags) nas páginas, no formato Nome ou Nome: Valor (por exemplo, "Setor: Manutenção"). As etiquetas aparecem num quadro "Tags" ao lado da página quando alguém a abre para ler, ajudando a organizar e identificar o conteúdo.',
        como: 'Abra a página e clique em "Editar". No trilho de ícones à direita, clique no ícone de etiqueta. Digite o nome (e, se quiser, um valor) e clique em "Add". Para tirar uma etiqueta, clique no x dela. Pronto: ela já aparece no quadro "Tags" para quem ler a página.'
      },
      {
        app: 'Utilitários — Caderno (Anexos)',
        o_que: 'As páginas passaram a aceitar anexos: você pode enviar um arquivo do computador (PDF, planilha, imagem…) ou adicionar um link externo. Os anexos ficam listados num quadro "Anexos" ao lado da página, prontos para abrir ou baixar.',
        como: 'Na página, clique em "Editar" e, no trilho à direita, clique no ícone de clipe (Anexos). Use "Enviar arquivo" para subir um documento, ou preencha o link (com um nome opcional) e confirme. Para remover, clique na lixeira ao lado do anexo. Quem abrir a página vê o quadro "Anexos" e clica para abrir ou baixar.'
      },
      {
        app: 'Utilitários — Caderno (Comentários)',
        o_que: 'Cada página do Caderno agora tem comentários no rodapé. Quem enxerga a página pode comentar, responder a um comentário (formando uma conversa) e editar ou apagar os próprios comentários.',
        como: 'Abra a página e role até o fim, na seção "Comentários". Escreva no campo e clique em "Comentar". Para responder a alguém, clique em "Responder" embaixo do comentário. Nos seus próprios comentários aparecem os botões "Editar" e "Excluir".'
      },
      {
        app: 'Utilitários — Caderno (Detalhes e Sumário)',
        o_que: 'Enquanto você edita uma página, o trilho de ícones à direita virou útil: "Detalhes" mostra o número da revisão e quem criou/atualizou; "Sumário" lista os títulos da página e leva direto a cada trecho.',
        como: 'Com a página aberta em "Editar", clique nos ícones do trilho à direita: o "i" abre os Detalhes; o ícone de lista abre o Sumário (clique num título para pular até ele no texto). Clique de novo no mesmo ícone para fechar o painel.'
      }
    ]
  },
  {
    versao: '6.19',
    data: '25/06/2026',
    titulo: 'Compras: aviso de solicitações atrasadas no Dashboard',
    resumo: 'O Dashboard do Compras agora avisa quando há solicitações atrasadas — aquelas que já passaram da data em que eram necessárias ("Necessário em") e cujo item ainda não chegou. No topo do Dashboard aparece um card "Atrasadas" com a quantidade: ele fica vermelho quando há atrasadas e verde com "Nenhuma em atraso" quando está tudo em dia. Clicando no card, abre a lista das solicitações atrasadas com o número da SC, o item, o setor, a data necessária e há quantos dias está atrasada.',
    mudancas: [
      {
        app: 'Compras — Dashboard',
        o_que: 'Novo card "Atrasadas" no topo do Dashboard. Ele conta as solicitações que passaram da data "Necessário em" e ainda não foram atendidas (o item não chegou e a solicitação não está finalizada, negada nem cancelada). Fica vermelho quando há atrasadas e verde quando não há nenhuma.',
        como: 'Abra o Compras e vá em "Dashboard". O card "Atrasadas", no topo, mostra quantas solicitações estão atrasadas. Clique nele para abrir a lista detalhada — cada linha traz a SC (clicável), o item, o setor, a data em que o item era necessário e há quantos dias está atrasada. Lembrando: a data "Necessário em" é a que a pessoa preenche ao abrir a solicitação.'
      }
    ]
  },
  {
    versao: '6.18',
    data: '19/06/2026',
    titulo: 'Engenharia: vínculo da assistência com o desvio do Hora a Hora + liberação de acesso pela tela Usuários',
    resumo: 'Duas melhorias no módulo Engenharia. (1) Agora dá para vincular uma assistência (RNC) a um desvio de produção registrado no Hora a Hora: você escolhe o desvio numa lista com busca por data, código do item e setor. O vínculo é mútuo — na assistência aparece o desvio ligado, e no desvio (no Hora a Hora) aparecem as assistências ligadas a ele. Dá para trocar ou remover o vínculo. (2) O acesso ao módulo Engenharia agora pode ser liberado direto pela tela "Usuários" (antes só dava por dentro do banco), escolhendo entre os perfis Criador (cria/edita) e Leitor (só consulta).',
    mudancas: [
      {
        app: 'Engenharia — Assistências',
        o_que: 'Na tela de uma assistência apareceu a seção "Vínculo com desvio (Hora a Hora)". Você liga a assistência a um desvio de produção e isso fica visível dos dois lados: aqui mostra qual desvio está ligado; lá no Hora a Hora, ao abrir o desvio, aparecem as assistências (RNC) ligadas a ele. O vínculo pode ser trocado ou removido a qualquer momento.',
        como: 'Abra "Engenharia" → "Assistências (RNC)" → aba "Nova assistência" (ou abra uma já existente em "Registros"). Na seção "Vínculo com desvio", clique em "Vincular a um desvio", busque por data/item/setor e clique no desvio certo. Salve. Para mudar, use "Trocar"; para desfazer, "Remover vínculo". No Hora a Hora, abra "Desvios" e clique num desvio para ver as assistências ligadas.'
      },
      {
        app: 'Usuários (ERP)',
        o_que: 'A tela "Usuários" (do administrador) passou a listar o sistema "Engenharia (Assistências/RNC)", com os perfis Criador e Leitor. Assim dá para liberar o acesso ao módulo Engenharia para qualquer pessoa direto pela tela, sem precisar mexer no banco.',
        como: 'Como administrador, abra "Usuários", clique na pessoa (ou crie um novo usuário), marque "Engenharia (Assistências/RNC)" e escolha o perfil: Criador (cria, edita e exclui assistências) ou Leitor (só consulta e baixa o PDF). Clique em "Salvar permissões".'
      }
    ]
  },
  {
    versao: '6.17',
    data: '19/06/2026',
    titulo: 'Nova aba "Engenharia": registro de Assistências (Relatório de Não Conformidade) com nº automático, PDF, filtros e dashboard',
    resumo: 'Chegou no ERP a aba "Engenharia". Dentro dela está a "Assistência", que é o nosso Relatório de Não Conformidade (RNC) feito direto no sistema, sem papel. Você preenche o formulário (origem, cliente/fornecedor, produto, tipo e causa da não conformidade, ações imediata e corretiva, responsáveis, NF/pedido, etc.), e ao salvar o sistema gera um número de assistência automático (ex.: RNC-00001/2026) e baixa um PDF pronto, no mesmo formato do documento. Há também a aba "Registros", para procurar assistências por vários filtros (período, interno/externo, cliente, tipo, causa, ação…), e a aba "Dashboard", que mostra o que MAIS aparece: qual o tipo de não conformidade mais frequente, a causa que mais saiu e a ação imediata mais usada, além de totais e gráficos por mês.',
    mudancas: [
      {
        app: 'Engenharia — Assistências',
        o_que: 'Novo módulo "Engenharia" no painel do ERP (card no meio dos Setores, aparece só para quem tem acesso liberado). Ao abrir, ele ocupa a tela inteira, como qualquer outro módulo nosso. A tela "Nova assistência" reproduz o Relatório de Não Conformidade campo a campo. Ao salvar, é gerado um número sequencial por ano (RNC-00001/2026, RNC-00002/2026…) e o PDF é baixado automaticamente, no formato do documento. É possível anexar fotos/evidências.',
        como: 'Na tela inicial do ERP, clique no card "Engenharia" e depois em "Assistências (RNC)". Na aba "Nova assistência", preencha os campos (marque os tipos/causas/ações que se aplicam, escreva as descrições e os responsáveis). Clique em "Salvar e gerar nº + PDF": o número aparece e o PDF é baixado na hora. Para anexar fotos, use o campo "Anexos" antes de salvar. Para sair, use "Voltar ao ERP" no topo.'
      },
      {
        app: 'Engenharia — Registros e filtros',
        o_que: 'A aba "Registros" lista todas as assistências e tem uma barra de filtros por todos os campos de marcar (menos os textos escritos): período (de/até), origem (interno/externo), onde, status (aberta/previsto/realizado), cliente, fornecedor, tipo de não conformidade, causa e ação imediata. Cada registro pode ser reaberto para editar e tem botão para baixar o PDF de novo.',
        como: 'Abra "Engenharia" e clique na aba "Registros". Use os filtros no topo para encontrar o que procura; a lista atualiza na hora. Em cada item, use "PDF" para baixar o documento, "Abrir" para editar ou "Excluir" para remover (conforme seu acesso).'
      },
      {
        app: 'Engenharia — Dashboard',
        o_que: 'A aba "Dashboard" mostra os indicadores das assistências: total no período, quantidade interna x externa, concluídas, e três destaques — o tipo de não conformidade que MAIS saiu, a causa que MAIS saiu e a ação imediata mais usada. Também traz gráficos de barras por tipo, causa, ação imediata, ação corretiva, evolução por mês e top clientes.',
        como: 'Abra "Engenharia" e clique em "Dashboard". Se quiser, escolha um período (de/até) e clique em "Atualizar". Os destaques e gráficos mostram o que mais aparece, para ajudar a priorizar as ações.'
      }
    ]
  },
  {
    versao: '6.16',
    data: '19/06/2026',
    titulo: 'Novo módulo Utilitários: o Caderno (anotações e documentação)',
    resumo: 'Chegou um novo setor no ERP chamado "Utilitários", e o primeiro item dele é o "Caderno" — um espaço para guardar anotações, procedimentos e documentação, organizados em estantes, livros, capítulos e páginas (como uma wiki). Cada pessoa tem o seu Caderno pessoal (só você vê o que cria) e também pode haver áreas compartilhadas por equipe — por exemplo, a "Base de Conhecimento Técnica" dos equipamentos, que a Manutenção enxerga junto. O login é automático: ao abrir o Caderno pelo ERP, você já entra direto, sem digitar senha de novo.',
    mudancas: [
      {
        app: 'Utilitários — Caderno',
        o_que: 'Foi adicionado o setor "Utilitários" na tela inicial do ERP, com o módulo "Caderno". É uma wiki/caderno digital: você organiza o conteúdo em estantes, livros, capítulos e páginas, com um editor de texto rico (negrito, títulos, listas, tabelas, imagens). O conteúdo pode ser pessoal (só você vê) ou de uma equipe (todo o time vê e edita). A busca encontra qualquer página pelo conteúdo. A entrada é com o login único do ERP, sem senha extra.',
        como: 'Na tela inicial do ERP, abra o card "Utilitários" e toque em "Caderno". Crie uma estante, depois livros e páginas dentro dela, e escreva à vontade. Ao criar uma estante ou livro, escolha quem vê: "Pessoal" (só você), "Equipe" (um time, como a Manutenção) ou "Todos". Use a Busca no topo para achar uma página. Para voltar ao ERP, use o atalho "Voltar ao ERP" na barra lateral.'
      }
    ]
  },
  {
    versao: '6.15',
    data: '18/06/2026',
    titulo: 'Manutenção: acesso da produção limitado às Ordens de Serviço + filtros de busca nas OS; Hora a Hora: Tratamento e Pintura agora separam cadeira e mesa',
    resumo: 'Três pedidos resolvidos. No app de Manutenção: (1) quem é da produção (e demais áreas que não são da equipe de manutenção) agora só enxerga e usa a aba "Ordens de Serviço" — as outras telas ficaram restritas à equipe de manutenção; (2) a lista de Ordens de Serviço ganhou uma barra de filtros para achar uma OS rapidinho, mesmo com muitos registros. No Hora a Hora: os setores de Tratamento e de Pintura passaram a ter as opções "cadeira" e "mesa", do mesmo jeito que já existe na Montagem.',
    mudancas: [
      {
        app: 'Pro-Care — Manutenção',
        o_que: 'O acesso passou a respeitar o cargo. Quem não é da equipe de manutenção (ex.: produção e outras áreas) agora vê apenas a aba "Ordens de Serviço" no menu; as demais telas (Dashboard, Indicadores, Preventivas, Máquinas, Setores, Técnicos, Estoque, Usuários) ficaram visíveis somente para a equipe de manutenção e administradores. Mesmo digitando o endereço de outra tela na barra do navegador, quem não é da manutenção é mandado de volta para as Ordens de Serviço.',
        como: 'Não precisa fazer nada: ao entrar no app de Manutenção, cada pessoa vê o menu de acordo com o seu cargo. Se você é da produção, vai ver só "Ordens de Serviço", onde abre e acompanha os chamados normalmente. Se faltar acesso a alguém da manutenção, um administrador ajusta o cargo na aba "Usuários".'
      },
      {
        app: 'Pro-Care — Manutenção',
        o_que: 'A lista de Ordens de Serviço ganhou uma barra de filtros logo abaixo do título, com: caixa de busca por texto (nº da OS, máquina, problema ou solicitante), e filtros por Status, Setor, Máquina e Técnico. Ao escolher um Setor, a lista de Máquinas do filtro mostra só as máquinas daquele setor. Um botão "Limpar" aparece quando há algum filtro ativo.',
        como: 'Abra a aba "Ordens de Serviço". Use a caixa de busca para digitar parte do número, do nome da máquina, do problema ou de quem abriu. Para refinar, escolha Status, Setor, Máquina e/ou Técnico nas listas ao lado. As duas tabelas (OS em aberto e OS fechadas) já aparecem filtradas. Para voltar a ver tudo, toque em "Limpar".'
      },
      {
        app: 'Hora a Hora',
        o_que: 'Os setores Tratamento e Pintura passaram a ser separados em "cadeira" e "mesa" (Máquina de tratamento cadeira/mesa e Máquina de pintura cadeira/mesa), igual ao que já existe na Montagem. As linhas antigas e únicas ("Máquina de tratamento" e "Máquina de pintura") deixaram de aparecer; o histórico delas continua guardado no sistema.',
        como: 'Na página do Hora a Hora, dentro de Tratamento e de Pintura agora aparecem só as linhas de "cadeira" e "mesa". Registre a produção e as metas na linha correspondente (cadeira ou mesa).'
      }
    ]
  },
  {
    versao: '6.14',
    data: '18/06/2026',
    titulo: 'Compras: agora dá pra anotar o número do Pedido de Compra em cada solicitação',
    resumo: 'No app de Compras, cada solicitação ganhou um campo "Pedido de compra" para você registrar o número do pedido feito ao fornecedor. Qualquer pessoa com acesso à solicitação pode preencher ou corrigir esse número. Depois, na lista de solicitações, você consegue achar uma solicitação pesquisando pelo número do pedido — e o número aparece embaixo do código da solicitação na própria lista.',
    mudancas: [
      {
        app: 'Compras',
        o_que: 'Foi criado o campo "Pedido de compra" em cada solicitação. Ele fica no quadro "Detalhes" da tela da solicitação e pode ser preenchido/editado por qualquer usuário logado (não precisa ser comprador nem administrador). A busca da lista de solicitações passou a considerar também esse número, e o pedido aparece logo abaixo do número da solicitação na listagem.',
        como: 'Abra a solicitação de compra. No quadro "Detalhes" (lado direito), digite o número do pedido no campo "Pedido de compra" e toque em "Salvar". Para localizar depois, vá na lista de Solicitações e digite o número do pedido na caixa de busca lá em cima — a solicitação correspondente aparece. O número do pedido também fica visível embaixo do código da solicitação na lista.'
      }
    ]
  },
  {
    versao: '6.13',
    data: '18/06/2026',
    titulo: 'Expedição: agora dá pra editar a foto do carregamento (trocar imagem ou observação)',
    resumo: 'No Gestor de Expedição (Bip), as fotos do registro fotográfico de um carregamento agora podem ser editadas pelo celular. Antes, ao tocar numa foto ela só abria em tela cheia; agora abre uma tela de edição onde você pode TROCAR a foto (tirar outra na hora ou escolher da galeria) ou mudar a OBSERVAÇÃO escrita embaixo dela. Útil quando a foto saiu ruim ou a descrição estava errada — sem precisar apagar e enviar de novo.',
    mudancas: [
      {
        app: 'Gestor de Expedição (Bip)',
        o_que: 'As fotos já anexadas a um carregamento passaram a ser editáveis: dá pra substituir a imagem por uma nova (câmera ou galeria) e/ou alterar a observação. Enquanto o carregamento estiver aberto (não finalizado), tocar na foto abre a edição; quando o carregamento já está travado/finalizado, a foto continua só abrindo em tela cheia, como antes.',
        como: 'Na tela do carregamento, no "Registro Fotográfico", toque na foto que quer ajustar (ou no lápis que aparece no canto dela). Na janela que abrir, use "Tirar outra" ou "Trocar da galeria" para mudar a imagem, e/ou edite o texto da observação. Toque em "Salvar". Para remover a foto de vez, continue usando a lixeira no canto da foto.'
      }
    ]
  },
  {
    versao: '6.12',
    data: '15/06/2026',
    titulo: 'Expedição: bipagem dos carregamentos ficou bem mais rápida',
    resumo: 'Quem usa o Gestor de Expedição para bipar os pacotes de um carregamento estava sentindo um atraso a partir do segundo bipe — o primeiro era rápido e os seguintes "travavam" um pouco. Corrigimos isso: agora cada código bipado é registrado na hora, o contador e o "✓ registrado" aparecem na mesma hora, sem aquela espera. As conferências continuam as mesmas (limite por pacote, quantidade total e código repetido seguem sendo checados) — só ficou mais rápido.',
    mudancas: [
      {
        app: 'Gestor de Expedição (Bip)',
        o_que: 'A bipagem dos carregamentos era lenta porque, a cada código, o app conversava muitas vezes seguidas com o sistema (lia o pedido inteiro, registrava, e relia tudo de novo), e esse atraso ia se acumulando do segundo bipe em diante. Agora o código entra na lista imediatamente, sem reler o pedido todo a cada vez, e o registro do histórico acontece em segundo plano sem segurar a tela.',
        como: 'Na tela do carregamento, bipe (ou digite) os códigos normalmente como antes. A diferença é que cada pacote agora aparece na contagem na mesma hora, sem demora entre um bipe e o outro. Se um código não puder entrar (pacote já completo, quantidade total atingida ou código repetido), o aviso aparece igual a antes.'
      }
    ]
  },
  {
    versao: '6.11',
    data: '15/06/2026',
    titulo: 'Sila: voz por microfone mais estável (Android) e melhor no iPhone',
    resumo: 'Ajustamos a conversa por VOZ com a Sila. No Android e no PC, quando o microfone não te ouve ou falta permissão/internet, a Sila agora AVISA na tela o que aconteceu (em vez de ficar parada em silêncio) e volta a te ouvir sozinha. No iPhone, onde a "ligação" por voz não funcionava bem, voltamos para o jeito que funciona: você DIGITA e a Sila responde FALANDO (se a voz estiver ligada). A leitura das respostas em voz continua igual em todos os aparelhos.',
    mudancas: [
      {
        app: 'SMERP (hub)',
        o_que: 'Reconhecimento de fala (microfone) da Sila mais robusto. No Android/Chrome e no PC: erros de microfone deixaram de ser silenciosos — a tela mostra mensagens claras ("Preciso de permissão do microfone", "Não encontrei o microfone", "Sem internet pro reconhecimento de voz", "Não te ouvi… pode falar de novo?") e a escuta recomeça sozinha nos casos recuperáveis. No iPhone/iPad: a tela de "ligação" por voz era instável (o Safari não sustenta a escuta contínua), então o microfone agora orienta a digitar e a Sila responde em voz — o jeito que funciona de fato no iPhone.',
        como: 'No Hub, abra a Sila (botão redondo no canto inferior direito). No Android ou no PC, toque no microfone e fale; se aparecer algum aviso na tela (permissão, microfone ou internet), resolva o que ele indicar e fale de novo. No iPhone, digite a sua mensagem e ligue o alto-falante (ícone no topo do chat) para a Sila responder falando.'
      }
    ]
  },
  {
    versao: '6.10',
    data: '11/06/2026',
    titulo: 'Sila (assistente de IA): agora consulta dados e fala com você',
    resumo: 'A Sila, a assistente de IA do Hub, evoluiu. Agora além de abrir solicitação de compra, ela CONSULTA DADOS do sistema pra você — é só perguntar em linguagem normal, tipo "quantas solicitações de compra estão pendentes?" ou "quanto a gente gastou em compras esse mês?". Ela busca a resposta no banco e te conta. Importante: a Sila só enxerga o que VOCÊ já poderia ver (respeita o seu acesso) e só LÊ os dados, nunca altera nada. E ganhou VOZ: no topo do chat tem um botão de alto-falante — ligue e a Sila passa a FALAR as respostas (em português do Brasil). Junto com o microfone, dá pra conversar com ela só na voz.',
    mudancas: [
      {
        app: 'SMERP (hub)',
        o_que: 'A Sila ganhou duas habilidades novas: (1) Consultar dados — responde perguntas sobre números/relatórios/status consultando o banco em tempo real, sempre em modo somente-leitura e respeitando o acesso da pessoa (ela só vê o que aquele usuário já veria nos apps; nunca altera dados). (2) Voz (TTS) — um botão de alto-falante no topo do chat liga/desliga a fala; quando ligado, a Sila lê as respostas em voz, com voz em português do Brasil. Somado ao microfone que já existia, permite uma conversa totalmente por voz.',
        como: 'Abra a Sila (botão redondo com o "S" no canto inferior direito). Para CONSULTAR, pergunte naturalmente, ex.: "quantas solicitações de compra estão abertas?". Para CONVERSAR POR VOZ, toque no ícone de microfone: abre uma tela de conversa (estilo ligação) — você fala, a Sila responde falando e volta a te ouvir, em turnos, até você encerrar no botão vermelho. (No Android/Chrome e no PC funciona falar; no iPhone, por enquanto, dá pra digitar e ela responde em voz.) Há também o ícone de alto-falante no topo do chat, que liga/desliga a Sila falar as respostas no chat normal. Se uma consulta não trouxer nada, pode ser que você não tenha acesso àquela informação.'
      }
    ]
  },
  {
    versao: '6.9',
    data: '11/06/2026',
    titulo: 'Hora a Hora: administrador agora entra e enxerga tudo',
    resumo: 'No Produção Hora a Hora, quem tinha o papel de ADMINISTRADOR estava ficando preso na tela "Aguardando atribuição" — mesmo já tendo o acesso liberado. Isso foi corrigido: agora o administrador entra normalmente e vê o mesmo conjunto completo de telas do PCP (Metas, Dashboard, Indicadores, Desvios e Usuários). Se você é administrador e estava vendo a mensagem "Aguardando atribuição", basta abrir o app de novo (toque em "Voltar ao ERP" e entre no Hora a Hora outra vez) que ele já abre liberado.',
    mudancas: [
      {
        app: 'Produção Hora a Hora',
        o_que: 'Corrigido o controle de acesso do app: a tela inicial só liberava os papéis PCP, Líder e Qualidade e esquecia o papel Administrador, então todo administrador caía em "Aguardando atribuição" mesmo com o acesso correto. Agora o administrador passa direto e recebe as mesmas telas do PCP (acesso total).',
        como: 'Se você é administrador do Hora a Hora e via "Aguardando atribuição", abra o app novamente: na própria tela, toque em "Voltar ao ERP" e clique de novo no Hora a Hora. Ele vai abrir já com todas as telas (Metas, Dashboard, Indicadores, Desvios e Usuários).'
      }
    ]
  },
  {
    versao: '6.8',
    data: '11/06/2026',
    titulo: 'Assistente de IA no Hub (abre solicitação de compra conversando)',
    resumo: 'O SMERP ganhou um ASSISTENTE DE INTELIGÊNCIA ARTIFICIAL. No canto inferior direito aparece um botão redondo laranja: ao clicar, abre um chat onde você pode CONVERSAR (ou FALAR, pelo microfone) e pedir para ele abrir uma solicitação de compra pra você — ele pergunta o que faltar, faz um resumo e só cria depois que você confirmar. O assistente só enxerga e faz o que VOCÊ já poderia fazer (respeita o seu acesso), e o botão aparece apenas para as pessoas que o responsável (master) liberar. Esta é a primeira versão: por enquanto ele abre solicitação de compra; em breve vai responder perguntas de dados e fazer outras ações.',
    mudancas: [
      {
        app: 'SMERP (hub)',
        o_que: 'Adicionado um assistente de IA (botão laranja no canto inferior direito) que conversa por texto ou voz. Nesta primeira fase ele sabe abrir uma solicitação de compra: coleta os itens, o setor, o prazo e a justificativa, mostra um resumo e pede confirmação antes de criar; ao confirmar, devolve o número da solicitação (ex.: SC-0001/2026). Ele age sempre em nome da própria pessoa logada — ou seja, só consegue ver/fazer aquilo a que ela já tem acesso. O botão só aparece para quem o master liberar no acesso ao assistente.',
        como: 'No Hub, clique no botão redondo laranja no canto inferior direito. Escreva o que precisa (ex.: "abre uma solicitação de 10 cadeiras pro setor Produção, pra sexta, porque furou o estoque") — ou clique no microfone e fale. O assistente vai perguntar o que faltar e mostrar um resumo; responda "pode" para ele criar. Se você não estiver vendo o botão, peça ao responsável (master) para liberar o seu acesso ao assistente.'
      }
    ]
  },
  {
    versao: '6.7',
    data: '11/06/2026',
    titulo: 'Compras: anexar foto/arquivo a qualquer momento na solicitação',
    resumo: 'No Compras, agora dá para ADICIONAR fotos ou arquivos a uma solicitação de compra mesmo DEPOIS de ela já estar criada ou concluída — antes só era possível no momento de abrir a solicitação. E qualquer pessoa que usa o sistema pode anexar, não só quem abriu o chamado. Na tela da solicitação aparece o botão "Anexar foto" (ou "Editar", para quem pode editar): por ali você adiciona novos arquivos, baixa ou remove os que já existem.',
    mudancas: [
      {
        app: 'Compras',
        o_que: 'A tela de edição da solicitação ganhou a seção "Anexos", onde dá para enviar novas fotos/arquivos, baixar e remover os já existentes. O acesso a anexar foi liberado para qualquer usuário logado e em qualquer status da solicitação (inclusive já concluída); a alteração dos demais campos (itens, justificativa, prazo etc.) continua restrita a quem abriu a solicitação enquanto ela está pendente, ou ao administrador. Na tela de detalhes, quem não pode editar vê um botão "Anexar foto" que leva direto a essa seção.',
        como: 'No Compras, abra a solicitação desejada e clique em "Anexar foto" (ou "Editar", se você puder editá-la). Na seção "Anexos", clique em "Adicionar fotos ou arquivos" e escolha as imagens/arquivos; se quiser, baixe (ícone de seta) ou remova (X) os anexos já enviados. Por fim, clique em "Salvar alterações".'
      }
    ]
  },
  {
    versao: '6.6',
    data: '10/06/2026',
    titulo: 'Modo escuro (tema claro/escuro)',
    resumo: 'O SMERP ganhou MODO ESCURO. No canto superior direito da tela tem um botão com um ícone de lua (quando está claro) ou de sol (quando está escuro): clique para alternar. A sua escolha fica salva e vale nas próximas vezes que abrir. Na primeira vez, o sistema já entra no tema que o seu computador/celular estiver usando. E quando você abre um sistema a partir do Hub, ele já abre no mesmo tema. Por enquanto o tema escuro está no Hub; os outros módulos vão recebendo o ajuste em seguida.',
    mudancas: [
      {
        app: 'SMERP (hub)',
        o_que: 'Adicionado um botão de alternância de tema (sol/lua) fixo no canto superior direito. Ao clicar, todo o visual troca entre claro e escuro. A preferência é lembrada (fica guardada no aparelho) e, na primeira visita, segue automaticamente o tema do sistema operacional. Ao abrir um módulo pelo Hub, a escolha de tema viaja junto, para o módulo abrir igual.',
        como: 'Procure o botão redondo com a lua (tema claro) ou o sol (tema escuro) no topo, à direita. Clique para alternar entre claro e escuro quando quiser — pronto, fica salvo. Para voltar, é só clicar de novo.'
      }
    ]
  },
  {
    versao: '6.5',
    data: '10/06/2026',
    titulo: 'Gestor de Projeto: dá para remover uma evidência enviada',
    resumo: 'No Gestor de Projeto, dentro de uma ação, na aba "Evidências", agora qualquer pessoa que usa o sistema pode REMOVER um arquivo de evidência que foi enviado (por exemplo, quando subiu o arquivo errado). Ao clicar no botão da lixeira, o sistema pede uma confirmação e, ao confirmar, apaga o arquivo de vez e avisa que removeu.',
    mudancas: [
      {
        app: 'Gestor de Projeto',
        o_que: 'Na aba "Evidências" de uma ação, cada arquivo enviado ganhou um botão de lixeira para removê-lo. Antes só aparecia para quem tinha enviado o arquivo; agora aparece para qualquer usuário do sistema. Ao clicar, aparece uma confirmação ("Remover a evidência ...?") e, se confirmar, o arquivo é apagado tanto da lista quanto do armazenamento, com um aviso de "Evidência removida". Se algo der errado, o sistema mostra a mensagem de erro em vez de falhar em silêncio.',
        como: 'No Gestor de Projeto, abra um projeto e depois a ação desejada. Vá na aba "Evidências", encontre o arquivo na lista e clique no botão da lixeira (vermelho) ao lado dele. Confirme na janela que aparece — pronto, a evidência é removida.'
      }
    ]
  },
  {
    versao: '6.4',
    data: '10/06/2026',
    titulo: 'SMERP vira app no computador + avisos do Windows',
    resumo: 'Agora dá para INSTALAR o SMERP como um aplicativo no computador (e também no celular) — ele abre numa janela própria, com ícone na área de trabalho e na barra de tarefas, sem a barra do navegador, e continua se atualizando sozinho. E o melhor: o sistema passou a mandar AVISOS DO WINDOWS quando entra ou é respondida uma solicitação. Com o app aberto, o aviso aparece na hora; e, se você ativar os avisos, eles chegam até com o programa fechado. Tudo é opcional: aparece um botão "Instalar app" e um botão "Ativar avisos" no menu lateral.',
    mudancas: [
      {
        app: 'SMERP (hub)',
        o_que: 'Dá para instalar o SMERP como aplicativo (no PC pelo navegador Edge/Chrome, no Android pelo "adicionar à tela inicial", e existe também um instalador .exe para Windows). Instalado, ele abre como um programa de verdade, em janela própria. Além disso, o sistema agora dispara notificações do Windows nas Solicitações: para o desenvolvedor (master), quando entra uma solicitação nova; e para quem abriu um chamado, quando ele é concluído ou recusado. Com o programa aberto, o aviso é imediato; com a permissão de avisos ativada, a notificação chega mesmo com o programa fechado.',
        como: 'No menu lateral, quando o navegador permitir, aparece o botão "Instalar app" — clique nele e confirme para colocar o SMERP no computador (ou use o instalador do Windows, quando disponível). Para receber as notificações, clique em "Ativar avisos" e aceite a permissão; pronto, você passa a receber os avisos das solicitações na barra de notificações do Windows. Para desligar, é só revogar a permissão de notificações do site no navegador.'
      }
    ]
  },
  {
    versao: '6.3',
    data: '10/06/2026',
    titulo: 'Menu lateral: lista de sistemas com rolagem',
    resumo: 'Com a chegada de tantos sistemas (Compras, Hora a Hora, Sobras, Manutenção, Expedição, Painel Executivo, Gestor de Projeto, Frota...), a lista do menu lateral ficou maior que a tela e estava "comendo" o rodapé — o botão "Simplificado" e o seu nome com o "Sair" sumiam embaixo. Agora só a lista de sistemas rola; o topo (logo e atalhos Gerais) e o rodapé (Simplificado e Sair) ficam sempre fixos e visíveis, não importa quantos sistemas você tenha liberados.',
    mudancas: [
      {
        app: 'SMERP (hub)',
        o_que: 'A barra lateral foi ajustada para que apenas a lista de SISTEMAS role quando ela é maior que a altura da tela. Antes, ao adicionar mais sistemas, a lista empurrava o botão "Simplificado" e o bloco do usuário/"Sair" para fora da tela. Agora o topo e o rodapé do menu ficam travados no lugar e a lista de sistemas ganha rolagem própria.',
        como: 'Não precisa fazer nada — é automático. Quando você tiver muitos sistemas liberados, role com o dedo (ou a roda do mouse) dentro da lista de sistemas no menu lateral; os atalhos de cima e o "Sair" embaixo continuam sempre à vista.'
      }
    ]
  },
  {
    versao: '6.2',
    data: '09/06/2026',
    titulo: 'Novo sistema: Gestor de Frota (veículos)',
    resumo: 'Entrou no SMERP o "Gestor de Frota", num setor novo chamado "Frota / Veículos". É o controle dos carros e ônibus da empresa: abastecimento (gasolina), troca de óleo, alinhamento, lavagem, lubrificação e manutenção corretiva. Para cada lançamento você registra o veículo, a quilometragem atual, o custo, o motorista, o posto/oficina e as fotos (da nota, do hodômetro e do serviço). O abastecimento é lançado direto (só precisa da nota); o gestor revisa depois. Quem precisa de um conserto pode abrir uma "solicitação", que o gestor acompanha. O sistema calcula sozinho o consumo (km por litro) e o custo por km de cada veículo, avisa quando está chegando a hora da próxima manutenção (por quilometragem ou por data) e mostra tudo num painel único. Aparece só para quem a diretoria liberar na aba "Usuários", com o papel Administrador, Gestor, Motorista ou Visualizador.',
    mudancas: [
      {
        app: 'Gestor de Frota',
        o_que: 'Sistema novo para controlar a frota de veículos. Cadastro dos veículos (placa, modelo, tipo, KM atual e status). Lançamento de eventos por veículo — abastecimento, troca de óleo, alinhamento, balanceamento, lavagem, lubrificação, revisão, pneu e manutenção corretiva — cada um com data, quilometragem, custo, motorista, fornecedor/oficina, detalhe do serviço e fotos (nota, hodômetro e serviço). No abastecimento também entram litros, preço por litro e tipo de combustível. O KM atual do veículo é atualizado a cada lançamento. O gestor marca os lançamentos como "revisado". Há uma tela de "Solicitações" (pedidos de manutenção) que o gestor acompanha até concluir. O sistema calcula consumo (km/litro) e custo por km, e tem configuração de periodicidade da manutenção preventiva (a cada X km ou X dias), com alerta de "próxima manutenção a vencer". Um dashboard reúne o gasto do mês (abastecimento x manutenção), gasto e consumo por veículo, manutenções a vencer e pendências.',
        como: 'No hub do ERP, abra o card "Gestor de Frota" no setor "Frota / Veículos" (só aparece se o seu acesso estiver liberado). Para lançar algo, vá em "Lançamentos" > "Novo lançamento", escolha o veículo e o tipo, informe a quilometragem (anexando a foto do hodômetro), o custo, o motorista e o fornecedor, e anexe a foto da nota; se for abastecimento, preencha também litros e preço. O gestor abre a lista de lançamentos e marca "revisado" no que conferir. Para pedir um conserto, use "Solicitações" > "Nova solicitação". O administrador cadastra veículos, motoristas e a periodicidade das preventivas. O painel inicial mostra o resumo de tudo. Para liberar o acesso a alguém, a diretoria abre "Usuários" no SMERP, clica na pessoa e marca, em "Gestor de Frota", o papel desejado.'
      }
    ]
  },
  {
    versao: '6.1',
    data: '09/06/2026',
    titulo: 'Compras: agora dá para registrar compra PARCIAL',
    resumo: 'No sistema de Compras, ao registrar a compra de uma solicitação com vários itens, você não precisa mais comprar tudo de uma vez. Agora dá para registrar só uma parte — alguns itens, ou só uma parte da quantidade de um item (ex.: pediram 400 máscaras, você comprou 200 agora e o resto depois). Enquanto faltar algo para comprar, a solicitação fica com o status "Parcial"; quando tudo for comprado, vira "Comprado". Cada compra parcial fica registrada num histórico (data, item, quantidade, preço e quem comprou).',
    mudancas: [
      {
        app: 'Compras',
        o_que: 'Registro de compra parcial, por item e por quantidade. Na tela da solicitação, cada item passou a mostrar quanto já foi comprado (ex.: "200/400") e quanto ainda falta. Ao registrar a compra, para cada item você informa a quantidade que está comprando agora e o preço unitário — pode deixar itens de fora ou comprar só parte da quantidade. A solicitação ganha o status "Parcial" (cor âmbar) enquanto não comprar tudo, e "Comprado" quando completar. Há um novo quadro "Compras registradas" com o histórico de cada compra parcial (data, item, quantidade, preço, total e comprador). O valor total da compra vai sendo somado a cada registro.',
        como: 'No app de Compras, abra a solicitação aprovada e vá em "Ações". Na tabela de itens, preencha em cada linha a quantidade que está comprando agora (já vem sugerida a quantidade que falta) e o preço unitário — deixe em zero/em branco os itens que não vai comprar agora. Clique em "Registrar compra": se ainda faltar algo, a solicitação fica "Parcial" e você pode registrar o restante depois, repetindo o passo. Quando todos os itens estiverem completos, ela vira "Comprado" automaticamente. Para acompanhar, veja o quadro "Compras registradas" logo abaixo. Na lista de solicitações, dá para filtrar pelo status "Parcial".'
      }
    ]
  },
  {
    versao: '6.0',
    data: '09/06/2026',
    titulo: 'Novo sistema: Registro de Carregamento (Expedição)',
    resumo: 'Entrou no SMERP o "Registro de Carregamento", como uma aba dentro do BIP (telas de Apontamento e Gestão), no setor "Expedição / Logística". É a versão digital daquele documento de carregamento de caminhão. Funciona assim: o PCP lança a carga com os itens e as quantidades planejadas, agrupados por destino (cidade/UF); o carregador abre a carga, marca quanto REALMENTE foi de cada item (ex.: pediu 650, foi 600), escreve observações e assina; o faturamento abre depois e enxerga o quadro completo (planejado x carregado) e baixa o PDF do documento, no mesmo formato do papel. Para facilitar, dá para COLAR os itens de uma planilha de uma vez — o sistema separa em uma prévia que você confere antes de salvar. Aparece só para quem a diretoria liberar na aba "Usuários", com o papel PCP, Carregador, Faturamento ou Administrador.',
    mudancas: [
      {
        app: 'Registro de Carregamento',
        o_que: 'Sistema novo para registrar o carregamento do caminhão: cabeçalho da carga (número, motorista, placa, datas e horas), itens organizados por destino (cidade/UF) com código, descrição, quantidade solicitada, pedido e nota fiscal. O carregador preenche a quantidade que realmente foi carregada (o sistema mostra o planejado ao lado, destacando quando ficou diferente), pode escrever observações e assinar. Gera um PDF do documento. Dá para colar os itens de uma vez (de uma planilha ou texto) com uma prévia editável. Cada papel faz uma parte: PCP cria a carga; Carregador preenche o real e assina; Faturamento só consulta e baixa o PDF; Administrador faz tudo.',
        como: 'No hub do ERP, abra o BIP (Apontamento no celular ou Gestão no desktop) e clique na aba "Registro de Carregamento" no menu lateral (só aparece se o seu acesso estiver liberado). O PCP clica em "Nova carga", preenche os dados e adiciona os destinos e itens — pode usar o botão "Colar tabela" para trazer tudo de uma planilha. Depois, o carregador abre a carga, ajusta a coluna "Real" de cada item, escreve observações, põe o nome no campo "Assinante" e clica em "Assinar e concluir". O faturamento abre a carga assinada e clica em "Baixar PDF". Para liberar o acesso a alguém, a diretoria abre "Usuários" no SMERP, clica na pessoa e marca, em "Registro de Carregamento", o papel desejado.'
      },
      {
        app: 'Registro de Carregamento — saída e faturamento',
        o_que: 'A carga agora tem "Previsão de saída" (data e hora). Na lista, as cargas que ainda não tiveram a nota emitida e estão mais próximas do horário de saída sobem para o topo (as atrasadas em vermelho, as próximas em amarelo), para o faturamento priorizar. Quando o faturamento emite a nota, marca a carga como "NF emitida" e ela sai da fila de prioridade.',
        como: 'O PCP (ou administrador) preenche "Previsão de saída" ao criar/editar a carga. O faturamento abre a carga e clica em "Marcar NF como emitida" (pode desmarcar, se errar). Na lista, o topo sempre mostra o que está mais perto de sair e ainda sem nota.',
      },
      {
        app: 'BIP — Gestão (Desktop)',
        o_que: 'O pedido/carregamento do BIP ganhou um campo opcional "Número do carregamento", para anotar a qual carga (do Registro de Carregamento) aquele carregamento corresponde. Esse número aparece no card e no relatório gerencial, ajudando a cruzar as duas telas.',
        como: 'No BIP — Gestão, ao criar ou editar um carregamento, preencha o campo "Nº do carregamento" (opcional). Ele passa a aparecer no card do carregamento e na coluna do relatório gerencial.'
      }
    ]
  },
  {
    versao: '5.1',
    data: '09/06/2026',
    titulo: 'Mais segurança: troca de senha obrigatória',
    resumo: 'Para deixar o acesso mais seguro, na próxima vez que você entrar no ERP pode aparecer uma tela pedindo para criar uma nova senha, só sua. É rápido e acontece uma única vez: você digita a nova senha (no mínimo 8 caracteres), confirma e segue usando normalmente. Enquanto não criar a nova senha, a tela não fecha — é uma etapa obrigatória para proteger a sua conta e os dados da empresa.',
    mudancas: [
      {
        app: 'Hub (SMERP)',
        o_que: 'Tela obrigatória de troca de senha no acesso. Quando a sua conta ainda está com a senha inicial, ao entrar no ERP aparece um aviso pedindo para criar uma nova senha pessoal. A tela não pode ser fechada nem pulada até você definir a nova senha (mínimo de 8 caracteres e diferente da senha padrão). Depois de trocar, o aviso não aparece mais.',
        como: 'Entre no ERP normalmente. Se aparecer a tela "Atualize sua senha", digite uma nova senha (8 caracteres ou mais), repita para confirmar e clique em "Salvar e continuar". Pronto: você entra direto e, das próximas vezes, não verá mais esse aviso. Dica: escolha uma senha que só você saiba.'
      }
    ]
  },
  {
    versao: '5.0',
    data: '09/06/2026',
    titulo: 'Novo sistema: Gestor de Projeto (Plano de Ação 5W2H)',
    resumo: 'Entrou no SMERP o "Gestor de Projeto", dentro do setor "Gerencial / Diretoria" (ao lado do Painel Executivo). É um sistema para tocar projetos por plano de ação: cada projeto tem suas ações (o quê entregar, prazo, quem faz, com quem, evidência) detalhadas no formato 5W2H, e cada ação pode ter subtarefas, comentários e anexos de evidência. Tem ainda uma tela de relatórios. Aparece só para quem a diretoria liberar na aba "Usuários", com papel Administrador ou Usuário. Importante: ele é DIFERENTE do "Quadro/Kanban" que já existe dentro do Painel Executivo — para não confundir, aquela aba do Painel foi renomeada de "Gerenciador de Projetos" para "Quadro/Kanban".',
    mudancas: [
      {
        app: 'Gestor de Projeto',
        o_que: 'Sistema novo de gestão de projetos por plano de ação: cadastro de projetos (com objetivo, observações e status); dentro de cada projeto, uma lista de ações com entregável, prazo, responsável, equipe, início/fim, justificativa e o detalhamento 5W2H (o quê, por quê, onde, quando, quem, como, quanto); cada ação pode ter subtarefas, comentários e anexos de evidência (arquivos). Tem também tela de relatórios e perfil com foto. O acesso depende do papel: Administrador gerencia usuários e edita perfis; Usuário usa o app normalmente.',
        como: 'No hub do ERP, abra o setor "Gerencial / Diretoria" e escolha "Gestor de Projeto" (só aparece se o seu acesso estiver liberado). Crie um projeto, abra-o e adicione as ações; em cada ação preencha o entregável, o prazo, quem faz e o 5W2H, e use as subtarefas para quebrar o trabalho. Anexe evidências e converse nos comentários. Para liberar o acesso a alguém, a diretoria abre "Usuários" no SMERP, clica na pessoa e marca, em "Gestor de Projeto", o papel (Administrador ou Usuário).'
      },
      {
        app: 'Painel Executivo (Gerencial)',
        o_que: 'A aba de quadros estilo Trello que ficava como "Gerenciador de Projetos" dentro do Painel Executivo passou a se chamar "Quadro/Kanban". Nada mudou no funcionamento — só o nome, para não confundir com o novo sistema "Gestor de Projeto".',
        como: 'Abra o sistema Painel Executivo e clique em "Quadro/Kanban" na barra lateral (mesma aba de antes). Quem libera o acesso continua sendo a diretoria, na aba "Usuários", item "Quadro/Kanban (no Painel)" dentro de "Gerencial".'
      }
    ]
  },
  {
    versao: '4.0',
    data: '08/06/2026',
    titulo: 'Novo sistema: Manutenção',
    resumo: 'Entrou no SMERP o sistema de Manutenção, dentro do setor "Fábrica / Produção" (ao lado do Hora a Hora e do Gestor de Sobras). Ele cuida das máquinas e do trabalho de manutenção: abrir chamados (ordens de serviço) quando uma máquina dá problema, acompanhar até o conserto, programar manutenções preventivas, controlar o estoque de peças e guardar os manuais/documentos de cada máquina. Aparece só para quem a diretoria liberar na aba "Usuários", e o que cada um pode fazer depende do papel: Administrador, Manutenção ou Produção.',
    mudancas: [
      {
        app: 'Manutenção',
        o_que: 'Sistema completo de manutenção com: cadastro de máquinas (com status automático: ok, chamado aberto, parada), setores e técnicos; ordens de serviço (chamados) com descrição do problema, possível causa, diagnóstico, serviço executado e peças usadas; manutenções preventivas com checklist e agendamento; estoque de peças com entradas/saídas e aviso de estoque baixo; painel e indicadores; e documentos/manuais por máquina. O acesso de escrita depende do papel: Administrador e Manutenção editam tudo e fecham OS; Produção abre chamados e consulta.',
        como: 'No hub do ERP, abra o setor "Fábrica / Produção" e escolha "Manutenção" (só aparece se o seu acesso estiver liberado). Para abrir um chamado, vá em "Ordens de Serviço", descreva o problema e a máquina; quem é da manutenção registra o diagnóstico e fecha. Em "Preventivas" você agenda e marca como concluída com checklist. Em "Estoque" controla as peças (o sistema avisa quando uma peça fica abaixo do limite). Para liberar o acesso a alguém, a diretoria abre "Usuários" no SMERP, clica na pessoa e marca, em "Manutenção", o papel desejado (Administrador, Manutenção ou Produção).'
      }
    ]
  },
  {
    versao: '3.3',
    data: '05/06/2026',
    titulo: 'Projetos: tarefas recorrentes com prazo do mês e alerta',
    resumo: 'No Gerenciador de Projetos, agora um card pode ser marcado como "recorrente": você escolhe o dia do mês que é o prazo máximo e quantos dias antes quer ser avisado. Quando chega perto (ou passou) e a tarefa ainda não foi concluída no mês, o card sobe para o topo da coluna, fica com a borda vermelha e aparece no sininho avisando. Ao marcar "Concluir este mês", o alerta some até o próximo mês, quando reativa sozinho.',
    mudancas: [
      {
        app: 'Gerenciador de Projetos (Gerencial)',
        o_que: 'Tarefa recorrente no card: um interruptor "Tarefa recorrente (todo mês)" com o "Dia do prazo" (1 a 31) e "Avisar antes (dias)". Dentro da janela de aviso (ou se já venceu) e não concluída no mês, o card sobe ao topo da coluna com a borda vermelha e um selo de prazo, e entra no sininho do topo. Botão "Concluir este mês" limpa o alerta até o próximo mês. Todos os membros do projeto enxergam o alerta.',
        como: 'Abra um card, ligue "Tarefa recorrente (todo mês)", informe o dia do prazo e quantos dias antes quer o aviso. Quando faltar esse tanto de dias, o card vai pro topo com borda vermelha e aparece no sininho (clique no aviso para abrir o card). Ao fazer a tarefa, abra o card e clique em "Concluir este mês" — ele sai do vermelho e volta a avisar só no mês seguinte. Se precisar, use "Reabrir" para voltar a cobrar no mesmo mês.'
      }
    ]
  },
  {
    versao: '3.2',
    data: '05/06/2026',
    titulo: 'Novo: Gerenciador de Projetos (Kanban) no Gerencial',
    resumo: 'O sistema Gerencial ganhou a aba "Projetos", um quadro estilo Trello para tocar projetos dentro do próprio ERP. Cada pessoa cria seus projetos, monta as colunas, cria cards e arrasta de uma coluna para outra. Dentro do card dá para colocar descrição, responsável, prazo, etiquetas coloridas, checklist, comentários e anexar arquivos. Nos comentários dá para mencionar alguém com @ — e a pessoa mencionada recebe um aviso no sininho do topo. Cada projeto tem membros: o dono adiciona quem quiser, e só os membros (e a diretoria) enxergam aquele projeto. A diretoria libera o acesso na aba "Usuários".',
    mudancas: [
      {
        app: 'Gerenciador de Projetos (Gerencial)',
        o_que: 'Uma aba "Projetos" no sistema Gerencial com quadros Kanban: criar/excluir projetos, adicionar/renomear/remover colunas, criar cards e arrastá-los entre as colunas. No card: descrição, responsável, prazo, etiquetas, checklist, comentários e upload de anexos. Projetos são por membros (só membros e a diretoria veem); o dono define os membros. É preciso ter o acesso "Projetos" liberado.',
        como: 'Abra o sistema Gerencial e clique em "Projetos" na barra lateral (só aparece se o seu acesso estiver liberado). Use "Novo projeto" para criar um quadro; dentro dele, escreva o nome em "+ Adicionar coluna" para criar listas e "Adicionar card" para criar tarefas. Arraste os cards entre as colunas. Clique num card para abrir e definir responsável, prazo, etiquetas, checklist, comentários e anexar arquivos. No botão "Membros" (sendo dono) você adiciona quem participa. Para liberar o acesso a alguém, a diretoria abre "Usuários" no SMERP, clica na pessoa e marca, em "Gerencial", o item "Projetos (Gerenciador)".'
      },
      {
        app: 'Menções e avisos (Gerencial)',
        o_que: 'Nos comentários dos cards dá para mencionar uma pessoa do projeto digitando "@" e escolhendo o nome na lista. A pessoa mencionada recebe um aviso no sininho que apareceu no topo do Gerencial (com um número vermelho de não lidas). Só aparecem na lista de menção os membros daquele projeto.',
        como: 'Ao escrever um comentário no card, digite "@" e comece a escrever o nome — escolha a pessoa na listinha que abre. Ela vai ver um aviso no sininho (canto superior direito). Clicando no aviso, o projeto e o card abrem direto. Use "Marcar todas" para limpar os avisos.'
      }
    ]
  },
  {
    versao: '3.1',
    data: '05/06/2026',
    titulo: 'Usuários: editar o acesso não pede mais senha',
    resumo: 'Na aba "Usuários", ao clicar numa pessoa já cadastrada só para mudar os sistemas e papéis dela, o sistema pedia uma "senha provisória" sem necessidade (a senha só serve para criar gente nova). Agora, ao editar, o campo de senha some e dá para salvar as permissões direto.',
    mudancas: [
      {
        app: 'Usuários (SMERP)',
        o_que: 'O campo "Senha provisória" passa a aparecer só na criação de um usuário novo. Ao clicar numa pessoa que já existe para ajustar o acesso, o campo fica oculto e não é mais exigido para salvar.',
        como: 'Abra "Usuários", clique numa pessoa da lista, marque ou desmarque os sistemas e papéis e clique em "Salvar permissões" — sem precisar digitar senha nenhuma. Para criar alguém do zero, use "+ Novo usuário", onde a senha continua sendo pedida normalmente.'
      }
    ]
  },
  {
    versao: '3.0',
    data: '05/06/2026',
    titulo: 'Novo sistema: Gestor de Sobras',
    resumo: 'Entrou no SMERP o Gestor de Sobras, dentro do setor "Fábrica / Produção" (ao lado do Hora a Hora). Ele controla as sobras de produção por setor (Metalurgia, Solda, Pintura, Montagem) e por local, com entradas e saídas que atualizam o estoque na hora. Aparece só para quem a diretoria liberar na aba "Usuários".',
    mudancas: [
      {
        app: 'Gestor de Sobras (novo)',
        o_que: 'Um sistema novo para controlar as sobras/retalhos de produção: cadastro de itens (com foto), cadastro de funcionários, lançamento de entradas e saídas por setor e por local, e um painel com o estoque atual. Na saída, o número da OP é obrigatório. Usa o mesmo login do SMERP (login único) e, por dentro, traz o botão "Voltar ao ERP".',
        como: 'Na tela inicial, abra o setor "Fábrica / Produção" e toque em "Gestor de Sobras" (só aparece se o seu acesso estiver liberado). Lá dentro: use "Cadastro de Itens" para criar os itens, "Funcionários" para as pessoas, "Estoque" para ver o que há disponível, e registre entradas/saídas — o estoque soma ou dá baixa sozinho. Para liberar alguém, a diretoria abre a aba "Usuários" do SMERP, clica na pessoa e marca "Gestor de Sobras".'
      }
    ]
  },
  {
    versao: '2.9',
    data: '05/06/2026',
    titulo: 'Visão "Simplificado": todos os sistemas abertos de uma vez',
    resumo: 'Na tela inicial do SMERP, um novo botão "Simplificado" no rodapé da barra lateral (logo acima do seu nome) abre todos os setores ao mesmo tempo, mostrando só o nome de cada sistema — sem precisar clicar setor por setor. É como enxergar tudo aberto numa olhada só. A sua escolha fica guardada para a próxima vez.',
    mudancas: [
      {
        app: 'Tela inicial (SMERP)',
        o_que: 'Um botão "Simplificado" no rodapé da barra lateral, perto do seu nome. Quando ligado, todos os cards de setor ficam abertos de uma vez e cada sistema aparece só com o nome (sem a descrição). Quando desligado, volta ao normal: cada setor abre quando você clica nele.',
        como: 'Na barra lateral, embaixo (ao lado do "Solução Móveis"), toque no botão "Simplificado" para ligar — na hora os setores abrem todos e você vê a lista completa de sistemas só com o nome; toque em qualquer um para entrar. Toque de novo para desligar e voltar a abrir um setor por vez. A sua escolha fica guardada para a próxima vez que você entrar.'
      }
    ]
  },
  {
    versao: '2.8',
    data: '05/06/2026',
    titulo: 'Tela inicial do SMERP repaginada para o celular',
    resumo: 'No celular, a tela inicial ganhou um menu ☰ no topo que abre uma gaveta lateral com tudo: Início, Atualizações, Solicitações, Usuários, seus sistemas e Sair. Antes os atalhos ficavam espremidos numa fileira e alguns botões nem apareciam no celular. No computador continua igual.',
    mudancas: [
      {
        app: 'Tela inicial (SMERP)',
        o_que: 'Menu de navegação próprio para celular: um botão ☰ no canto superior esquerdo abre uma gaveta com todos os atalhos (Início, Atualizações, Solicitações — com o aviso vermelho —, Usuários quando você tem acesso, a lista dos seus sistemas e o botão Sair). Os cards de setor passam a ocupar a tela inteira.',
        como: 'No celular, toque no ☰ no topo para abrir o menu; toque em qualquer item para ir até ele (a gaveta fecha sozinha) ou toque fora dela para fechar. Quando houver novidade em Solicitações, aparece um pontinho vermelho no ☰. Para escolher um sistema, você também pode tocar direto no card do setor, que abre a lista.'
      }
    ]
  },
  {
    versao: '2.7',
    data: '05/06/2026',
    titulo: 'Agora também dá para instalar o SMERP no iPhone',
    resumo: 'Além do Android, o SMERP pode ser adicionado à tela inicial do iPhone e abrir em tela cheia, como um aplicativo. No iPhone a instalação é manual, feita pelo Safari.',
    mudancas: [
      {
        app: 'Tela inicial (SMERP)',
        o_que: 'O atalho do SMERP no iPhone passa a abrir em tela cheia (sem a barra do Safari), com o ícone do "S" e o nome "SMERP". É o mesmo sistema, com o mesmo login — só a aparência fica de aplicativo.',
        como: 'No iPhone, abra o SMERP no Safari (precisa ser o Safari), toque no botão Compartilhar (o quadrado com a seta para cima, embaixo) e escolha "Adicionar à Tela de Início". O ícone aparece na tela do celular; toque nele para entrar direto, em tela cheia.'
      }
    ]
  },
  {
    versao: '2.6',
    data: '05/06/2026',
    titulo: 'Compras: lista de solicitações mais limpa no celular',
    resumo: 'No celular, a lista de solicitações do Compras passa a mostrar só as colunas essenciais (Número, Descrição, Status e Ações), sem precisar arrastar a tabela para o lado. No computador continua com todas as colunas.',
    mudancas: [
      {
        app: 'Compras (SC Manager)',
        o_que: 'A tabela de solicitações se adapta ao celular: em telas pequenas aparecem apenas Número, Descrição, Status e Ações; as demais colunas (abertura, item, setor, solicitante, prioridade) ficam visíveis no computador. A seleção em massa e o "Exportar" continuam no computador.',
        como: 'No celular, abra "Solicitações": a lista mostra o essencial sem rolagem para os lados. Toque no número da solicitação para ver todos os detalhes na tela de detalhe. No computador, nada muda — todas as colunas continuam aparecendo.'
      }
    ]
  },
  {
    versao: '2.5',
    data: '05/06/2026',
    titulo: 'Hora a Hora: apontamento do líder mais confortável no celular',
    resumo: 'No Hora a Hora, as caixas de seleção de Área e Máquina passam a ocupar a largura inteira da tela no celular, em vez de ficarem estreitas com espaço vazio ao lado. No computador continua igual.',
    mudancas: [
      {
        app: 'Hora a Hora (Produção)',
        o_que: 'Os seletores de Área (na tela de apontamento do líder) e de Área/Máquina (no Dashboard da área) agora preenchem a linha no celular, ficando mais fáceis de tocar e ler.',
        como: 'No celular, abra o Hora a Hora como líder: na tela de apontamento, o seletor de Área aparece ocupando a linha toda; no Dashboard da Área, os filtros de Área e Máquina também. Nada muda na forma de usar — só fica mais confortável de operar com o dedo.'
      }
    ]
  },
  {
    versao: '2.4',
    data: '05/06/2026',
    titulo: 'BIP: criar carregamento ficou mais confortável no celular',
    resumo: 'No modo celular do BIP (Apontamento), o formulário de "Novo carregamento" e a tela de edição ganharam um layout mais espaçado: os campos de produto deixam de ficar espremidos numa única linha em telas pequenas. No computador continua igual.',
    mudancas: [
      {
        app: 'BIP (Expedição)',
        o_que: 'A linha de produtos (Tipo de Pacote, Pacotes, Unidades por pacote e o botão de excluir) agora se reorganiza no celular: cada campo ganha mais espaço, ficando mais fácil de tocar e preencher. Vale para criar e para editar um carregamento.',
        como: 'No celular, abra o BIP em modo Apontamento, toque em "Novo carregamento" (ou edite um existente) e adicione produtos: os campos aparecem em linhas mais largas, sem aperto. A forma de usar é a mesma — só ficou mais confortável.'
      }
    ]
  },
  {
    versao: '2.3',
    data: '05/06/2026',
    titulo: 'Instale o SMERP no celular (Android), com cara de aplicativo',
    resumo: 'Agora dá para adicionar o SMERP à tela inicial do celular e abrir como se fosse um aplicativo — em tela cheia, com o ícone do "S". Nada muda no computador; é um extra para quem usa pelo celular Android.',
    mudancas: [
      {
        app: 'Tela inicial (SMERP)',
        o_que: 'O SMERP virou um "app instalável" (PWA): pelo celular Android você cria um atalho na tela inicial que abre em tela cheia, sem a barra do navegador, e carrega mais rápido. Continua sendo o mesmo sistema, com o mesmo login.',
        como: 'No celular, abra o SMERP pelo Google Chrome. Toque no menu (os três pontinhos no canto) e escolha "Instalar aplicativo" (ou aceite o aviso "Adicionar à tela inicial" quando ele aparecer). Pronto: o ícone do "S" fica na tela do celular, junto dos outros apps. Toque nele para entrar direto. Não precisa baixar nada de loja.'
      }
    ]
  },
  {
    versao: '2.2',
    data: '04/06/2026',
    titulo: 'Seja avisado(a) no WhatsApp quando sua solicitação for resolvida',
    resumo: 'Ao abrir uma solicitação, agora você pode deixar seu número de WhatsApp (é opcional). Quando o desenvolvedor marca seu pedido como "Feito" ou "Não feito", chega uma mensagem no seu WhatsApp avisando — além do número vermelho que já aparece no botão "Solicitações".',
    mudancas: [
      {
        app: 'Tela inicial (SMERP)',
        o_que: 'Campo "WhatsApp (opcional)" no formulário de abrir solicitação. Preenchendo, você recebe uma mensagem no WhatsApp quando o pedido for concluído ("Feito") ou recusado ("Não feito"), com a resposta do desenvolvedor quando houver. O número fica lembrado e já vem preenchido no próximo pedido.',
        como: 'Abra "Solicitações", preencha tipo, urgência, título e descrição e, se quiser ser avisado(a), escreva seu WhatsApp com DDD (ex.: 54 9 9999-9999). Clique em "Enviar solicitação". Quando o desenvolvedor resolver o chamado, você recebe a mensagem no WhatsApp. Deixar o campo em branco mantém tudo como antes (só o aviso dentro do sistema).'
      }
    ]
  },
  {
    versao: '2.1',
    data: '04/06/2026',
    titulo: 'Nova aba "Solicitações" — peça melhorias e relate problemas ao desenvolvedor',
    resumo: 'Qualquer pessoa logada pode abrir uma solicitação para o desenvolvedor — um "Desenvolvimento novo" ou uma "Manutenção do sistema" — escolhendo a urgência e acompanhando o andamento. Quando o pedido é concluído ou recusado, aparece um aviso (um número vermelho) no botão "Solicitações" para quem abriu.',
    mudancas: [
      {
        app: 'Tela inicial (SMERP)',
        o_que: 'Novo botão "Solicitações" na barra lateral, visível para todos. Permite abrir um pedido de "Desenvolvimento novo" ou de "Manutenção do sistema", com nível de urgência (Baixa, Média, Alta ou Urgente).',
        como: 'Clique em "Solicitações" na barra lateral, escolha o tipo e a urgência, escreva um título curto e a descrição, e clique em "Enviar solicitação". Seus pedidos ficam listados em "Minhas solicitações" com o status atual: Aberta, Em andamento, Feito ou Não feito.'
      },
      {
        app: 'Tela inicial (SMERP)',
        o_que: 'Aviso (número vermelho) no botão "Solicitações" quando algum pedido seu é concluído ou recusado pelo desenvolvedor.',
        como: 'Quando o desenvolvedor marca seu pedido como "Feito" ou "Não feito", aparece um número vermelho no botão "Solicitações". Abra a aba para ler a resposta do dev — ao abrir, o aviso some.'
      }
    ]
  },
  {
    versao: '2.0',
    data: '04/06/2026',
    titulo: 'Criar conta na tela de login + liberar acesso com um clique',
    resumo: 'Agora a própria pessoa pode se cadastrar na tela de entrada do SMERP (a conta nasce sem acesso a nada). Depois, na aba "Usuários", o administrador clica no nome da pessoa e marca os sistemas e o tipo de acesso dela.',
    mudancas: [
      {
        app: 'Tela de login (SMERP)',
        o_que: 'Botão "Criar conta" na tela de entrada: a pessoa se cadastra sozinha com nome, e-mail e senha. A conta é criada sem acesso a nenhum sistema — só depois o administrador libera.',
        como: 'Na tela de login, clique em "Criar conta", preencha nome, e-mail e senha (e confirme a senha) e clique em "Criar conta". Depois é só entrar normalmente; enquanto o acesso não for liberado, a tela mostra um aviso para procurar o administrador.'
      },
      {
        app: 'Tela inicial (SMERP)',
        o_que: 'Na aba "Usuários", a lista de pessoas ficou clicável. Quem ainda não tem acesso aparece marcado como "sem acesso".',
        como: 'Abra "Usuários", clique no nome da pessoa na lista da direita: o formulário abre o acesso atual dela. Marque/desmarque os sistemas e os papéis e clique em "Salvar permissões". Para voltar a cadastrar alguém novo, clique em "＋ Novo usuário".'
      }
    ]
  },
  {
    versao: '1.9',
    data: '04/06/2026',
    titulo: 'Compras: Exportar respeita as solicitações marcadas',
    resumo: 'Na lista de Solicitações do Compras, o botão "Exportar" agora gera a planilha apenas com as solicitações que você marcou. Sem nada marcado, ele continua exportando a lista inteira que está na tela.',
    mudancas: [
      {
        app: 'Compras',
        o_que: 'O botão "Exportar" da tela de Solicitações agora leva só as solicitações marcadas. Antes ele sempre baixava a lista toda, mesmo com itens selecionados.',
        como: 'Marque as solicitações que quer exportar na caixinha à esquerda de cada linha e clique em "Exportar" — o botão mostra a quantidade escolhida, ex.: "Exportar (3)". Para baixar a lista inteira, deixe tudo desmarcado e clique em "Exportar".'
      }
    ]
  },
  {
    versao: '1.8',
    data: '04/06/2026',
    titulo: 'Criação de usuários direto no ERP',
    resumo: 'A tela inicial do SMERP ganhou uma aba "Usuários" (visível só para a diretoria e o master) para cadastrar novas pessoas sem precisar mexer no banco: define nome, e-mail, senha e escolhe quais sistemas a pessoa vê — e o tipo de acesso dela em cada um.',
    mudancas: [
      {
        app: 'Tela inicial (SMERP)',
        o_que: 'Nova aba "Usuários" na barra lateral, que aparece apenas para quem tem perfil de Diretoria no Gerencial (ou o usuário master). Quem não tem essa permissão não vê a aba.',
        como: 'Entre no SMERP com um usuário da diretoria/master e clique em "Usuários" na barra lateral. Abre a tela de cadastro com a lista de quem já existe ao lado.'
      },
      {
        app: 'Tela inicial (SMERP)',
        o_que: 'Cadastro de pessoa com nome, e-mail e senha provisória (com botão para gerar uma senha forte e para mostrar/ocultar o que foi digitado).',
        como: 'Preencha nome e e-mail, digite a senha (ou clique em "Gerar") e repasse-a para a pessoa — ela pode trocar depois. Clique em "Criar usuário" para concluir.'
      },
      {
        app: 'Tela inicial (SMERP)',
        o_que: 'Escolha de quais sistemas a pessoa vai enxergar e qual o tipo de acesso dela em cada um (ex.: em Compras, se é Administrador, Aprovador, Comprador, Solicitante ou Visualizador; no Gerencial, quais áreas ela vê).',
        como: 'Na seção "Sistemas e tipo de acesso", marque cada sistema que a pessoa vai usar e selecione os papéis dela ali. Só os sistemas marcados são liberados; o login já entra com esses acessos.'
      }
    ]
  },
  {
    versao: '1.7',
    data: '04/06/2026',
    titulo: 'Bip: relatório Gerencial do dia + data e ordenação nos cards',
    resumo: 'O Bip (Desktop) ganhou uma aba Gerencial para ver e imprimir o relatório de separação por período, com início, fim e quebra por operador. Os cards de carregamento agora mostram a data e dá para ordenar a lista.',
    mudancas: [
      {
        app: 'Bip (Expedição)',
        o_que: 'Nova aba "Gerencial" (no modo Desktop) com o relatório de separação por período: total de carregamentos, pacotes bipados, horário de início e fim da separação, duração e quanto cada operador bipou.',
        como: 'No menu lateral do Bip, clique em "Gerencial", escolha o período (De / Até) e veja o resumo na tela. Clique em "Imprimir" para gerar o relatório para impressão.'
      },
      {
        app: 'Bip (Expedição)',
        o_que: 'O relatório Gerencial detalha os produtos: um resumo consolidado (cada produto com total de pacotes e unidades no período) e o detalhamento item a item de cada carregamento.',
        como: 'Na aba Gerencial, o consolidado por produto aparece junto do relatório. Para ver/imprimir o item a item por carregamento, mantenha marcada a opção "Detalhar itens por carregamento" (desmarque para um relatório mais enxuto).'
      },
      {
        app: 'Bip (Expedição)',
        o_que: 'Os cards de carregamento agora mostram a data do carregamento, e a lista pode ser ordenada por data ou por quantidade.',
        como: 'Na tela de Carregamentos, use o seletor "Ordenar" (Data mais recentes/antigos ou Quantidade maior/menor). A data aparece em destaque em cada card.'
      }
    ]
  },
  {
    versao: '1.6',
    data: '04/06/2026',
    titulo: 'Bip mais rápido e com modo Celular para apontar',
    resumo: 'O Bip (Expedição) ficou bem mais rápido para abrir e agora tem dois jeitos de entrar: um modo Celular enxuto, feito para quem está bipando no chão de fábrica, e o modo Desktop completo para a gestão.',
    mudancas: [
      {
        app: 'Tela inicial (SMERP)',
        o_que: 'O cartão de Expedição / Logística agora oferece duas opções de Bip: "BIP — Apontamento (Celular)" e "BIP — Gestão (Desktop)".',
        como: 'Na tela inicial, abra o cartão "Expedição / Logística" e escolha: "Apontamento (Celular)" para criar e bipar carregamentos numa tela leve e rápida no celular, ou "Gestão (Desktop)" para a visão completa com relatórios e administração.'
      },
      {
        app: 'Bip (Expedição)',
        o_que: 'Novo modo Celular: tela enxuta só com o essencial do apontamento — criar carregamento e bipar — sem o peso das telas de gestão, para não travar quem está conferindo.',
        como: 'Entre pelo "BIP — Apontamento (Celular)". Toque em "Novo carregamento" para abrir um pedido ou toque num carregamento da lista para começar a bipar. Para ver relatórios e cadastros, use o modo Gestão (Desktop).'
      },
      {
        app: 'Bip (Expedição)',
        o_que: 'Abertura muito mais rápida: a tela de carregamentos e a abertura de cada pedido carregam bem mais ágeis, e as fotos agora aparecem como miniaturas leves em vez de baixar a imagem cheia.',
        como: 'Não precisa fazer nada — já está mais rápido. As fotos novas são otimizadas automaticamente ao enviar; toque numa foto para ver em tamanho cheio.'
      },
      {
        app: 'Bip (Expedição)',
        o_que: 'Apagar carregamento criado errado direto no modo Celular.',
        como: 'No "BIP — Apontamento (Celular)", cada carregamento da lista tem o ícone de lixeira: toque nele e confirme para apagar (o pedido e os bipes são removidos). No modo Desktop, use o botão "Cancelar" do carregamento.'
      }
    ]
  },
  {
    versao: '1.5',
    data: '03/06/2026',
    titulo: 'Painel Executivo: mais indicadores e monte do seu jeito',
    resumo: 'O Painel Gerencial ficou bem mais completo — muitos novos indicadores de Produção (Hora a Hora) e de Compras — e agora você monta a tela arrastando e redimensionando cada gráfico como quiser.',
    mudancas: [
      {
        app: 'Painel Executivo',
        o_que: 'Produção (Hora a Hora) agora traz: meta × realizado por máquina e por setor, produção por área, o heatmap de produção por hora (máquina × hora, com cores), produção por colaborador, funcionário do mês e desvios de qualidade (contagem, peso e tendência).',
        como: 'Abra o Painel Executivo; em "Editar layout" → "Adicionar", inclua os gráficos de Produção que quiser. O heatmap tem um seletor de dia próprio.'
      },
      {
        app: 'Painel Executivo',
        o_que: 'Compras ganhou: economia SAVE por mês, tempos médios de ciclo (abertura→aprovação→compra→chegada), top itens por gasto, itens para recomprar, solicitações por status e por setor, taxa de rejeição e conformidade dos fornecedores (Q1–Q4).',
        como: 'No painel, use "Adicionar" para incluir esses indicadores. O período escolhido no topo vale para todos de uma vez.'
      },
      {
        app: 'Painel Executivo',
        o_que: 'Personalização de verdade: monte o painel arrastando os gráficos e mudando o tamanho de cada um.',
        como: 'Clique em "Editar layout": arraste pela alça (⋮⋮) para mover, puxe o canto inferior direito para redimensionar, remova no ✕ e adicione novos pelo botão "Adicionar". Clique em "Salvar" — fica guardado para os próximos acessos.'
      },
      {
        app: 'Tela inicial (SMERP)',
        o_que: 'Cartões de setor mais limpos: removemos o texto "1 sistema disponível" embaixo do nome, deixando só o título do setor.',
        como: 'Não precisa fazer nada — os cartões (Administrativo, Fábrica / Produção, Expedição / Logística, Gerencial / Diretoria) já aparecem mais enxutos. É só clicar para abrir os sistemas do setor.'
      }
    ]
  },
  {
    versao: '1.4',
    data: '03/06/2026',
    titulo: 'Novo: Painel Executivo (Gerencial / Diretoria)',
    resumo: 'Um novo sistema reúne, numa tela só, os principais números de Compras, Produção (Hora a Hora) e Expedição (Bip). Cada gerente vê a sua área; a diretoria vê tudo. Dá para escolher o período e montar o painel do seu jeito.',
    mudancas: [
      {
        app: 'Tela inicial (SMERP)',
        o_que: 'Tela inicial reformulada: um menu lateral lista direto os seus sistemas e, no centro, os setores ficam organizados em cartões. Mais limpa, rápida e fácil de usar no celular.',
        como: 'Ao entrar, clique no cartão do setor (ex.: Administrativo) para abrir os sistemas daquele setor e escolher qual usar. Para ir direto, use o atalho do sistema no menu à esquerda. No celular, esse menu aparece no topo.'
      },
      {
        app: 'Painel Executivo',
        o_que: 'Novo card "Gerencial / Diretoria" na tela inicial do SMERP, que abre o Painel Executivo com os indicadores consolidados dos sistemas.',
        como: 'Na tela inicial, clique no card "Gerencial / Diretoria" e depois em "Painel Executivo". O card só aparece para quem tem acesso liberado pela diretoria.'
      },
      {
        app: 'Painel Executivo',
        o_que: 'Visão consolidada: valor comprado e solicitações pendentes (Compras), produção x meta (Hora a Hora) e carregamentos por status (Bip), com cartões de destaque e gráficos.',
        como: 'Ao abrir o painel, os números aparecem no topo e os gráficos abaixo. Use o seletor de período (Hoje, 7 dias, 30 dias, Mês, Trimestre ou Personalizado) no canto superior para mudar a janela de tempo de tudo de uma vez.'
      },
      {
        app: 'Painel Executivo',
        o_que: 'Acesso por área: o gerente de cada setor vê apenas os indicadores da sua área; a diretoria vê os três sistemas.',
        como: 'Não precisa fazer nada — o painel já mostra só o que é da sua alçada. O menu lateral (Compras, Produção, Expedição) também só lista as áreas que você pode ver.'
      },
      {
        app: 'Painel Executivo',
        o_que: 'Painel personalizável: cada pessoa monta a tela do seu jeito (veja a v1.5 para arrastar e redimensionar).',
        como: 'Use "Editar layout" para escolher, mover e dimensionar os gráficos. Clique em "Salvar" — sua configuração fica guardada para os próximos acessos.'
      }
    ]
  },
  {
    versao: '1.3',
    data: '03/06/2026',
    titulo: 'Visual unificado: a mesma cara em todos os sistemas',
    resumo: 'Compras, Produção Hora a Hora e Expedição agora têm a MESMA barra lateral, as mesmas cores e a mesma fonte. Ao trocar de um sistema para outro, parece que você nunca saiu do lugar.',
    mudancas: [
      {
        app: 'Todos os sistemas',
        o_que: 'Agora todos os sistemas têm a MESMA barra lateral à esquerda, sempre no mesmo lugar. Antes cada um colocava o menu num canto diferente — um no topo, outro na lateral.',
        como: 'O menu fica sempre à esquerda. Clique no botão de recolher (ao lado do título, no topo) para encolher a barra e ganhar espaço na tela — ou use o atalho Ctrl + B. No celular, a barra vira uma gaveta que abre por cima.',
        antes: 'assets/updates/v1-3/menu-antes.jpg',
        depois: 'assets/updates/v1-3/menu-depois.png'
      },
      {
        app: 'Todos os sistemas',
        o_que: 'Mesma identidade visual em tudo: a mesma cor (laranja), a mesma fonte e o mesmo estilo de botões, caixas e cantos arredondados.',
        como: 'Não precisa fazer nada — é automático. A mudança aparece sozinha ao abrir cada sistema.'
      },
      {
        app: 'Todos os sistemas',
        o_que: 'O botão "Sair" foi retirado da barra lateral dos sistemas, para evitar saída acidental.',
        como: 'Para sair, use "Voltar ao ERP" no rodapé da barra lateral e então o botão "Sair" aqui no SMERP.'
      }
    ]
  },
  {
    versao: '1.2',
    data: '03/06/2026',
    titulo: 'Compras: Avaliação de Fornecedores (ISO 9001)',
    mudancas: [
      {
        o_que: 'Nova aba "Avaliações" no sistema de Compras para avaliar o fornecedor no ato da entrega, conforme o Procedimento P-04.',
        como: 'No menu do Compras, clique em "Avaliações" e depois em "Nova avaliação". Preencha fornecedor, NF e seu nome, responda as 4 perguntas (Sim/Não) e, quando marcar "Não", informe o detalhe (dias de atraso, % faltante ou nº de quesitos). A nota e a classificação (Ótimo/Bom/Regular/Insuficiente) são calculadas sozinhas.'
      },
      {
        o_que: 'Ao concluir, o sistema gera o formulário em PDF (igual ao modelo), baixa automaticamente e guarda no sistema com o nome de quem avaliou.',
        como: 'Clique em "Concluir avaliação": o PDF baixa na hora. Depois você pode reabrir a avaliação para baixar de novo ou excluir, caso tenha preenchido errado.'
      },
      {
        o_que: 'A avaliação fica ligada à entrega: dá para ver quem avaliou cada recebimento.',
        como: 'Na solicitação que já chegou, aparece o botão "Avaliar fornecedor" e, depois de avaliada, o selo "Avaliada" com a nota. A aba "Avaliações" ainda mostra as entregas que faltam avaliar, filtros e exportação em CSV.'
      }
    ]
  },
  {
    versao: '1.1',
    data: '02/06/2026',
    titulo: 'Login único e nova tela inicial',
    mudancas: [
      {
        o_que: 'Agora é um login só para todos os sistemas, pelo SMERP.',
        como: 'Acesse o SMERP e entre com seu e-mail e senha. Aparecem apenas os setores e sistemas que são seus.'
      },
      {
        o_que: 'Tela inicial nova, com cards por setor.',
        como: 'Clique em "Acessar" no setor que você quer e escolha o módulo na listinha que abre dentro do card. O sistema abre na mesma aba.'
      },
      {
        o_que: 'Notas de Atualização (esta tela).',
        como: 'Clique em "Novidades" no topo sempre que quiser ver o que mudou em cada atualização.'
      }
    ]
  },
  {
    versao: '1.0',
    data: '02/06/2026',
    titulo: 'Lançamento do SMERP',
    mudancas: [
      {
        o_que: 'Portal central que reúne os sistemas da Solução Móveis num lugar só.',
        como: 'Você entra pelo SMERP e acessa os módulos que tem permissão, sem precisar de vários logins.'
      }
    ]
  }
];
