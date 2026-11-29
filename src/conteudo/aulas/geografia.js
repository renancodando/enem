// Aulas de Geografia — texto autoral. RNCWEB
import novas from './partes/geografia-2.js';
const base = { area: 'humanas', disciplina: 'geografia', revisao: { status: 'pendente' } };
const matriz = { texto: 'Inep — Matriz de Referência do Enem: Ciências Humanas e suas Tecnologias', url: 'https://download.inep.gov.br/download/enem/matriz_referencia.pdf' };
const ibge = { texto: 'IBGE Educa — conteúdos de geografia do Brasil', url: 'https://educa.ibge.gov.br' };

export default [
  {
    ...base, id: 'ge-cartografia', titulo: 'Cartografia: escalas, projeções, coordenadas e fusos', tituloCurto: 'Cartografia', topico: 'ge-cartografia', ordem: 1,
    duracaoMin: 50, nivel: 'básico', habilidades: ['CH-H6'], prerequisitos: ['mt-escalas'],
    resumoCurto: 'Como ler mapas sem cair em armadilhas: escala, projeções e suas distorções, latitude e longitude, fusos horários.',
    secoes: [
      { titulo: 'Todo mapa é uma escolha', texto: `
Mapa é uma **representação reduzida e simplificada** da superfície. Quem produz o mapa escolhe o que mostrar, a escala, a projeção e as cores — por isso mapas também comunicam visões de mundo.

**Escala** (ver aula de escalas): 1:1.000.000 significa que 1 cm no mapa equivale a 10 km. Escala **grande** (denominador pequeno) mostra pouca área com muito detalhe; escala **pequena**, muita área com pouco detalhe.
` },
      { titulo: 'Projeções: impossível achatar uma esfera sem distorcer', texto: `
- **Mercator (cilíndrica, conforme):** mantém os **ângulos** (útil para navegação), mas exagera as **áreas** perto dos polos — a Groenlândia parece do tamanho da África, que é cerca de 14 vezes maior.
- **Peters (equivalente):** mantém as **proporções de área**, mas deforma as formas; foi associada à crítica ao “eurocentrismo” da Mercator.
- **Azimutal (plana):** a partir de um ponto central; usada em mapas polares e no símbolo da ONU.

:::analogia
Tente achatar a casca de uma laranja sobre a mesa sem rasgar: ou ela estica em algumas partes, ou rasga. Cada projeção escolhe onde “esticar”.
:::
` },
      { titulo: 'Coordenadas e fusos horários', texto: `
- **Latitude:** distância angular em relação à **Linha do Equador** (0° a 90° N ou S).
- **Longitude:** distância angular em relação ao **Meridiano de Greenwich** (0° a 180° L ou O).

A Terra gira 360° em 24 h → **15° por hora**. Cada fuso tem 15° de longitude. Indo para **leste**, a hora **aumenta**; para oeste, diminui.

:::exemplo
Quando são 12 h em Greenwich (0°), que horas são numa cidade a 45° O (fuso teórico)?
>> 45° ÷ 15° = 3 fusos.
=> Oeste → hora menor: 12 − 3 = 9 h.
:::

O Brasil tem **4 fusos horários** (horário de Brasília corresponde a −3 h em relação a Greenwich).

:::enem
Leitura de mapas temáticos, anamorfoses (mapas em que a área representa outro dado, como população), comparação de projeções e cálculo de fuso. Sempre leia legenda, escala e fonte.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Quantos graus de longitude equivalem a 1 hora de diferença?', tipo: 'numero', resposta: 15, unidade: '°', dicas: ['360° em 24 h.'], explicacao: '360 ÷ 24 = **15°**.' },
      { pergunta: 'Qual projeção preserva as áreas, mas distorce as formas?', tipo: 'escolha', opcoes: ['Mercator', 'Peters', 'Azimutal'], resposta: 1, dicas: ['É chamada de equivalente.'], explicacao: '**Peters** (equivalente).' }
    ],
    resumo: ['Mapas são escolhas: escala, projeção, recorte e legenda.', 'Mercator conserva ângulos e exagera áreas nas altas latitudes.', 'Peters conserva áreas e deforma formas.', 'Latitude: Equador; longitude: Greenwich.', '15° = 1 hora; a leste a hora é maior.'],
    formulas: [{ nome: 'Fuso horário', expressao: 'Δhoras = [[Δlongitude | 15°]]' }],
    flashcards: [
      { frente: 'A projeção de Mercator é conforme. O que isso significa?', verso: 'Preserva os ângulos (formas locais), distorcendo áreas.' },
      { frente: 'Latitude tem como referência…', verso: 'A Linha do Equador.' },
      { frente: 'Quantos fusos tem o Brasil?', verso: 'Quatro.' },
      { frente: 'O que é uma anamorfose?', verso: 'Mapa em que o tamanho das áreas é proporcional a um dado (ex.: população).' }
    ],
    referencias: [matriz, ibge]
  },
  {
    ...base, id: 'ge-climatologia', titulo: 'Climatologia: fatores do clima e climas do Brasil', tituloCurto: 'Clima', topico: 'ge-climatologia', ordem: 4,
    duracaoMin: 50, nivel: 'intermediário', habilidades: ['CH-H26', 'CH-H27'], prerequisitos: [],
    resumoCurto: 'Tempo × clima, fatores (latitude, altitude, maritimidade, massas de ar), climas brasileiros e fenômenos como El Niño.',
    secoes: [
      { titulo: 'Tempo não é clima', texto: `
- **Tempo:** condição momentânea da atmosfera (“hoje está chovendo”).
- **Clima:** padrão do tempo observado ao longo de décadas (cerca de 30 anos).

### Fatores que influenciam o clima
- **Latitude:** perto do Equador, mais radiação solar e temperaturas altas.
- **Altitude:** a temperatura cai, em média, cerca de 0,6 °C a cada 100 m de subida.
- **Maritimidade × continentalidade:** o mar ameniza a variação térmica; o interior tem amplitudes maiores.
- **Massas de ar** e **relevo** (barreiras às chuvas).
- **Correntes marítimas** e **vegetação**.
` },
      { titulo: 'Massas de ar e os climas do Brasil', texto: `
| Massa | Origem | Características |
|---|---|---|
| mEc (Equatorial continental) | Amazônia | quente e úmida; chuvas de verão no interior |
| mEa (Equatorial atlântica) | Atlântico Norte | quente e úmida; litoral norte/nordeste |
| mTa (Tropical atlântica) | Atlântico Sul | quente e úmida; chuvas no litoral leste |
| mTc (Tropical continental) | Chaco | quente e seca |
| mPa (Polar atlântica) | Sul do continente | fria e úmida; frentes frias e geadas |

Principais climas: **equatorial** (Amazônia, quente e chuvoso o ano todo), **tropical** (verão chuvoso e inverno seco — Cerrado), **tropical litorâneo**, **tropical de altitude**, **semiárido** (Sertão nordestino, chuvas escassas e irregulares) e **subtropical** (Sul, estações bem definidas).

:::atencao Semiárido não é deserto
O semiárido brasileiro chove pouco e de forma irregular, mas tem vegetação adaptada (Caatinga) e é uma das regiões semiáridas mais povoadas do mundo. As secas têm forte componente social: concentração de terra e de água agravam seus efeitos.
:::
` },
      { titulo: 'Fenômenos e mudanças climáticas', texto: `
- **El Niño:** aquecimento anormal das águas do Pacífico equatorial; no Brasil, tende a aumentar secas no Norte/Nordeste e chuvas no Sul.
- **Ilhas de calor:** centros urbanos mais quentes que o entorno (asfalto, concreto, pouca vegetação).
- **Inversão térmica:** camada de ar frio presa perto do solo no inverno, concentrando poluentes.
- **Efeito estufa intensificado:** aumento de gases como CO₂ e CH₄ eleva a temperatura média global.

:::conexao
Química (gases de efeito estufa, chuva ácida), Biologia (biomas e adaptações), Redação (crise hídrica, desastres climáticos).
:::

:::enem
Climogramas (gráfico de temperatura e chuva por mês) são presença constante. Leia: em que meses chove mais? A temperatura varia muito? Isso indica o tipo de clima.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Uma cidade a 1.000 m de altitude tende a ser, em relação a outra ao nível do mar na mesma latitude, mais…', tipo: 'escolha', opcoes: ['quente', 'fria', 'igual'], resposta: 1, dicas: ['A temperatura cai com a altitude.'], explicacao: 'Mais **fria** (cerca de 6 °C a menos, em média).' },
      { pergunta: 'Fenômeno urbano em que o centro da cidade fica mais quente que o entorno:', tipo: 'texto', resposta: ['ilha de calor', 'ilhas de calor'], dicas: ['Asfalto e concreto absorvem calor.'], explicacao: '**Ilha de calor**.' }
    ],
    resumo: ['Tempo é momentâneo; clima é padrão de décadas.', 'Fatores: latitude, altitude, maritimidade, massas de ar, relevo, correntes.', 'Brasil: equatorial, tropical, semiárido, subtropical, entre outros.', 'El Niño, ilhas de calor e inversão térmica.', 'Climogramas: leia chuva e temperatura mês a mês.'],
    formulas: [],
    flashcards: [
      { frente: 'Diferença entre tempo e clima', verso: 'Tempo: estado momentâneo. Clima: padrão de longo prazo (≈ 30 anos).' },
      { frente: 'Massa de ar responsável pelas frentes frias', verso: 'Polar atlântica (mPa).' },
      { frente: 'Inversão térmica', verso: 'Ar frio preso perto do solo sob ar mais quente, dificultando a dispersão de poluentes.' },
      { frente: 'Clima do Sertão nordestino', verso: 'Semiárido: chuvas escassas e irregulares.' }
    ],
    referencias: [matriz, ibge, { texto: 'INMET — Instituto Nacional de Meteorologia', url: 'https://portal.inmet.gov.br' }]
  },
  {
    ...base, id: 'ge-urbanizacao', titulo: 'Urbanização brasileira e problemas urbanos', tituloCurto: 'Urbanização', topico: 'ge-urbanizacao', ordem: 7,
    duracaoMin: 45, nivel: 'intermediário', habilidades: ['CH-H19', 'CH-H27', 'CH-H8'], prerequisitos: [],
    resumoCurto: 'Êxodo rural, metropolização, segregação socioespacial, mobilidade e direito à cidade.',
    secoes: [
      { titulo: 'Uma urbanização rápida', texto: `
O Brasil passou de um país majoritariamente rural para urbano em poucas décadas: a população urbana superou a rural por volta de **1970**. Motores:
- **Industrialização** concentrada no Sudeste;
- **Modernização do campo** (mecanização e concentração de terras), que expulsou trabalhadores — o **êxodo rural**;
- migração Nordeste → Sudeste.

Formaram-se **metrópoles** e **regiões metropolitanas**; com o tempo, cidades médias também passaram a crescer mais.
` },
      { titulo: 'Problemas e desigualdades', texto: `
Como o crescimento foi rápido e sem planejamento suficiente:
- **Segregação socioespacial:** ricos em áreas com infraestrutura, pobres em periferias distantes e favelas.
- **Déficit habitacional** e ocupação de áreas de risco (encostas, margens de rios).
- **Mobilidade:** longos deslocamentos casa-trabalho, transporte coletivo insuficiente.
- **Ambientais:** enchentes (impermeabilização do solo), ilhas de calor, poluição, saneamento precário.

:::analogia
A cidade cresceu como uma casa em que se puxam cômodos sem planta: cada puxadinho resolve um problema imediato, mas o encanamento, a fiação e as passagens não foram pensados para todos.
:::
` },
      { titulo: 'Direito à cidade e políticas', texto: `
O **Estatuto da Cidade (Lei nº 10.257/2001)** regulamentou a função social da propriedade urbana e instrumentos como o plano diretor. Movimentos sociais por moradia e transporte reivindicam o **direito à cidade**: acesso a moradia, serviços, cultura e lazer.

:::conexao
Redação: mobilidade urbana, população em situação de rua, saneamento. Sociologia: desigualdade. Física/Química: poluição do ar.
:::

:::enem
Charges, gráficos de população urbana e rural, mapas de expansão urbana e textos sobre segregação. Pergunte: quem tem acesso a quê e onde?
:::
` }
    ],
    exercicios: [
      { pergunta: 'Por volta de que década a população urbana brasileira superou a rural?', tipo: 'escolha', opcoes: ['1930', '1950', '1970', '2000'], resposta: 2, dicas: ['Período do “milagre” e da industrialização acelerada.'], explicacao: 'Por volta de **1970**.' },
      { pergunta: 'Por que a impermeabilização do solo urbano agrava enchentes?', tipo: 'escolha', opcoes: ['Aumenta a infiltração', 'Reduz a infiltração e acelera o escoamento superficial', 'Diminui as chuvas'], resposta: 1, dicas: ['Para onde vai a água que não penetra no solo?'], explicacao: 'Com asfalto e concreto, a água **não infiltra** e escoa rápido para rios e galerias.' }
    ],
    resumo: ['Urbanização rápida, impulsionada pela indústria e pelo êxodo rural.', 'População urbana superou a rural por volta de 1970.', 'Segregação socioespacial e ocupação de áreas de risco.', 'Problemas: moradia, mobilidade, enchentes, saneamento.', 'Estatuto da Cidade (2001): função social da propriedade.'],
    formulas: [],
    flashcards: [
      { frente: 'Êxodo rural', verso: 'Migração em massa do campo para a cidade.' },
      { frente: 'Segregação socioespacial', verso: 'Separação de grupos sociais no espaço urbano conforme renda.' },
      { frente: 'Estatuto da Cidade', verso: 'Lei nº 10.257/2001; regulamenta a função social da propriedade urbana.' },
      { frente: 'Por que enchentes aumentam nas cidades?', verso: 'Impermeabilização do solo, ocupação de várzeas e drenagem insuficiente.' }
    ],
    referencias: [matriz, ibge, { texto: 'SANTOS, M. A urbanização brasileira. São Paulo: Edusp.' }]
  },
  ...novas
];
