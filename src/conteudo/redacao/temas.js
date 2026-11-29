// Temas oficiais (títulos públicos divulgados pelo Inep) e temas autorais com textos motivadores escritos pela plataforma. RNCWEB
// Os textos motivadores oficiais têm direitos de terceiros; para eles, apontamos para o acervo do Inep.
import maisTemas from './temas-2.js';
const oficial = (ano, titulo, extra = {}) => ({ id: `of-${ano}${extra.sufixo ?? ''}`, ano, titulo, oficial: true, aplicacao: extra.aplicacao ?? 'Aplicação regular', eixo: extra.eixo ?? 'cidadania' });

export const TEMAS_OFICIAIS = [
  oficial(2026, 'A valorização do Sistema Único de Saúde (SUS) como direito universal', { eixo: 'saude' }),
  oficial(2025, 'Perspectivas acerca do envelhecimento na sociedade brasileira', { eixo: 'cidadania' }),
  oficial(2024, 'Desafios para a valorização da herança africana no Brasil', { eixo: 'cultura' }),
  oficial(2023, 'Desafios para o enfrentamento da invisibilidade do trabalho de cuidado realizado pela mulher no Brasil', { eixo: 'trabalho' }),
  oficial(2022, 'Desafios para a valorização de comunidades e povos tradicionais no Brasil', { eixo: 'cultura' }),
  oficial(2021, 'Invisibilidade e registro civil: garantia de acesso à cidadania no Brasil', { eixo: 'cidadania' }),
  oficial(2020, 'O estigma associado às doenças mentais na sociedade brasileira', { eixo: 'saude' }),
  oficial(2019, 'Democratização do acesso ao cinema no Brasil', { eixo: 'cultura' }),
  oficial(2018, 'Manipulação do comportamento do usuário pelo controle de dados na internet', { eixo: 'tecnologia' }),
  oficial(2017, 'Desafios para a formação educacional de surdos no Brasil', { eixo: 'educacao' }),
  oficial(2016, 'Caminhos para combater a intolerância religiosa no Brasil', { eixo: 'cidadania' }),
  oficial(2016, 'Caminhos para combater o racismo no Brasil', { sufixo: '-2', aplicacao: 'Segunda aplicação', eixo: 'cidadania' }),
  oficial(2015, 'A persistência da violência contra a mulher na sociedade brasileira', { eixo: 'violencia' }),
  oficial(2014, 'Publicidade infantil em questão no Brasil', { eixo: 'midia' }),
  oficial(2013, 'Efeitos da implantação da Lei Seca no Brasil', { eixo: 'violencia' }),
  oficial(2012, 'O movimento imigratório para o Brasil no século XXI', { eixo: 'cidadania' }),
  oficial(2011, 'Viver em rede no século XXI: os limites entre o público e o privado', { eixo: 'tecnologia' }),
  oficial(2010, 'O trabalho na construção da dignidade humana', { eixo: 'trabalho' }),
  oficial(2009, 'O indivíduo frente à ética nacional', { eixo: 'cidadania' }),
  oficial(2008, 'Como preservar a floresta Amazônica', { eixo: 'ambiente' }),
  oficial(2007, 'O desafio de se conviver com a diferença', { eixo: 'cidadania' }),
  oficial(2006, 'O poder de transformação da leitura', { eixo: 'educacao' }),
  oficial(2005, 'O trabalho infantil na realidade brasileira', { eixo: 'trabalho' }),
  oficial(2004, 'Como garantir a liberdade de informação e evitar abusos nos meios de comunicação', { eixo: 'midia' }),
  oficial(2003, 'A violência na sociedade brasileira: como mudar as regras desse jogo', { eixo: 'violencia' }),
  oficial(2002, 'O direito de votar: como fazer dessa conquista um meio para promover as transformações sociais de que o Brasil necessita?', { eixo: 'cidadania' }),
  oficial(2001, 'Desenvolvimento e preservação ambiental: como conciliar os interesses em conflito?', { eixo: 'ambiente' }),
  oficial(2000, 'Direitos da criança e do adolescente: como enfrentar esse desafio nacional', { eixo: 'cidadania' }),
  oficial(1999, 'Cidadania e participação social', { eixo: 'cidadania' }),
  oficial(1998, 'Viver e aprender', { eixo: 'educacao' })
];

const autoral = (id, titulo, eixo, motivadores) => ({ id: `au-${id}`, titulo, eixo, oficial: false, motivadores });

