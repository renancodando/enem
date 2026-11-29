// Aulas de Sociologia — texto autoral. RNCWEB
import novas from './partes/sociologia-2.js';
const matriz = { texto: 'Inep — Matriz de Referência do Enem: Ciências Humanas e suas Tecnologias', url: 'https://download.inep.gov.br/download/enem/matriz_referencia.pdf' };

export default [
  {
    area: 'humanas', disciplina: 'sociologia', revisao: { status: 'pendente' },
    id: 'so-classicos', titulo: 'Os clássicos da Sociologia: Durkheim, Weber e Marx', tituloCurto: 'Clássicos da Sociologia', topico: 'so-classicos', ordem: 2,
    duracaoMin: 55, nivel: 'intermediário', habilidades: ['CH-H11', 'CH-H23', 'CH-H16'], prerequisitos: [],
    resumoCurto: 'Fato social, ação social e luta de classes: três maneiras de explicar a sociedade, com exemplos atuais.',
    secoes: [
      { titulo: 'Émile Durkheim: a sociedade acima do indivíduo', texto: `
Para Durkheim, a Sociologia estuda **fatos sociais**: maneiras de agir, pensar e sentir que são **exteriores** ao indivíduo, **coercitivas** (se impõem) e **gerais** (atingem o grupo). A língua, as leis e a moda são exemplos: você não as inventou, e desobedecer tem custo.

- **Solidariedade mecânica:** sociedades simples, unidas pela semelhança.
- **Solidariedade orgânica:** sociedades modernas, unidas pela **interdependência** da divisão do trabalho.
- **Anomia:** quando as normas perdem força e os indivíduos ficam sem referências — Durkheim a relacionou até a taxas de suicídio.
` },
      { titulo: 'Max Weber: entender o sentido das ações', texto: `
Weber parte do indivíduo: a Sociologia deve **compreender** o sentido que as pessoas dão às suas **ações sociais**. Tipos de ação: racional com relação a **fins**, racional com relação a **valores**, **afetiva** e **tradicional**.

- **Tipos de dominação legítima:** legal-racional (leis, burocracia), tradicional (costume, linhagem) e carismática (qualidades excepcionais do líder).
- **Burocracia** e **racionalização** da vida moderna.
- “A ética protestante e o espírito do capitalismo”: valores religiosos ajudaram a moldar a conduta econômica.
` },
      { titulo: 'Karl Marx: conflito e estrutura econômica', texto: `
Para Marx, a história é marcada pela **luta de classes**. No capitalismo, a burguesia detém os **meios de produção** e o proletariado vende sua força de trabalho.

- **Mais-valia:** valor produzido pelo trabalhador além do que recebe em salário, apropriado pelo capitalista.
- **Alienação:** o trabalhador não se reconhece no produto nem no processo do seu trabalho.
- **Infraestrutura e superestrutura:** a base econômica influencia as instituições, o direito e as ideias (ideologia).

:::analogia Três lentes para a mesma cena
Um entregador de aplicativo pedalando de madrugada. Durkheim olha para as normas e a divisão do trabalho que organizam essa atividade; Weber, para o sentido que o entregador dá a ela (renda, autonomia, falta de opção); Marx, para quem lucra com o trabalho e como ele é controlado.
:::

:::enem
Trechos dos autores ou situações atuais (trabalho, religião, consumo) pedindo para identificar o conceito. Não é preciso decorar biografias: entenda a **pergunta** que cada um faz.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Exterioridade, coercitividade e generalidade são características do…', tipo: 'texto', resposta: ['fato social', 'fatos sociais'], dicas: ['Conceito de Durkheim.'], explicacao: '**Fato social** (Durkheim).' },
      { pergunta: 'Um líder obedecido por suas qualidades excepcionais exerce dominação…', tipo: 'escolha', opcoes: ['tradicional', 'legal-racional', 'carismática'], resposta: 2, dicas: ['Tipologia de Weber.'], explicacao: 'Dominação **carismática**.' }
    ],
    resumo: ['Durkheim: fato social, solidariedade mecânica/orgânica, anomia.', 'Weber: ação social, compreensão, tipos de dominação, racionalização.', 'Marx: luta de classes, mais-valia, alienação, ideologia.', 'Cada autor oferece uma lente para os mesmos fenômenos.'],
    formulas: [],
    flashcards: [
      { frente: 'Solidariedade orgânica', verso: 'Coesão das sociedades modernas baseada na interdependência da divisão do trabalho (Durkheim).' },
      { frente: 'Ação social (Weber)', verso: 'Ação orientada pelo comportamento de outros, com sentido para quem age.' },
      { frente: 'Mais-valia', verso: 'Valor produzido pelo trabalhador além do salário, apropriado pelo capitalista (Marx).' },
      { frente: 'Anomia', verso: 'Enfraquecimento das normas sociais (Durkheim).' }
    ],
    referencias: [matriz, { texto: 'GIDDENS, A. Sociologia. Porto Alegre: Penso.' }, { texto: 'QUINTANEIRO, T. et al. Um toque de clássicos: Marx, Durkheim e Weber. Belo Horizonte: UFMG.' }]
  },
  ...novas
];
