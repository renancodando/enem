// Questões autorais de Geografia — inéditas, no estilo do Enem. RNCWEB
const q = (d) => ({ area: 'humanas', disciplina: 'geografia', autoral: true, ...d });

export default [
  q({ id: 'ge-001', topico: 'ge-cartografia', aula: 'ge-cartografia', habilidade: 'CH-H6', dificuldade: 2,
    enunciado: `Em muitos mapas-múndi escolares, a Groenlândia aparece com tamanho semelhante ao da África, embora a área africana seja cerca de 14 vezes maior.

Essa distorção é característica da projeção`,
    alternativas: ['de Peters, que preserva as áreas.', 'de Mercator, que preserva os ângulos e exagera as áreas nas altas latitudes.', 'azimutal, que só representa o Equador.', 'de Peters, que exagera as áreas próximas ao Equador.', 'cônica, que não apresenta distorções.'], correta: 1,
    resolucao: `A projeção de **Mercator** é conforme (mantém ângulos), mas aumenta muito as áreas próximas aos polos.`,
    porQue: ['Peters preserva áreas, então não teria essa distorção.', 'Correta.', 'A azimutal é centrada em um ponto, frequentemente um polo.', 'Peters não exagera áreas; distorce formas.', 'Toda projeção apresenta alguma distorção.'] }),
  q({ id: 'ge-002', topico: 'ge-cartografia', aula: 'ge-cartografia', habilidade: 'CH-H6', dificuldade: 2,
    enunciado: `Uma transmissão ao vivo começa às 20 h em uma cidade localizada no fuso de 45° O. Um estudante assiste de uma cidade no fuso de 75° O.

Considerando apenas os fusos teóricos, a transmissão começará, para esse estudante, às`,
    alternativas: ['18 h', '22 h', '20 h', '17 h', '23 h'], correta: 0,
    resolucao: `Diferença: 30° = 2 fusos. A cidade do estudante está mais a **oeste**, então a hora é menor: 20 − 2 = **18 h**.`,
    porQue: ['Correta.', 'Somou as horas, como se estivesse a leste.', 'Ignorou a diferença de fuso.', 'Considerou 3 fusos de diferença.', 'Somou 3 horas.'] }),
  q({ id: 'ge-003', topico: 'ge-climatologia', aula: 'ge-climatologia', habilidade: 'CH-H27', dificuldade: 2,
    enunciado: `Um climograma de uma cidade brasileira mostra temperaturas médias altas o ano inteiro (entre 24 °C e 27 °C), chuvas concentradas entre outubro e março e um período de seca bem marcado entre maio e setembro.

Esse padrão corresponde ao clima`,
    alternativas: ['equatorial, chuvoso o ano todo.', 'tropical, com verão chuvoso e inverno seco.', 'subtropical, com chuvas bem distribuídas e invernos frios.', 'semiárido, com chuvas escassas o ano todo.', 'tropical de altitude, com temperaturas abaixo de 18 °C.'], correta: 1,
    resolucao: `Temperaturas elevadas e estações chuvosa (verão) e seca (inverno) bem definidas caracterizam o **clima tropical**, típico do Brasil Central.`,
    porQue: ['O equatorial não tem estação seca marcada.', 'Correta.', 'O subtropical tem invernos frios e chuva bem distribuída.', 'O semiárido tem chuvas escassas e irregulares, não seis meses chuvosos.', 'As temperaturas citadas são altas.'] }),
  q({ id: 'ge-004', topico: 'ge-climatologia', aula: 'ge-climatologia', habilidade: 'CH-H27', dificuldade: 2,
    enunciado: `Em dias frios de inverno, moradores de grandes cidades percebem uma camada acinzentada de poluição perto do solo, especialmente pela manhã, associada a aumento de problemas respiratórios.

O fenômeno atmosférico que favorece essa concentração de poluentes é a`,
    alternativas: ['ilha de calor, que dispersa os poluentes para o alto.', 'inversão térmica, em que o ar frio fica retido junto ao solo sob uma camada de ar mais quente.', 'chuva ácida, que forma a camada cinza.', 'brisa marítima, que traz poluentes do oceano.', 'El Niño, que resfria as cidades.'], correta: 1,
    resolucao: `Na **inversão térmica**, o ar frio e denso fica preso perto do solo, dificultando a subida e a dispersão dos poluentes.`,
    porQue: ['A ilha de calor não explica a camada retida no inverno.', 'Correta.', 'Chuva ácida é outro fenômeno.', 'A brisa marítima não explica o fenômeno.', 'El Niño é um fenômeno oceânico-atmosférico de escala global.'] }),
  q({ id: 'ge-005', topico: 'ge-urbanizacao', aula: 'ge-urbanizacao', habilidade: 'CH-H19', dificuldade: 1,
    enunciado: `Entre as décadas de 1950 e 1980, milhões de brasileiros deixaram o campo em direção às grandes cidades, especialmente do Sudeste.

Entre os fatores que explicam esse movimento estão`,
    alternativas: ['a reforma agrária ampla e a diminuição da industrialização.', 'a industrialização urbana e a mecanização e concentração de terras no campo.', 'o fim das cidades industriais e a valorização do trabalho rural.', 'a proibição do trabalho assalariado nas cidades.', 'a redução da população urbana no período.'], correta: 1,
    resolucao: `A **industrialização** atraiu trabalhadores para as cidades, enquanto a **modernização do campo** e a concentração fundiária os expulsaram: o êxodo rural.`,
    porQue: ['Não houve reforma agrária ampla, e a indústria cresceu.', 'Correta.', 'As cidades industriais cresceram.', 'O trabalho assalariado urbano se expandiu.', 'A população urbana aumentou.'] }),
  q({ id: 'ge-006', topico: 'ge-urbanizacao', aula: 'ge-urbanizacao', habilidade: 'CH-H27', dificuldade: 2,
    enunciado: `Em grandes cidades brasileiras, chuvas fortes provocam alagamentos frequentes em avenidas construídas sobre antigas várzeas de rios canalizados.

Uma medida que atua sobre a causa do problema é`,
    alternativas: ['ampliar a pavimentação de áreas verdes.', 'aumentar áreas permeáveis e criar parques lineares e reservatórios de retenção.', 'canalizar todos os córregos restantes em galerias fechadas.', 'proibir a circulação de pedestres nas avenidas.', 'substituir o asfalto por concreto.'], correta: 1,
    resolucao: `Alagamentos decorrem da **impermeabilização** e da ocupação das várzeas. Aumentar áreas permeáveis, parques lineares e reservatórios ajuda a reter e infiltrar a água.`,
    porQue: ['Pavimentar aumenta a impermeabilização.', 'Correta.', 'Canalizar mais acelera o escoamento e transfere o problema.', 'Não atua sobre a causa.', 'Concreto também é impermeável.'] })
];
