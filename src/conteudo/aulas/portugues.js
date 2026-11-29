// Aulas de Português — texto autoral. RNCWEB
import { portugues as novas } from './partes/linguagens-2.js';
const base = { area: 'linguagens', disciplina: 'portugues', revisao: { status: 'pendente' } };
const matriz = { texto: 'Inep — Matriz de Referência do Enem: Linguagens, Códigos e suas Tecnologias', url: 'https://download.inep.gov.br/download/enem/matriz_referencia.pdf' };

export default [
  {
    ...base, id: 'pt-interpretacao', titulo: 'Interpretação de textos: método para o Enem', tituloCurto: 'Interpretação de Textos', topico: 'pt-interpretacao', ordem: 1,
    duracaoMin: 50, nivel: 'básico', habilidades: ['LC-H18', 'LC-H22', 'LC-H23'], prerequisitos: [],
    resumoCurto: 'Como ler o enunciado, identificar tema, tese e intenção, diferenciar compreensão de interpretação e eliminar alternativas.',
    secoes: [
      { titulo: 'Compreender × interpretar', texto: `
- **Compreender** é entender o que o texto **diz**: as informações explícitas.
- **Interpretar** é perceber o que o texto **sugere**: inferências, intenções, ironias, efeitos de sentido.

O Enem cobra os dois, mas a maior parte das questões de Linguagens é de **interpretação com base no texto**: a resposta precisa ser sustentada por elementos do texto, não pela sua opinião.

:::atencao
A alternativa “verdadeira no mundo” não é necessariamente a correta. A correta é a que o **texto** autoriza.
:::
` },
      { titulo: 'Um método em cinco passos', texto: `
1. **Leia o comando primeiro.** Ele diz o que procurar: tema? intenção do autor? efeito de uma palavra? função da linguagem?
2. **Identifique o gênero e o contexto:** quem escreveu, para quem, onde foi publicado, quando. Um anúncio quer convencer; uma notícia quer informar; um poema trabalha a forma.
3. **Localize tema e tese:** do que o texto fala e o que defende sobre isso.
4. **Volte ao texto para cada alternativa.** Procure a frase que a sustenta.
5. **Elimine pelos erros típicos:** extrapolação, redução, contradição.

:::dica Os três erros das alternativas falsas
- **Extrapolação:** vai além do que o texto diz (“o autor defende que todas as redes devem ser proibidas”).
- **Redução:** pega um detalhe e trata como ideia principal.
- **Contradição:** afirma o oposto do texto.
:::
` },
      { titulo: 'Textos multimodais e intenção', texto: `
Charges, tirinhas, anúncios e infográficos combinam **linguagem verbal e não verbal**. Leia a imagem como texto: expressões, cores, posição dos elementos, o que é exagerado.

:::exemplo Lendo uma charge
Uma charge mostra uma pessoa olhando o celular enquanto atravessa a rua sobre uma faixa de pedestres desenhada como um carregador de bateria.
>> Elementos: celular, faixa transformada em cabo de energia.
>> Relação: a atenção “alimentada” pelo celular toma o lugar da atenção ao trânsito.
=> Crítica: dependência do celular e risco de distração no cotidiano.
:::

:::enem
Habilidades H18, H21, H22 e H23: progressão temática, recursos para persuadir, relação entre textos e intenção do produtor. O enunciado quase sempre traz uma pista sobre a finalidade do texto.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Uma alternativa que pega um detalhe do texto e o apresenta como ideia central comete…', tipo: 'escolha', opcoes: ['extrapolação', 'redução', 'contradição'], resposta: 1, dicas: ['Ela diminui o alcance do texto.'], explicacao: '**Redução**.' },
      { pergunta: 'Qual o primeiro passo recomendado numa questão de interpretação?', tipo: 'escolha', opcoes: ['Ler todas as alternativas', 'Ler o comando da questão', 'Escolher pela opinião pessoal'], resposta: 1, dicas: ['Ele indica o que procurar.'], explicacao: 'Ler o **comando** orienta a leitura.' }
    ],
    resumo: ['Compreender = explícito; interpretar = inferências e intenções.', 'A resposta deve ser sustentada pelo texto.', 'Leia o comando, identifique gênero e contexto, tema e tese.', 'Elimine extrapolação, redução e contradição.', 'Textos multimodais: leia a imagem como parte do texto.'],
    formulas: [],
    flashcards: [
      { frente: 'Extrapolação', verso: 'Alternativa que vai além do que o texto autoriza.' },
      { frente: 'Diferença entre tema e tese', verso: 'Tema: assunto. Tese: ponto de vista defendido sobre o assunto.' },
      { frente: 'Texto multimodal', verso: 'Texto que combina linguagens verbal e não verbal (charge, anúncio, infográfico).' }
    ],
    referencias: [matriz, { texto: 'KOCH, I. V.; ELIAS, V. M. Ler e compreender: os sentidos do texto. São Paulo: Contexto.' }]
  },
  {
    ...base, id: 'pt-funcoes', titulo: 'Funções da linguagem', tituloCurto: 'Funções da linguagem', topico: 'pt-funcoes', ordem: 3,
    duracaoMin: 40, nivel: 'básico', habilidades: ['LC-H19'], prerequisitos: ['pt-interpretacao'],
    resumoCurto: 'Os seis elementos da comunicação e a função que predomina quando o foco cai em cada um deles.',
    secoes: [
      { titulo: 'Os elementos da comunicação', texto: `
Toda comunicação tem: **emissor** (quem fala), **receptor** (quem recebe), **mensagem**, **código** (a língua), **canal** (meio) e **referente** (o assunto, o contexto). A função da linguagem predominante depende de **qual elemento recebe o foco**.

| Foco em… | Função | Marcas | Exemplos |
|---|---|---|---|
| Referente | **referencial** | objetividade, 3ª pessoa | notícia, verbete, texto científico |
| Emissor | **emotiva (expressiva)** | 1ª pessoa, subjetividade, exclamações | diário, depoimento, poema lírico |
| Receptor | **conativa (apelativa)** | imperativo, vocativo, “você” | publicidade, campanhas |
| Canal | **fática** | testar/manter contato | “Alô?”, “Entendeu?”, “Oi, tudo bem?” |
| Código | **metalinguística** | a língua falando de si | dicionário, poema sobre poema |
| Mensagem | **poética** | trabalho com a forma, sons, ritmo | poesia, slogans criativos |
` },
      { titulo: 'Predominância, não exclusividade', texto: `
Um mesmo texto pode ter várias funções; a questão pede a **predominante**.

:::exemplo
“Vacine-se! Proteja quem você ama.”
>> Verbo no imperativo e foco no leitor (“você”).
=> Função **conativa** predominante, típica de campanhas.
:::

:::atencao Metalinguagem não é só dicionário
Um filme sobre como se faz cinema, uma canção que fala sobre compor canções, uma questão que explica o próprio enunciado: todos têm função **metalinguística**.
:::

:::enem
H19 é das habilidades mais cobradas: identificar a função predominante em situações específicas — especialmente conativa (publicidade), metalinguística (poemas sobre o fazer poético) e fática (diálogos e redes sociais).
:::
` }
    ],
    exercicios: [
      { pergunta: 'Um verbete de dicionário que define a palavra “saudade” tem função predominante…', tipo: 'escolha', opcoes: ['emotiva', 'metalinguística', 'fática'], resposta: 1, dicas: ['O código explica o próprio código.'], explicacao: '**Metalinguística**: a língua explicando a língua.' },
      { pergunta: '“Alô? Você está me ouvindo?” — função predominante:', tipo: 'texto', resposta: ['fatica', 'fática'], dicas: ['Foco no canal.'], explicacao: '**Fática**.' }
    ],
    resumo: ['Seis funções ligadas aos seis elementos da comunicação.', 'Referencial: informar; emotiva: expressar o emissor; conativa: convencer o receptor.', 'Fática: canal; metalinguística: código; poética: forma da mensagem.', 'A questão pede a função predominante.'],
    formulas: [],
    flashcards: [
      { frente: 'Função com foco no receptor', verso: 'Conativa (apelativa): imperativo, vocativo.' },
      { frente: 'Função com foco no código', verso: 'Metalinguística.' },
      { frente: 'Função com foco na mensagem', verso: 'Poética.' },
      { frente: 'Função típica de notícias', verso: 'Referencial (denotativa).' }
    ],
    referencias: [matriz, { texto: 'JAKOBSON, R. Linguística e comunicação. São Paulo: Cultrix.' }]
  },
  {
    ...base, id: 'pt-variacao', titulo: 'Variação linguística e preconceito linguístico', tituloCurto: 'Variação linguística', topico: 'pt-variacao', ordem: 5,
    duracaoMin: 40, nivel: 'básico', habilidades: ['LC-H25', 'LC-H26', 'LC-H20'], prerequisitos: [],
    resumoCurto: 'Por que toda língua varia, os tipos de variação, norma-padrão e adequação, e como o Enem aborda o tema.',
    secoes: [
      { titulo: 'Toda língua viva varia', texto: `
Não existe uma única forma “certa” de falar português: a língua muda conforme **lugar**, **grupo social**, **situação** e **época**. Isso é natural e acontece em todas as línguas.

| Tipo | Varia conforme… | Exemplo |
|---|---|---|
| **Diatópica (regional)** | região | “mandioca”, “aipim”, “macaxeira” |
| **Diastrática (social)** | grupo social, idade, profissão | gírias, jargões |
| **Diafásica (situacional)** | grau de formalidade | entrevista de emprego × conversa com amigos |
| **Diacrônica (histórica)** | tempo | “vossa mercê” → “vosmecê” → “você” |
` },
      { titulo: 'Norma-padrão, adequação e preconceito', texto: `
A **norma-padrão** é um modelo de referência usado em situações formais (documentos, redação do Enem). Saber usá-la é importante, mas ela não é “a língua verdadeira” — é uma das variedades.

O conceito-chave é **adequação**: escolher a variedade apropriada à situação. Falar de modo coloquial num churrasco é adequado; escrever coloquialmente num requerimento oficial, não.

:::atencao Preconceito linguístico
Ridicularizar alguém pelo sotaque ou por falar diferente da norma-padrão é **preconceito linguístico**, que geralmente esconde preconceito social e regional. O Enem trata a variação como legítima e cobra esse olhar crítico.
:::

:::enem
Textos com marcas regionais, letras de música, falas de personagens e tirinhas. Perguntas típicas: que marca linguística caracteriza a variedade? Ela é adequada à situação? O texto valoriza ou ironiza a variação?
:::
` }
    ],
    exercicios: [
      { pergunta: 'Usar “você” no lugar de “vossa mercê” ao longo dos séculos é exemplo de variação…', tipo: 'escolha', opcoes: ['diatópica', 'diacrônica', 'diafásica'], resposta: 1, dicas: ['Mudança ao longo do tempo.'], explicacao: 'Variação **diacrônica** (histórica).' },
      { pergunta: 'Escolher a variedade linguística conforme a situação de comunicação é o princípio da…', tipo: 'texto', resposta: ['adequacao', 'adequação'], dicas: ['Não é “certo ou errado”.'], explicacao: '**Adequação**.' }
    ],
    resumo: ['Toda língua varia por região, grupo, situação e tempo.', 'Norma-padrão é uma variedade de prestígio, usada em contextos formais.', 'O critério é adequação, não “certo × errado”.', 'Preconceito linguístico costuma esconder preconceito social.'],
    formulas: [],
    flashcards: [
      { frente: 'Variação diatópica', verso: 'Regional (geográfica).' },
      { frente: 'Variação diafásica', verso: 'Situacional: grau de formalidade.' },
      { frente: 'Preconceito linguístico', verso: 'Discriminação de falantes por usarem variedades diferentes da de prestígio.' }
    ],
    referencias: [matriz, { texto: 'BAGNO, M. Preconceito linguístico. São Paulo: Parábola.' }]
  },
  {
    ...base, id: 'pt-figuras', titulo: 'Figuras de linguagem que mais caem', tituloCurto: 'Figuras de linguagem', topico: 'pt-figuras', ordem: 4,
    duracaoMin: 40, nivel: 'intermediário', habilidades: ['LC-H18', 'LC-H24'], prerequisitos: ['pt-funcoes'],
    resumoCurto: 'Metáfora, metonímia, ironia, antítese, hipérbole e companhia — e o efeito de sentido que cada uma produz.',
    secoes: [
      { titulo: 'Figuras de palavra e de pensamento', texto: `
| Figura | O que faz | Exemplo |
|---|---|---|
| **Comparação** | aproxima com conectivo | “Ela é forte **como** uma rocha.” |
| **Metáfora** | comparação implícita | “Ela é uma rocha.” |
| **Metonímia** | troca por proximidade (autor/obra, parte/todo, marca/produto) | “Li Machado.” “Tomei um copo.” |
| **Antítese** | ideias opostas | “Riso e choro.” |
| **Paradoxo** | opostos que parecem impossíveis juntos | “Amor é fogo que arde sem se ver” (Camões) |
| **Hipérbole** | exagero intencional | “Já te disse mil vezes.” |
| **Eufemismo** | suaviza | “Ele nos deixou.” |
| **Ironia** | diz o contrário do que pensa | “Que belo exemplo de pontualidade!” (para alguém atrasado) |
| **Personificação** | dá características humanas a seres não humanos | “O vento sussurrava.” |
| **Sinestesia** | mistura sentidos | “voz doce”, “cor gritante” |
` },
      { titulo: 'O que o Enem quer de você', texto: `
O Enem raramente pede só o **nome** da figura: pede o **efeito de sentido**. Por que o autor usou uma hipérbole? Para enfatizar a frustração. Por que a ironia numa charge? Para criticar.

:::dica Teste da substituição
Troque a figura por uma expressão literal e veja o que se perde. O que se perdeu é o efeito de sentido que a questão quer.
:::

:::exemplo
Num anúncio de tênis: “Seus pés vão agradecer.”
>> Pés “agradecendo” = personificação.
=> Efeito: aproximar o produto do leitor, sugerindo conforto de forma afetiva e persuasiva.
:::
` }
    ],
    exercicios: [
      { pergunta: '“O Brasil inteiro assistiu ao jogo” — o exagero de “inteiro” é…', tipo: 'escolha', opcoes: ['hipérbole', 'eufemismo', 'antítese'], resposta: 0, dicas: ['Exagero intencional.'], explicacao: '**Hipérbole**.' },
      { pergunta: '“Bebi duas garrafas de suco” (o conteúdo pelo continente) é…', tipo: 'escolha', opcoes: ['metáfora', 'metonímia', 'paradoxo'], resposta: 1, dicas: ['Troca por proximidade.'], explicacao: '**Metonímia**.' }
    ],
    resumo: ['Comparação tem conectivo; metáfora não.', 'Metonímia troca por relação de proximidade.', 'Antítese opõe ideias; paradoxo as junta de forma aparentemente impossível.', 'Ironia diz o contrário; eufemismo suaviza; hipérbole exagera.', 'O Enem cobra o efeito de sentido, não só o nome.'],
    formulas: [],
    flashcards: [
      { frente: 'Diferença entre metáfora e comparação', verso: 'A comparação usa conectivo (como, tal qual); a metáfora não.' },
      { frente: 'Sinestesia', verso: 'Mistura de sensações de sentidos diferentes (“voz aveludada”).' },
      { frente: 'Paradoxo', verso: 'Ideias opostas na mesma afirmação, gerando aparente contradição.' }
    ],
    referencias: [matriz, { texto: 'CEGALLA, D. P. Novíssima gramática da língua portuguesa. São Paulo: Companhia Editora Nacional.' }]
  },
  ...novas
];
