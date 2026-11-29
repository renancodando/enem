// Questões autorais de História — inéditas, no estilo do Enem. RNCWEB
const q = (d) => ({ area: 'humanas', disciplina: 'historia', autoral: true, ...d });

export default [
  q({ id: 'hi-001', topico: 'hi-colonia', aula: 'hi-colonia', habilidade: 'CH-H18', dificuldade: 1,
    enunciado: `Durante boa parte do período colonial, a produção do Nordeste açucareiro era organizada em grandes propriedades dedicadas a um único produto voltado ao mercado europeu, com uso de mão de obra escravizada.

Essa organização produtiva corresponde ao modelo de`,
    alternativas: ['agricultura familiar voltada ao mercado interno.', 'plantation: latifúndio, monocultura de exportação e trabalho escravo.', 'manufatura urbana baseada em trabalho assalariado.', 'economia de subsistência indígena.', 'cooperativas de pequenos produtores livres.'], correta: 1,
    resolucao: `O tripé latifúndio + monocultura de exportação + trabalho escravizado caracteriza o sistema de **plantation**, base da economia açucareira.`,
    porQue: ['A produção era em grandes propriedades e voltada à exportação.', 'Correta.', 'A produção era rural e escravista.', 'Descreve formas de produção indígenas, não o engenho.', 'Não havia cooperativas livres nesse modelo.'] }),
  q({ id: 'hi-002', topico: 'hi-colonia', aula: 'hi-colonia', habilidade: 'CH-H22', dificuldade: 2,
    enunciado: `“Os quilombos não foram apenas refúgios isolados: muitos mantinham comércio com vilas próximas, plantavam, criavam animais e organizavam formas próprias de governo.”

O trecho, de caráter historiográfico, contribui para`,
    alternativas: ['reforçar a ideia de que os escravizados aceitavam passivamente sua condição.', 'reconhecer os quilombos como formas organizadas de resistência e de construção de autonomia.', 'demonstrar que a escravidão foi branda no Brasil.', 'provar que os quilombos não tinham contato com a sociedade colonial.', 'mostrar que os quilombos foram criados pela Coroa portuguesa.'], correta: 1,
    resolucao: `O texto destaca a organização econômica e política dos quilombos, valorizando-os como **resistência ativa** e espaço de autonomia.`,
    porQue: ['O texto contraria a ideia de passividade.', 'Correta.', 'O texto não trata da suposta “brandura” da escravidão, mito já criticado pela historiografia.', 'O texto afirma o contrário: havia comércio com vilas.', 'Quilombos eram formados por pessoas que resistiam à escravidão.'] }),
  q({ id: 'hi-003', topico: 'hi-industrial', aula: 'hi-industrial', habilidade: 'CH-H16', dificuldade: 1,
    enunciado: `“Antes, o tecelão trabalhava em casa, no próprio ritmo, e conhecia todas as etapas da produção. Na fábrica, passou a executar uma única tarefa, durante horas, ao som do apito e no compasso da máquina.”

A mudança descrita está relacionada à`,
    alternativas: ['Revolução Industrial, que fragmentou e disciplinou o trabalho.', 'Revolução Francesa, que aboliu o trabalho assalariado.', 'economia feudal, baseada na servidão.', 'Reforma Protestante, que proibiu as fábricas.', 'globalização do século XXI, que criou o trabalho artesanal.'], correta: 0,
    resolucao: `A passagem do artesanato para a fábrica, com divisão de tarefas e controle do tempo, é marca da **Revolução Industrial**.`,
    porQue: ['Correta.', 'A Revolução Francesa não aboliu o trabalho assalariado.', 'O texto descreve fábricas, não servidão feudal.', 'A Reforma Protestante não tratou de fábricas.', 'O artesanato é anterior; o texto fala da sua substituição.'] }),
  q({ id: 'hi-004', topico: 'hi-industrial', aula: 'hi-industrial', habilidade: 'CH-H20', dificuldade: 2,
    enunciado: `No início do século XIX, grupos de trabalhadores ingleses invadiam fábricas e quebravam teares mecânicos, que consideravam responsáveis pelo desemprego e pela queda dos salários.

Comparando com debates atuais, essa reação histórica se assemelha às discussões sobre`,
    alternativas: ['a expansão da agricultura de subsistência.', 'os impactos da automação e da inteligência artificial sobre o emprego.', 'a criação das primeiras universidades europeias.', 'o fim das monarquias absolutistas.', 'a exploração de metais preciosos na América.'], correta: 1,
    resolucao: `O **ludismo** expressava o temor de que a tecnologia substituísse trabalhadores — tema que reaparece hoje nos debates sobre **automação e inteligência artificial**.`,
    porQue: ['Não há relação com agricultura de subsistência.', 'Correta.', 'Não há relação com universidades.', 'O tema é tecnologia e trabalho, não regimes políticos.', 'Não há relação com mineração colonial.'] }),
  q({ id: 'hi-005', topico: 'hi-vargas', aula: 'hi-vargas', habilidade: 'CH-H22', dificuldade: 2,
    enunciado: `Durante o governo de Getúlio Vargas, foram criados o salário mínimo e a Consolidação das Leis do Trabalho. Ao mesmo tempo, os sindicatos precisavam do reconhecimento do Ministério do Trabalho para funcionar.

Essa combinação revela que a política trabalhista do período`,
    alternativas: ['garantiu total autonomia aos sindicatos.', 'ampliou direitos e, simultaneamente, estabeleceu controle estatal sobre a organização dos trabalhadores.', 'eliminou todos os direitos dos trabalhadores urbanos.', 'foi conduzida pelos próprios sindicatos, sem participação do Estado.', 'restringiu-se aos trabalhadores rurais.'], correta: 1,
    resolucao: `A Era Vargas concedeu direitos (salário mínimo, CLT) e **atrelou os sindicatos ao Estado** — ampliação de direitos com controle.`,
    porQue: ['Os sindicatos dependiam do Estado.', 'Correta.', 'Houve ampliação de direitos.', 'O Estado conduziu e controlou a política.', 'A legislação beneficiou sobretudo trabalhadores urbanos.'] }),
  q({ id: 'hi-006', topico: 'hi-ditadura', aula: 'hi-ditadura', habilidade: 'CH-H24', dificuldade: 2,
    enunciado: `Em dezembro de 1968, o governo brasileiro editou um ato que permitia fechar o Congresso, cassar mandatos e suspender o habeas corpus para crimes considerados políticos, além de ampliar a censura.

O ato descrito e seu efeito sobre a cidadania são, respectivamente,`,
    alternativas: ['a Lei Áurea, que ampliou direitos civis.', 'o AI-5, que restringiu direitos civis e políticos.', 'a Constituição de 1988, que garantiu liberdades.', 'a Lei da Anistia, que libertou presos políticos.', 'o Plano Real, que controlou a inflação.'], correta: 1,
    resolucao: `O **AI-5** (1968) marcou o endurecimento da ditadura, **restringindo direitos civis e políticos**.`,
    porQue: ['A Lei Áurea é de 1888.', 'Correta.', 'A Constituição de 1988 é da redemocratização.', 'A Lei da Anistia é de 1979 e teve sentido oposto.', 'O Plano Real é de 1994 e é econômico.'] }),
  q({ id: 'hi-007', topico: 'hi-ditadura', aula: 'hi-ditadura', habilidade: 'CH-H13', dificuldade: 3,
    enunciado: `Em 1984, milhões de pessoas foram às ruas em diversas capitais exigindo eleições diretas para presidente. A emenda constitucional com essa proposta foi rejeitada no Congresso, e o presidente seguinte foi escolhido por um colégio eleitoral.

Apesar da derrota da emenda, o movimento é considerado importante porque`,
    alternativas: ['restabeleceu imediatamente o voto direto.', 'demonstrou a força da mobilização social na pressão pelo fim do regime e pela redemocratização.', 'levou ao fechamento do Congresso.', 'foi organizado pelos próprios militares para prolongar o regime.', 'impediu a promulgação da Constituição de 1988.'], correta: 1,
    resolucao: `As **Diretas Já** não aprovaram a emenda, mas mostraram a força da sociedade mobilizada e aceleraram a **transição democrática**.`,
    porQue: ['A emenda foi rejeitada; o voto direto para presidente voltou em 1989.', 'Correta.', 'Não houve fechamento do Congresso por causa do movimento.', 'Foi um movimento de oposição ao regime.', 'A Constituição de 1988 foi promulgada.'] })
];
