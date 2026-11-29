// Aulas de História — texto autoral. RNCWEB
import novas from './partes/historia-2.js';
const base = { area: 'humanas', disciplina: 'historia', revisao: { status: 'pendente' } };
const matriz = { texto: 'Inep — Matriz de Referência do Enem: Ciências Humanas e suas Tecnologias', url: 'https://download.inep.gov.br/download/enem/matriz_referencia.pdf' };

export default [
  {
    ...base, id: 'hi-colonia', titulo: 'Brasil Colônia: açúcar, ouro e escravidão', tituloCurto: 'Brasil Colônia', topico: 'hi-colonia', ordem: 6,
    duracaoMin: 55, nivel: 'básico', habilidades: ['CH-H11', 'CH-H18', 'CH-H1'], prerequisitos: [],
    resumoCurto: 'Como a colonização portuguesa organizou economia, sociedade e trabalho — e as resistências indígenas e africanas.',
    secoes: [
      { titulo: 'Colônia de exploração e o pacto colonial', texto: `
Quando os portugueses chegaram em 1500, o território era habitado por milhões de indígenas de centenas de povos. Nas primeiras décadas, o interesse português foi o **pau-brasil**, extraído com trabalho indígena trocado por objetos (escambo).

A colonização efetiva começou nos anos 1530, com as **capitanias hereditárias** (1534) e depois o **Governo-Geral** (1549, Tomé de Sousa, fundação de Salvador). A lógica era a do **pacto colonial**: a colônia existia para enriquecer a metrópole, vendendo produtos tropicais e comprando apenas de Portugal (exclusivo metropolitano).

:::analogia
Pense na colônia como uma filial obrigada a vender toda a produção para a matriz pelo preço que a matriz quisesse — e a comprar só dela.
:::
` },
      { titulo: 'A economia do açúcar e a escravidão africana', texto: `
No Nordeste (Pernambuco e Bahia), formou-se a economia açucareira com o tripé:
- **Latifúndio** (grandes propriedades);
- **Monocultura** voltada à exportação;
- **Trabalho escravizado**, inicialmente indígena e cada vez mais africano.

O tráfico atlântico trouxe à força milhões de africanos ao Brasil — o país foi o maior receptor de pessoas escravizadas das Américas. A escravidão estruturou a sociedade: concentrou riqueza, naturalizou a violência e produziu desigualdades raciais que persistem.

:::atencao Resistência existiu sempre
A ideia de escravizados “passivos” é falsa. Houve fugas, quilombos (Palmares resistiu por quase um século), revoltas, negociações cotidianas e preservação de culturas, religiões e saberes africanos.
:::
` },
      { titulo: 'Mineração e mudanças no século XVIII', texto: `
Com o ouro e os diamantes em Minas Gerais (fim do século XVII), o eixo econômico se deslocou para o Centro-Sul. Consequências:
- urbanização de vilas como Vila Rica (Ouro Preto);
- transferência da capital de Salvador para o **Rio de Janeiro** (1763);
- forte fiscalização e impostos (o **quinto**, a derrama);
- Barroco mineiro (Aleijadinho).

A cobrança abusiva ajuda a explicar a **Inconfidência Mineira** (1789), conspiração da elite local influenciada por ideias iluministas, que terminou com a execução de Tiradentes (1792).

:::enem
O Enem cobra a colonização com **fontes** (cartas, relatos de viajantes, imagens): leia o autor e a época do documento. Temas frequentes: trabalho escravo e resistência, povos indígenas, economia exportadora e permanências históricas (concentração de terra, racismo estrutural).
:::

:::conexao
Geografia: concentração fundiária atual. Sociologia: racismo estrutural. Redação: herança africana (tema de 2024) e povos tradicionais (tema de 2022).
:::
` }
    ],
    exercicios: [
      { pergunta: 'O “exclusivo metropolitano” significava que a colônia…', tipo: 'escolha', opcoes: ['podia comerciar livremente com qualquer país', 'deveria comerciar apenas com a metrópole', 'não pagava impostos'], resposta: 1, dicas: ['Lembre do pacto colonial.'], explicacao: 'A colônia **só podia comerciar com Portugal**, garantindo lucros à metrópole.' },
      { pergunta: 'Para qual cidade a capital da colônia foi transferida em 1763?', tipo: 'texto', resposta: ['rio de janeiro', 'rio'], dicas: ['Era o porto de escoamento do ouro.'], explicacao: '**Rio de Janeiro**, mais próximo da região mineradora.' }
    ],
    resumo: ['Pacto colonial: colônia produz para enriquecer a metrópole.', 'Açúcar: latifúndio, monocultura e trabalho escravizado.', 'Escravidão africana estruturou a sociedade e gerou desigualdades duradouras.', 'Resistência: quilombos, fugas, revoltas, preservação cultural.', 'Mineração deslocou o eixo para o Centro-Sul; capital no Rio em 1763.'],
    formulas: [],
    flashcards: [
      { frente: 'Tripé da economia açucareira', verso: 'Latifúndio, monocultura de exportação e trabalho escravizado.' },
      { frente: 'Quilombo mais famoso do período colonial', verso: 'Palmares (atual Alagoas), liderado por Zumbi.' },
      { frente: 'O que foi a derrama?', verso: 'Cobrança forçada dos impostos atrasados sobre o ouro.' },
      { frente: 'Ano da Inconfidência Mineira', verso: '1789.' }
    ],
    referencias: [matriz, { texto: 'FAUSTO, B. História do Brasil. São Paulo: Edusp.' }, { texto: 'SCHWARCZ, L. M.; STARLING, H. Brasil: uma biografia. São Paulo: Companhia das Letras.' }]
  },
  {
    ...base, id: 'hi-industrial', titulo: 'Revolução Industrial e o mundo do trabalho', tituloCurto: 'Revolução Industrial', topico: 'hi-industrial', ordem: 8,
    duracaoMin: 50, nivel: 'básico', habilidades: ['CH-H16', 'CH-H18', 'CH-H20'], prerequisitos: [],
    resumoCurto: 'Por que começou na Inglaterra, como mudou o trabalho e as cidades, e as respostas dos trabalhadores.',
    secoes: [
      { titulo: 'Por que a Inglaterra, no século XVIII?', texto: `
A partir de meados do século XVIII, a Inglaterra passou da produção artesanal e manufatureira para a **produção mecanizada em fábricas**. Fatores:
- acúmulo de capital (comércio colonial e tráfico);
- **cercamentos** (enclosures): terras comunais viraram propriedades privadas, expulsando camponeses que viraram mão de obra barata nas cidades;
- reservas de **carvão** e ferro;
- monarquia parlamentar favorável à burguesia (após 1688).

Símbolos da 1ª fase: **máquina a vapor** (aperfeiçoada por James Watt), tear mecânico, indústria têxtil e ferrovias.
` },
      { titulo: 'O que mudou para quem trabalhava', texto: `
- O artesão dominava todo o processo; o operário passou a executar **tarefas fragmentadas** e repetitivas, no ritmo da máquina.
- Jornadas de 14 a 16 horas, trabalho infantil e feminino com salários menores, ambientes insalubres.
- Cidades cresceram sem planejamento: cortiços, doenças e poluição.

### Respostas dos trabalhadores
- **Ludismo:** destruição de máquinas, vistas como responsáveis pelo desemprego.
- **Cartismo:** reivindicações políticas (sufrágio universal masculino).
- **Sindicatos (trade unions):** organização para negociar salários e jornada.

:::analogia
Assim como hoje se discute se a inteligência artificial vai substituir empregos, os ludistas viram nas máquinas a ameaça ao seu sustento. O debate “tecnologia × trabalho” é antigo.
:::
` },
      { titulo: 'Fases seguintes e permanências', texto: `
- **2ª Revolução Industrial** (fim do século XIX): eletricidade, petróleo, aço, química, linha de montagem.
- **3ª (Técnico-Científica-Informacional)**, a partir de meados do século XX: informática, robótica, telecomunicações.

:::conexao
Sociologia: Marx (alienação, mais-valia), fordismo e toyotismo. Geografia: industrialização e urbanização. Redação: trabalho por aplicativos e precarização.
:::

:::enem
Questões usam textos de época e imagens (relatos de operários, legislação fabril) e pedem relação entre mudança técnica e organização do trabalho e da vida social (H16, H18, H20).
:::
` }
    ],
    exercicios: [
      { pergunta: 'Os cercamentos contribuíram para a Revolução Industrial porque…', tipo: 'escolha', opcoes: ['criaram uma reserva de mão de obra nas cidades', 'proibiram o uso de carvão', 'distribuíram terras aos camponeses'], resposta: 0, dicas: ['O que aconteceu com os camponeses expulsos?'], explicacao: 'Os camponeses expulsos migraram para as cidades e se tornaram **mão de obra assalariada** para as fábricas.' },
      { pergunta: 'Movimento de trabalhadores que destruía máquinas:', tipo: 'texto', resposta: ['ludismo', 'luddismo', 'ludita', 'luditas'], dicas: ['Nome associado a Ned Ludd.'], explicacao: '**Ludismo**.' }
    ],
    resumo: ['Começou na Inglaterra no século XVIII: capital, carvão, mão de obra e política favorável.', 'Máquina a vapor e indústria têxtil marcaram a 1ª fase.', 'Trabalho fragmentado, jornadas longas, trabalho infantil, cidades insalubres.', 'Respostas: ludismo, cartismo e sindicatos.', '2ª fase: eletricidade e petróleo; 3ª: informática e robótica.'],
    formulas: [],
    flashcards: [
      { frente: 'Por que a Revolução Industrial começou na Inglaterra?', verso: 'Capital acumulado, cercamentos (mão de obra), carvão e ferro, e governo favorável à burguesia.' },
      { frente: 'Ludismo', verso: 'Movimento operário que destruía máquinas, vistas como causa do desemprego.' },
      { frente: 'Cartismo', verso: 'Movimento por direitos políticos, como o voto para os trabalhadores.' },
      { frente: 'Marcas da 2ª Revolução Industrial', verso: 'Eletricidade, petróleo, aço e linha de montagem.' }
    ],
    referencias: [matriz, { texto: 'HOBSBAWM, E. A era das revoluções: 1789–1848. São Paulo: Paz e Terra.' }]
  },
  {
    ...base, id: 'hi-vargas', titulo: 'Era Vargas (1930–1945)', tituloCurto: 'Era Vargas', topico: 'hi-vargas', ordem: 15,
    duracaoMin: 50, nivel: 'intermediário', habilidades: ['CH-H22', 'CH-H24', 'CH-H13'], prerequisitos: [],
    resumoCurto: 'Da Revolução de 1930 ao Estado Novo: centralização, leis trabalhistas, industrialização e autoritarismo.',
    secoes: [
      { titulo: 'O fim da Primeira República', texto: `
A Primeira República (1889–1930) foi dominada pelas oligarquias, sobretudo de São Paulo e Minas Gerais (“café com leite”), com voto aberto e manipulado. A **crise de 1929** derrubou o preço do café e, em 1930, a quebra do acordo entre as oligarquias levou à **Revolução de 1930**, que colocou **Getúlio Vargas** no poder.

Fases:
1. **Governo Provisório (1930–1934)** — centralização; Revolução Constitucionalista de 1932 em São Paulo.
2. **Governo Constitucional (1934–1937)** — Constituição de 1934 (voto secreto e feminino incorporados).
3. **Estado Novo (1937–1945)** — ditadura.
` },
      { titulo: 'Trabalho, Estado e propaganda', texto: `
Vargas criou o **Ministério do Trabalho**, o salário mínimo (1940) e reuniu leis na **CLT (1943)**. Ao mesmo tempo, os sindicatos foram atrelados ao Estado (**sindicalismo oficial**) — direitos vieram acompanhados de controle.

No Estado Novo: Congresso fechado, censura e propaganda pelo **DIP** (Departamento de Imprensa e Propaganda), perseguição a opositores e culto à figura do “pai dos pobres”.

:::atencao Uma imagem ambígua
Para o Enem, Vargas não é “herói” nem “vilão”: é preciso reconhecer a **ampliação de direitos trabalhistas** e, ao mesmo tempo, o **autoritarismo** e o controle sobre os trabalhadores.
:::
` },
      { titulo: 'Industrialização e legado', texto: `
O Estado passou a investir na indústria de base: **Companhia Siderúrgica Nacional** (Volta Redonda, criada em 1941), Vale do Rio Doce (1942). O Brasil começava a deixar de ser apenas agroexportador.

Em 1945, com o fim da Segunda Guerra (em que o Brasil lutou contra regimes autoritários), cresceu a contradição de uma ditadura interna, e Vargas foi deposto. Ele voltaria eleito em 1951.

:::enem
Muito cobrado com **fontes**: cartazes do DIP, trechos da CLT, discursos. Habilidades de cidadania (H22, H24): conquistas sociais × controle estatal.
:::
` }
    ],
    exercicios: [
      { pergunta: 'O órgão responsável pela censura e propaganda no Estado Novo era o…', tipo: 'texto', resposta: ['dip', 'departamento de imprensa e propaganda'], dicas: ['Sigla de três letras.'], explicacao: '**DIP**, Departamento de Imprensa e Propaganda.' },
      { pergunta: 'O sindicalismo da Era Vargas é melhor descrito como…', tipo: 'escolha', opcoes: ['totalmente autônomo', 'atrelado ao Estado', 'proibido em todas as formas'], resposta: 1, dicas: ['Direitos vieram com controle.'], explicacao: 'Sindicatos **atrelados ao Estado** (sindicalismo oficial).' }
    ],
    resumo: ['Revolução de 1930 encerrou a Primeira República.', 'Fases: Provisório, Constitucional e Estado Novo (ditadura, 1937–1945).', 'CLT (1943), salário mínimo e Ministério do Trabalho.', 'Sindicatos controlados pelo Estado; censura pelo DIP.', 'Indústria de base: CSN e Vale do Rio Doce.'],
    formulas: [],
    flashcards: [
      { frente: 'Ano da CLT', verso: '1943.' },
      { frente: 'Estado Novo: período', verso: '1937 a 1945.' },
      { frente: 'Revolução Constitucionalista', verso: '1932, em São Paulo, contra o governo provisório de Vargas.' },
      { frente: 'Marcos da industrialização de base de Vargas', verso: 'Companhia Siderúrgica Nacional e Vale do Rio Doce.' }
    ],
    referencias: [matriz, { texto: 'FAUSTO, B. História do Brasil. São Paulo: Edusp.' }, { texto: 'CPDOC/FGV — A Era Vargas: dos anos 20 a 1945', url: 'https://cpdoc.fgv.br' }]
  },
  {
    ...base, id: 'hi-ditadura', titulo: 'Ditadura civil-militar no Brasil (1964–1985)', tituloCurto: 'Ditadura militar', topico: 'hi-ditadura', ordem: 19,
    duracaoMin: 55, nivel: 'intermediário', habilidades: ['CH-H13', 'CH-H22', 'CH-H24'], prerequisitos: ['hi-vargas'],
    resumoCurto: 'O golpe de 1964, os Atos Institucionais, a repressão, o “milagre econômico” e a redemocratização.',
    secoes: [
      { titulo: 'O golpe de 1964', texto: `
Em 1964, num contexto de Guerra Fria, polarização e reformas de base propostas pelo presidente **João Goulart** (reforma agrária, urbana, educacional), militares com apoio de setores civis (empresários, parte da imprensa, da Igreja e da classe média) e respaldo dos EUA derrubaram o governo. Por isso muitos historiadores falam em ditadura **civil-militar**.
` },
      { titulo: 'Atos Institucionais e repressão', texto: `
O regime governou por **Atos Institucionais (AI)**, normas acima da Constituição:
- **AI-1 (1964):** cassações de mandatos e direitos políticos.
- **AI-2 (1965):** extinção dos partidos; bipartidarismo (ARENA × MDB); eleição indireta para presidente.
- **AI-5 (1968):** fechamento do Congresso, suspensão do habeas corpus para crimes políticos, censura prévia — o período mais duro (“anos de chumbo”).

Houve prisões ilegais, tortura, mortes e desaparecimentos, investigados depois pela **Comissão Nacional da Verdade** (relatório de 2014).
` },
      { titulo: '“Milagre”, crise e abertura', texto: `
- **“Milagre econômico” (1968–1973):** crescimento alto, grandes obras, mas com **concentração de renda** e endividamento externo.
- Crise do petróleo (1973) e inflação desgastaram o regime.
- **Abertura “lenta, gradual e segura”** (Geisel e Figueiredo): **Lei da Anistia (1979)**, volta do pluripartidarismo.
- **Diretas Já (1984):** mobilização popular por eleição direta; a emenda foi rejeitada, e Tancredo Neves foi eleito indiretamente em 1985.
- **Constituição de 1988** consolidou a redemocratização.

:::enem
Fontes muito usadas: canções censuradas, charges, depoimentos, documentos da Comissão da Verdade. Foque em **direitos civis e políticos**, censura e movimentos sociais de resistência (estudantes, artistas, Igreja progressista, sindicalismo do ABC).
:::
` }
    ],
    exercicios: [
      { pergunta: 'Qual ato institucional (número) suspendeu o habeas corpus para crimes políticos em 1968?', tipo: 'numero', resposta: 5, dicas: ['Ficou conhecido como o mais duro.'], explicacao: '**AI-5**.' },
      { pergunta: 'O bipartidarismo do regime opunha quais partidos?', tipo: 'escolha', opcoes: ['PT e PSDB', 'ARENA e MDB', 'UDN e PSD'], resposta: 1, dicas: ['Criado após o AI-2.'], explicacao: '**ARENA** (governo) e **MDB** (oposição consentida).' }
    ],
    resumo: ['Golpe de 1964 derrubou João Goulart, com apoio civil e dos EUA.', 'AIs: cassações, bipartidarismo, eleições indiretas.', 'AI-5 (1968): fechamento do Congresso e repressão intensa.', 'Milagre econômico com concentração de renda.', 'Abertura: Anistia (1979), Diretas Já (1984), Constituição de 1988.'],
    formulas: [],
    flashcards: [
      { frente: 'Por que “civil-militar”?', verso: 'O golpe e o regime tiveram apoio de setores civis (empresários, parte da imprensa e da sociedade).' },
      { frente: 'AI-5', verso: 'Dez. 1968: fechamento do Congresso, censura prévia, suspensão do habeas corpus para crimes políticos.' },
      { frente: 'Lei da Anistia', verso: '1979: anistiou crimes políticos e permitiu a volta de exilados.' },
      { frente: 'Diretas Já', verso: 'Campanha de 1984 por eleições diretas para presidente.' }
    ],
    referencias: [matriz, { texto: 'Comissão Nacional da Verdade — Relatório final (2014)', url: 'http://cnv.memoriasreveladas.gov.br' }, { texto: 'NAPOLITANO, M. 1964: história do regime militar brasileiro. São Paulo: Contexto.' }]
  },
  ...novas
];
