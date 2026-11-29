// Sociologia: conceitos que viram ferramenta de leitura do Brasil atual.
import { aula, escolha, REF } from './fabrica.js';

const refs = [REF.matrizCH, REF.giddens];

export default [
  aula('so-introducao', {
    titulo: 'Sociologia como ciência: estranhar o que parece natural',
    duracaoMin: 30,
    resumoCurto: 'O contexto do surgimento da sociologia, Comte e o positivismo, imaginação sociológica e desnaturalização.',
    secoes: [
      { titulo: 'Por que surgiu a sociologia', texto: `
A sociologia nasceu no século XIX, em meio às transformações da **Revolução Industrial** e da **Revolução Francesa**: cidades inchadas, novas classes sociais, pobreza urbana, fim das velhas hierarquias.

**Auguste Comte** criou o termo e propôs o **positivismo**: estudar a sociedade com métodos das ciências naturais, buscando leis. Seu lema “Ordem e Progresso” está na bandeira do Brasil, por influência de positivistas na Proclamação da República.
` },
      { titulo: 'Desnaturalizar e estranhar', texto: `
O olhar sociológico **desnaturaliza**: mostra que muito do que parece “natural” (papéis de gênero, desigualdades, costumes) é **construído historicamente**. E **estranha** o familiar, como faria um viajante que vê nossos hábitos pela primeira vez.

**C. Wright Mills** chamou de **imaginação sociológica** a capacidade de relacionar problemas pessoais (“estou desempregado”) a questões públicas (“há desemprego estrutural no país”).

:::enem
Alternativas que explicam desigualdades por “natureza” ou “vontade individual” costumam estar erradas em questões de sociologia.
:::
` }
    ],
    exercicios: [
      escolha('O lema “Ordem e Progresso” da bandeira brasileira tem origem no:', ['marxismo', 'positivismo', 'liberalismo inglês', 'iluminismo francês'], 1, 'Inspirado no **positivismo** de Auguste Comte.')
    ],
    resumo: ['Sociologia nasce com as revoluções Industrial e Francesa.', 'Comte: positivismo e “Ordem e Progresso”.', 'Desnaturalizar e estranhar.', 'Imaginação sociológica: do pessoal ao estrutural.'],
    flashcards: [['Quem criou o termo sociologia?', 'Auguste Comte.'], ['Imaginação sociológica', 'Relacionar experiências individuais a estruturas sociais (C. Wright Mills).'], ['Desnaturalização', 'Mostrar que fenômenos sociais são construções históricas.']],
    referencias: refs
  }),
  aula('so-cultura', {
    titulo: 'Cultura, identidade e diversidade',
    duracaoMin: 35,
    resumoCurto: 'Conceito antropológico de cultura, etnocentrismo × relativismo cultural, identidade e a formação cultural brasileira.',
    secoes: [
      { titulo: 'Cultura e etnocentrismo', texto: `
Na antropologia, **cultura** é tudo o que é aprendido e compartilhado socialmente: língua, crenças, valores, técnicas, culinária, música. Não existe povo “sem cultura” nem cultura “superior”.

- **Etnocentrismo**: julgar outras culturas pelos padrões da própria, considerando-a melhor. Base de preconceitos e de justificativas coloniais.
- **Relativismo cultural**: compreender cada cultura em seus próprios termos.

:::atencao
Relativismo cultural não significa aceitar violações de direitos humanos: é um método para compreender, não um “vale-tudo”.
:::
` },
      { titulo: 'Identidade e Brasil', texto: `
Identidades (nacional, étnica, de gênero, religiosa) são **construídas** e podem mudar. No Brasil, a ideia de **democracia racial** (convivência harmoniosa entre raças) foi criticada por sociólogos como **Florestan Fernandes**, que mostraram a persistência do racismo.

Conceitos úteis: **aculturação** (troca cultural, muitas vezes forçada), **hibridismo cultural**, **cultura popular × erudita × de massa**, **patrimônio imaterial** (samba de roda, frevo, ofício das baianas do acarajé, registrados pelo Iphan).

:::enem
Questões sobre cultura frequentemente trazem festas populares, religiões de matriz africana e intolerância religiosa — combate ao preconceito é a chave.
:::
` }
    ],
    exercicios: [
      escolha('Considerar os costumes de outro povo “atrasados” por serem diferentes dos nossos é:', ['relativismo cultural', 'etnocentrismo', 'aculturação', 'hibridismo'], 1, 'Julgar pelo próprio padrão: **etnocentrismo**.'),
      escolha('A crítica de Florestan Fernandes ao mito da democracia racial apontava que:', ['não havia racismo no Brasil', 'o racismo persistia apesar do discurso de harmonia', 'a miscigenação eliminou desigualdades', 'o Brasil era igual aos EUA'], 1, 'Mostrou a **persistência do racismo** e da desigualdade racial.')
    ],
    resumo: ['Cultura: tudo o que é aprendido socialmente.', 'Etnocentrismo × relativismo cultural.', 'Identidades são construídas.', 'Crítica ao mito da democracia racial.'],
    flashcards: [['Etnocentrismo', 'Julgar outras culturas pelos padrões da própria.'], ['Patrimônio imaterial', 'Saberes, celebrações, formas de expressão e lugares registrados como bens culturais.'], ['Quem criticou o mito da democracia racial?', 'Florestan Fernandes (entre outros).']],
    referencias: refs
  }),
  aula('so-trabalho', {
    titulo: 'Trabalho e sociedade: do fordismo à uberização',
    duracaoMin: 35,
    resumoCurto: 'Taylorismo, fordismo, toyotismo, flexibilização, informalidade e as novas formas de trabalho por plataforma.',
    secoes: [
      { titulo: 'Modelos de produção', texto: `
| Modelo | Características |
|---|---|
| Taylorismo | estudo de tempos e movimentos, controle rígido, separação entre quem pensa e quem executa |
| Fordismo | linha de montagem, produção em massa, padronização, salários para consumo em massa |
| Toyotismo | produção enxuta (*just in time*), estoque mínimo, trabalhador multifuncional, terceirização |

O filme “Tempos Modernos” (Chaplin, 1936) satiriza a alienação do operário na linha de montagem.

**Marx**: na produção capitalista, o trabalhador é **alienado** — não controla o processo nem o produto — e gera **mais-valia** (valor além do que recebe como salário).
` },
      { titulo: 'Trabalho hoje', texto: `
**Flexibilização** e **precarização**: contratos temporários, terceirização, jornadas intermitentes. No Brasil, a **informalidade** atinge parcela grande dos trabalhadores, sem carteira assinada nem proteção previdenciária.

**Uberização**: trabalho mediado por plataformas digitais (entregas, transporte), com autonomia aparente, mas controle por algoritmo, renda instável e ausência de direitos.

:::enem
Questões pedem a relação entre mudança tecnológica (automação, aplicativos) e condições de trabalho. Desconfie de alternativas que tratam a tecnologia como neutra.
:::
` }
    ],
    exercicios: [
      escolha('O sistema *just in time*, com estoques mínimos, é característico do:', ['taylorismo', 'fordismo', 'toyotismo', 'feudalismo'], 2, 'Produção enxuta do **toyotismo**.'),
      escolha('A “uberização” do trabalho caracteriza-se por:', ['estabilidade e direitos ampliados', 'trabalho por plataforma com controle algorítmico e pouca proteção', 'fim da tecnologia', 'carteira assinada obrigatória'], 1, 'Autonomia aparente, controle por **algoritmo** e **precarização**.')
    ],
    resumo: ['Taylorismo: tempos e movimentos.', 'Fordismo: linha de montagem e massa.', 'Toyotismo: produção enxuta e flexível.', 'Precarização, informalidade e uberização.'],
    flashcards: [['Mais-valia', 'Valor produzido pelo trabalhador além do que recebe como salário (Marx).'], ['Filme que satiriza a linha de montagem', 'Tempos Modernos (Chaplin).'], ['Just in time', 'Produzir no momento e na quantidade da demanda.']],
    referencias: refs
  }),
  aula('so-desigualdade', {
    titulo: 'Desigualdade social, estratificação e racismo',
    duracaoMin: 35,
    resumoCurto: 'Castas, estamentos e classes, mobilidade social, racismo estrutural, interseccionalidade e indicadores de desigualdade.',
    secoes: [
      { titulo: 'Estratificação', texto: `
| Sistema | Mobilidade | Exemplo |
|---|---|---|
| Castas | quase nenhuma, por nascimento e religião | Índia tradicional |
| Estamentos | muito baixa, por honra e nascimento | sociedade feudal |
| Classes | possível, depende da posição econômica | sociedade capitalista |

Na sociedade de classes a mobilidade é **possível**, mas limitada pela origem: renda, escolaridade dos pais, cor, gênero e região influenciam fortemente as chances.

Indicadores: **índice de Gini** (0 = igualdade total; 1 = desigualdade máxima), concentração de renda dos mais ricos, IDH.
` },
      { titulo: 'Racismo estrutural e interseccionalidade', texto: `
**Racismo estrutural** (Silvio Almeida) é o racismo que está nas instituições, na economia e na cultura, e não só em atitudes individuais. Aparece nas diferenças de renda, escolaridade, acesso à saúde e letalidade policial entre brancos e negros.

**Interseccionalidade** (Kimberlé Crenshaw; no Brasil, Lélia Gonzalez e Sueli Carneiro): opressões de raça, gênero e classe se **combinam**. Uma mulher negra pobre enfrenta desvantagens que não são a simples soma de cada uma.

:::enem
Políticas de ação afirmativa (cotas) são cobradas como forma de corrigir desigualdades históricas — o conceito de **equidade** (tratar desigualmente os desiguais) é central.
:::
` }
    ],
    exercicios: [
      escolha('O índice de Gini mede:', ['o crescimento do PIB', 'a desigualdade na distribuição de renda', 'a taxa de natalidade', 'a escolaridade média'], 1, 'Varia de 0 a 1 e mede a **concentração de renda**.'),
      escolha('O conceito de racismo estrutural enfatiza que o racismo:', ['é só uma atitude individual', 'está presente em instituições e na organização social', 'acabou com a abolição', 'é natural'], 1, 'Está nas **estruturas**: economia, instituições, cultura.')
    ],
    resumo: ['Castas, estamentos e classes.', 'Mobilidade possível, mas condicionada pela origem.', 'Gini mede concentração de renda.', 'Racismo estrutural e interseccionalidade.'],
    flashcards: [['Gini = 0 significa…', 'Igualdade total de renda.'], ['Interseccionalidade', 'Sobreposição de opressões (raça, gênero, classe).'], ['Equidade', 'Tratar desigualmente os desiguais para alcançar igualdade de oportunidades.']],
    referencias: [...refs, { texto: 'ALMEIDA, S. Racismo estrutural. São Paulo: Pólen/Jandaíra.' }]
  }),
  aula('so-cidadania', {
    titulo: 'Cidadania, democracia e direitos humanos',
    duracaoMin: 30,
    resumoCurto: 'Direitos civis, políticos e sociais (Marshall), a “estadania” brasileira (José Murilo de Carvalho) e os direitos humanos.',
    secoes: [
      { titulo: 'Gerações de direitos', texto: `
**T. H. Marshall**, analisando a Inglaterra, descreveu a cidadania em três etapas:

1. **civis** (século XVIII): liberdade de ir e vir, de expressão, propriedade, igualdade perante a lei;
2. **políticos** (século XIX): votar e ser votado;
3. **sociais** (século XX): educação, saúde, trabalho, previdência.

**José Murilo de Carvalho** mostrou que no Brasil a ordem foi outra: os direitos **sociais** vieram primeiro (era Vargas, durante a ditadura do Estado Novo), concedidos de cima para baixo — o que ele chamou de “**estadania**”. Os direitos civis seguem frágeis para parte da população.
` },
      { titulo: 'Democracia e direitos humanos', texto: `
Democracia vai além do voto: inclui liberdade de imprensa, alternância de poder, Estado de direito, proteção das minorias e participação (conselhos, audiências, plebiscitos, iniciativa popular — a **Lei da Ficha Limpa** veio de iniciativa popular).

A **Declaração Universal dos Direitos Humanos** (1948) afirma direitos **universais, indivisíveis e inalienáveis**.

:::enem
A Constituição de 1988 combinou democracia representativa e participativa. Questões cobram mecanismos de participação direta e a diferença entre direitos formais e efetivos.
:::
` }
    ],
    exercicios: [
      escolha('Segundo José Murilo de Carvalho, no Brasil os direitos que vieram primeiro foram os:', ['civis', 'políticos', 'sociais', 'ambientais'], 2, 'Os **sociais**, concedidos por Vargas — a “estadania”.'),
      escolha('A Lei da Ficha Limpa é exemplo de:', ['decreto presidencial', 'iniciativa popular', 'emenda militar', 'tratado internacional'], 1, 'Nasceu de um projeto de **iniciativa popular** com mais de 1 milhão de assinaturas.')
    ],
    resumo: ['Marshall: civis → políticos → sociais.', 'Brasil: sociais primeiro (“estadania”).', 'Democracia: voto, liberdades, participação, minorias.', 'DUDH (1948): direitos universais e indivisíveis.'],
    flashcards: [['Estadania', 'Cidadania concedida pelo Estado de cima para baixo (José Murilo de Carvalho).'], ['Mecanismos de democracia direta na CF/88', 'Plebiscito, referendo e iniciativa popular.'], ['Direitos civis', 'Liberdades individuais e igualdade perante a lei.']],
    referencias: [...refs, REF.constituicao, { texto: 'CARVALHO, J. M. Cidadania no Brasil: o longo caminho. Rio de Janeiro: Civilização Brasileira.' }]
  }),
  aula('so-movimentos', {
    titulo: 'Movimentos sociais e participação política',
    duracaoMin: 30,
    prerequisitos: ['so-cidadania'],
    resumoCurto: 'O que define um movimento social, movimentos clássicos e novos movimentos, ativismo digital e ação coletiva.',
    secoes: [
      { titulo: 'O que é um movimento social', texto: `
Movimentos sociais são **ações coletivas organizadas e duradouras** que buscam transformar (ou conservar) aspectos da sociedade, com identidade comum, adversário e projeto.

- **Clássicos**: centrados no trabalho e na classe (sindicatos, movimento operário).
- **Novos movimentos sociais** (a partir dos anos 1960–70): identidade, gênero, raça, meio ambiente, sexualidade, moradia.

No Brasil: MST, movimentos de moradia (MTST), feminista, negro, indígena, LGBTQIA+, ambientalista, estudantil.
` },
      { titulo: 'Participação hoje', texto: `
As **redes sociais** ampliaram a mobilização (Primavera Árabe, Jornadas de Junho de 2013 no Brasil), mas também trouxeram desinformação, bolhas e “ativismo de sofá”.

:::enem
Diferencie **movimento social** de **partido político** (disputa eleições e cargos) e de **ONG** (organização formal que presta serviços ou faz advocacy). Questões também cobram a criminalização de movimentos e o direito de manifestação.
:::
` }
    ],
    exercicios: [
      escolha('Os “novos movimentos sociais” se diferenciam dos clássicos por:', ['focar apenas em salários', 'incorporar pautas de identidade, gênero, raça e meio ambiente', 'serem partidos políticos', 'não terem organização'], 1, 'Ampliaram as pautas para **identidade e cultura**, além do trabalho.')
    ],
    resumo: ['Movimento social: ação coletiva organizada e duradoura.', 'Clássicos (trabalho) × novos (identidade, meio ambiente).', 'Redes sociais: mobilização e desinformação.', 'Movimento ≠ partido ≠ ONG.'],
    flashcards: [['Jornadas de Junho', 'Onda de protestos no Brasil em 2013.'], ['Diferença entre movimento social e partido', 'O partido disputa eleições e cargos.'], ['Exemplo de novo movimento social', 'Movimento feminista, ambientalista, negro, LGBTQIA+.']],
    referencias: refs
  }),
  aula('so-poder', {
    titulo: 'Poder, Estado e instituições',
    duracaoMin: 30,
    prerequisitos: ['so-classicos'],
    resumoCurto: 'Poder e dominação em Weber, Estado moderno, formas de governo, regimes políticos e os três poderes no Brasil.',
    secoes: [
      { titulo: 'Weber: poder e dominação', texto: `
Para **Max Weber**, o **Estado** é a comunidade que reivindica o **monopólio do uso legítimo da força física** num território.

Três tipos de **dominação legítima**:

| Tipo | Base | Exemplo |
|---|---|---|
| Tradicional | costumes, “sempre foi assim” | monarquias, patriarcas, coronelismo |
| Carismática | qualidades extraordinárias do líder | profetas, líderes revolucionários |
| Racional-legal | leis e regras impessoais | burocracia do Estado moderno |
` },
      { titulo: 'Formas e regimes', texto: `
- **Formas de governo**: monarquia × república.
- **Sistemas de governo**: presidencialismo (Brasil) × parlamentarismo.
- **Regimes**: democrático × autoritário × totalitário.
- **Formas de Estado**: unitário × federativo (Brasil: União, estados, DF e municípios).

No Brasil, os três poderes são **independentes e harmônicos**: Executivo (governa), Legislativo (legisla e fiscaliza) e Judiciário (julga), com sistema de freios e contrapesos.

:::enem
O **patrimonialismo** (confusão entre o público e o privado), herança apontada por Raymundo Faoro e Sérgio Buarque de Holanda (o “homem cordial”), é conceito frequente para explicar práticas políticas brasileiras.
:::
` }
    ],
    exercicios: [
      escolha('A dominação baseada em leis e regras impessoais é, segundo Weber, a:', ['tradicional', 'carismática', 'racional-legal', 'patrimonial'], 2, 'É a base da **burocracia** moderna: dominação **racional-legal**.'),
      escolha('O patrimonialismo caracteriza-se por:', ['separação rígida entre público e privado', 'confusão entre o público e o privado', 'ausência de Estado', 'democracia direta'], 1, 'O governante trata o Estado como **patrimônio pessoal**.')
    ],
    resumo: ['Estado: monopólio do uso legítimo da força (Weber).', 'Dominação tradicional, carismática e racional-legal.', 'Brasil: república presidencialista e federativa.', 'Patrimonialismo e “homem cordial”.'],
    flashcards: [['Definição weberiana de Estado', 'Monopólio do uso legítimo da força física num território.'], ['Dominação carismática', 'Baseada nas qualidades excepcionais atribuídas ao líder.'], ['Homem cordial', 'Conceito de Sérgio Buarque de Holanda: predomínio do afeto e do pessoal sobre o impessoal.']],
    referencias: refs
  }),
  aula('so-midia', {
    titulo: 'Mídia, indústria cultural e redes sociais',
    duracaoMin: 30,
    resumoCurto: 'Comunicação de massa, indústria cultural, algoritmos, bolhas, desinformação e direito à informação.',
    secoes: [
      { titulo: 'Da comunicação de massa às redes', texto: `
Jornais, rádio e TV formaram a **comunicação de massa**: poucos emissores, muitos receptores. A **indústria cultural** (Adorno e Horkheimer) transforma cultura em mercadoria padronizada.

Nas **redes sociais**, todos podem produzir conteúdo, mas **algoritmos** decidem o que cada pessoa vê, priorizando o que gera engajamento. Resultados:
- **bolhas** e câmaras de eco (só vemos quem pensa igual);
- **desinformação** e notícias falsas que se espalham rápido;
- coleta massiva de **dados pessoais**.
` },
      { titulo: 'Cidadania digital', texto: `
**Lei Geral de Proteção de Dados (LGPD, 2018)** regula o uso de dados pessoais. O **Marco Civil da Internet (2014)** trata de neutralidade de rede, privacidade e responsabilidade.

:::enem
Leitura crítica: verificar a fonte, a data, o autor, procurar outras fontes e desconfiar de títulos alarmistas. Questões sobre desinformação aparecem em Linguagens, Sociologia e até na Redação.
:::
` }
    ],
    exercicios: [
      escolha('A expressão “bolha” nas redes sociais se refere a:', ['falta de internet', 'exposição predominante a conteúdos que confirmam as próprias opiniões', 'conteúdo pago', 'censura estatal'], 1, 'Algoritmos reforçam o que já pensamos: **bolha/câmara de eco**.')
    ],
    resumo: ['Comunicação de massa e indústria cultural.', 'Algoritmos priorizam engajamento.', 'Bolhas, desinformação, dados pessoais.', 'LGPD (2018) e Marco Civil (2014).'],
    flashcards: [['LGPD', 'Lei Geral de Proteção de Dados Pessoais (2018).'], ['Câmara de eco', 'Ambiente em que só circulam opiniões semelhantes, reforçando-as.'], ['Marco Civil da Internet', 'Lei de 2014 sobre direitos e deveres no uso da internet no Brasil.']],
    referencias: refs
  })
];
// RNCWEB