export const TEMAS_AUTORAIS = [
  autoral('evasao', 'Os desafios para a permanência dos jovens no ensino médio brasileiro', 'educacao', [
    'A Constituição Federal de 1988, no artigo 205, define a educação como direito de todos e dever do Estado e da família, a ser promovida com a colaboração da sociedade.',
    'Entre os motivos mais citados por jovens que deixam a escola estão a necessidade de trabalhar para complementar a renda da família, a falta de interesse pelos conteúdos e a gravidez na adolescência.',
    'Programas de transferência de renda condicionada à frequência escolar partem da ideia de que reduzir a pressão econômica sobre a família aumenta o tempo que o jovem consegue dedicar aos estudos.'
  ]),
  autoral('desinformacao', 'O combate à desinformação nas redes sociais no Brasil', 'tecnologia', [
    'Notícias falsas costumam explorar emoções fortes, como medo e indignação, o que aumenta a chance de serem compartilhadas antes de qualquer checagem.',
    'Os algoritmos das plataformas priorizam conteúdos que geram engajamento, e não necessariamente conteúdos verdadeiros.',
    'Agências de checagem e projetos de educação midiática ensinam a verificar a fonte, a data e o contexto de uma informação antes de repassá-la.'
  ]),
  autoral('saneamento', 'A universalização do saneamento básico como questão de saúde pública', 'saude', [
    'O Marco Legal do Saneamento (Lei nº 14.026/2020) estabeleceu metas para ampliar o acesso à água potável e à coleta e ao tratamento de esgoto no país até 2033.',
    'Doenças de veiculação hídrica, como diarreias e hepatite A, estão diretamente ligadas à falta de água tratada e de esgotamento sanitário.',
    'A ausência de saneamento atinge de forma desigual as periferias urbanas e as áreas rurais.'
  ]),
  autoral('alimentacao', 'Insegurança alimentar e desperdício de alimentos no Brasil', 'cidadania', [
    'O artigo 6º da Constituição Federal inclui a alimentação entre os direitos sociais, por meio da Emenda Constitucional nº 64, de 2010.',
    'Grandes quantidades de alimentos são perdidas entre a colheita, o transporte, a venda e o consumo final, enquanto parte da população não tem acesso regular a comida suficiente.',
    'Bancos de alimentos recolhem produtos próprios para consumo que seriam descartados e os redistribuem a instituições sociais.'
  ]),
  autoral('mobilidade', 'Mobilidade urbana e o direito à cidade', 'cidadania', [
    'O transporte foi incluído entre os direitos sociais do artigo 6º da Constituição pela Emenda Constitucional nº 90, de 2015.',
    'Em grandes cidades, trabalhadores que moram nas periferias chegam a passar horas por dia no deslocamento entre casa e trabalho.',
    'Ciclovias, faixas exclusivas de ônibus e integração tarifária são exemplos de políticas que priorizam o transporte coletivo e ativo.'
  ]),
  autoral('etarismo', 'O combate ao etarismo no mercado de trabalho', 'trabalho', [
    'Etarismo é o preconceito ou a discriminação com base na idade.',
    'O Estatuto da Pessoa Idosa (Lei nº 10.741/2003) proíbe a discriminação da pessoa idosa no acesso ao trabalho, inclusive na fixação de limite máximo de idade em concursos, ressalvados os casos em que a natureza do cargo o exigir.',
    'Com o envelhecimento da população, cresce o número de pessoas que precisam ou desejam continuar trabalhando depois dos 60 anos.'
  ]),
  autoral('residuos', 'O desafio do lixo eletrônico na sociedade de consumo', 'ambiente', [
    'A Política Nacional de Resíduos Sólidos (Lei nº 12.305/2010) prevê a logística reversa, que obriga fabricantes e comerciantes a estruturar o retorno de certos produtos após o uso.',
    'Equipamentos eletrônicos podem conter metais pesados, como chumbo e mercúrio, que contaminam solo e água quando descartados de forma inadequada.',
    'A obsolescência programada encurta a vida útil dos aparelhos e estimula trocas frequentes.'
  ]),
  autoral('saude-mental-jovens', 'A saúde mental de adolescentes na era das redes sociais', 'saude', [
    'A comparação constante com vidas aparentemente perfeitas nas redes pode afetar a autoestima de adolescentes.',
    'A Lei nº 13.935/2019 prevê a presença de psicólogos e assistentes sociais nas redes públicas de educação básica.',
    'O Centro de Valorização da Vida (CVV) oferece apoio emocional gratuito pelo telefone 188.'
  ]),
  autoral('leitura', 'Caminhos para a formação de leitores no Brasil', 'educacao', [
    'Bibliotecas públicas e escolares são, para muitos estudantes, o principal acesso gratuito a livros.',
    'A Lei nº 12.244/2010 determinou a universalização das bibliotecas nas instituições de ensino do país.',
    'Leitores costumam se formar quando têm contato frequente com livros e com adultos que leem.'
  ]),
  autoral('violencia-escola', 'O enfrentamento da violência no ambiente escolar', 'violencia', [
    'O bullying é caracterizado por agressões intencionais e repetitivas, físicas ou psicológicas, contra uma pessoa em situação de desvantagem.',
    'A Lei nº 13.185/2015 instituiu o Programa de Combate à Intimidação Sistemática (Bullying) em todo o território nacional.',
    'Escolas que investem em mediação de conflitos e em convivência democrática tendem a criar ambientes mais seguros.'
  ]),
  autoral('acessibilidade', 'A inclusão de pessoas com deficiência no espaço urbano', 'cidadania', [
    'A Lei Brasileira de Inclusão (Lei nº 13.146/2015) define acessibilidade como condição para utilização, com segurança e autonomia, de espaços, transportes e serviços.',
    'Calçadas irregulares, ausência de rampas e ônibus sem elevador limitam o direito de ir e vir de muitas pessoas.',
    'O conceito de desenho universal propõe ambientes que possam ser usados por todos, sem necessidade de adaptação posterior.'
  ]),
  autoral('trabalho-plataformas', 'Os desafios do trabalho por aplicativos no Brasil', 'trabalho', [
    'Entregadores e motoristas de aplicativo têm flexibilidade de horário, mas muitas vezes não contam com proteções como férias remuneradas e contribuição previdenciária garantida.',
    'A Consolidação das Leis do Trabalho (CLT) foi criada em 1943, em um mundo do trabalho muito diferente do atual.',
    'O debate envolve como garantir proteção social sem eliminar a renda de quem depende dessas plataformas.'
  ]),
  autoral('agua', 'A crise hídrica e o uso consciente da água no Brasil', 'ambiente', [
    'O Brasil possui uma das maiores reservas de água doce do planeta, mas a distribuição é desigual entre as regiões.',
    'A agropecuária responde pela maior parte do consumo de água no país, principalmente por meio da irrigação.',
    'O desmatamento afeta o regime de chuvas, já que a vegetação participa do ciclo da água por meio da evapotranspiração.'
  ]),
  autoral('vacinacao', 'A queda da cobertura vacinal e seus riscos para a saúde coletiva', 'saude', [
    'O Programa Nacional de Imunizações (PNI), criado em 1973, é referência internacional em vacinação gratuita.',
    'A imunidade coletiva protege inclusive quem não pode se vacinar, como bebês muito novos e pessoas imunossuprimidas.',
    'Boatos sobre supostos perigos das vacinas circulam com facilidade nas redes sociais.'
  ]),
  autoral('cultura-periferia', 'A valorização da produção cultural das periferias brasileiras', 'cultura', [
    'Saraus, slams de poesia, batalhas de rima e coletivos audiovisuais ocupam espaços das periferias com produção artística própria.',
    'O artigo 215 da Constituição determina que o Estado garanta a todos o pleno exercício dos direitos culturais e o acesso às fontes da cultura nacional.',
    'Grande parte dos equipamentos culturais, como teatros e museus, está concentrada nas regiões centrais das cidades.'
  ]),
  autoral('ia', 'Os impactos da inteligência artificial na educação brasileira', 'tecnologia', [
    'Ferramentas de inteligência artificial capazes de gerar textos e resolver exercícios se popularizaram entre estudantes.',
    'Essas ferramentas podem personalizar o estudo, mas também podem errar com aparência de certeza e reproduzir vieses dos dados com que foram treinadas.',
    'Parte do debate envolve ensinar a usar a tecnologia com senso crítico, em vez de apenas proibi-la.'
  ]),
  autoral('pessoas-situacao-rua', 'A invisibilidade da população em situação de rua no Brasil', 'cidadania', [
    'O Decreto nº 7.053/2009 instituiu a Política Nacional para a População em Situação de Rua.',
    'Perda de emprego, conflitos familiares e dependência química estão entre os fatores associados à ida para as ruas.',
    'A falta de endereço fixo dificulta o acesso a documentos, a vagas de emprego e a serviços públicos.'
  ]),
  autoral('esporte', 'O esporte como ferramenta de inclusão social', 'cultura', [
    'O artigo 217 da Constituição afirma ser dever do Estado fomentar práticas desportivas formais e não formais.',
    'Projetos esportivos em comunidades vulneráveis costumam associar treino a acompanhamento escolar.',
    'O acesso a espaços públicos de lazer, como quadras e praças, é desigual entre bairros.'
  ]),
  autoral('consumo-consciente', 'Os limites do consumismo na sociedade contemporânea', 'ambiente', [
    'O sociólogo Zygmunt Bauman descreveu a sociedade contemporânea como uma sociedade de consumidores, em que o consumo passa a definir identidades.',
    'A publicidade digital é direcionada com base nos dados de navegação de cada pessoa.',
    'O endividamento das famílias está frequentemente ligado ao uso do crédito para consumo.'
  ]),
  autoral('patrimonio', 'A preservação do patrimônio histórico e cultural brasileiro', 'cultura', [
    'O Instituto do Patrimônio Histórico e Artístico Nacional (Iphan) foi criado em 1937 para proteger bens culturais do país.',
    'O patrimônio imaterial inclui saberes, celebrações e formas de expressão, como o samba de roda do Recôncavo Baiano e o ofício das baianas de acarajé.',
    'Incêndios em instituições como o Museu Nacional, em 2018, mostraram os riscos da falta de manutenção.'
  ])
];

export const TEMAS = [...TEMAS_OFICIAIS, ...TEMAS_AUTORAIS, ...maisTemas];

export const EIXOS = {
  educacao: 'Educação', saude: 'Saúde', tecnologia: 'Tecnologia e mídia digital', ambiente: 'Meio ambiente', cidadania: 'Cidadania e direitos',
  cultura: 'Cultura e identidade', trabalho: 'Trabalho', violencia: 'Violência e segurança', midia: 'Comunicação e mídia'
};
