// Redação: introdução, desenvolvimento e coesão — as três peças que faltavam. RNCWEB
import { aula, escolha, REF } from './fabrica.js';

const refs = [REF.cartilha, REF.koch];

export default [
  aula('rd-introducao', {
    titulo: 'Introdução: contextualização e tese',
    duracaoMin: 35,
    prerequisitos: ['rd-estrutura'],
    resumoCurto: 'Como abrir a redação: estratégias de contextualização, tese clara e anúncio dos argumentos, com exemplos e armadilhas.',
    secoes: [
      { titulo: 'As três partes da introdução', texto: `
Uma boa introdução tem, em 4 a 6 linhas:

1. **Contextualização**: situa o tema com um repertório (dado, fato histórico, citação, referência cultural) **ligado ao tema**.
2. **Tese**: sua posição sobre o problema — o que você vai defender.
3. **Anúncio dos argumentos**: os dois eixos que serão desenvolvidos.

:::exemplo Tema: desafios para combater a desinformação no Brasil
>> Contextualização: “Na obra ‘1984’, George Orwell descreve um Estado que reescreve a verdade conforme seus interesses.”
>> Ponte: “Fora da ficção, a manipulação de informações ganhou escala com as redes sociais no Brasil.”
=> Tese e anúncio: “Esse cenário decorre da baixa educação midiática e da lógica de engajamento das plataformas.”
:::
` },
      { titulo: 'Estratégias e armadilhas', texto: `
Estratégias de abertura: **alusão histórica**, **citação** de autor, **dado estatístico** de fonte confiável, **referência a obra** (livro, filme, série), **definição** de conceito, **comparação** com outro país.

:::atencao
- Repertório **solto** (“Como dizia Platão…” sem relação com o tema) não pontua bem na Competência 2.
- Evite perguntas retóricas e frases genéricas (“Desde os primórdios da humanidade…”).
- Não use a introdução para já dar a solução: ela é o lugar da **tese**, não da proposta.
:::

:::enem
A tese precisa responder ao **recorte** do tema. Se o tema é “desafios para a valorização de comunidades tradicionais”, falar só de “preconceito no Brasil” em geral é tangenciar.
:::
` }
    ],
    exercicios: [
      escolha('Qual elemento NÃO deve aparecer na introdução?', ['Contextualização do tema', 'Tese', 'Anúncio dos argumentos', 'Detalhamento da proposta de intervenção'], 3, 'A proposta completa fica na **conclusão**.'),
      escolha('Repertório que pontua bem na redação deve ser:', ['qualquer citação famosa', 'legitimado, pertinente ao tema e bem articulado', 'sempre um dado numérico', 'em língua estrangeira'], 1, 'A Competência 2 valoriza repertório **legitimado, pertinente e produtivo**.')
    ],
    resumo: ['Introdução: contextualização + tese + anúncio.', 'Repertório precisa ter ponte com o tema.', 'Evite frases genéricas e perguntas retóricas.', 'A tese responde ao recorte do tema.'],
    flashcards: [['Três elementos da introdução', 'Contextualização, tese e anúncio dos argumentos.'], ['Repertório “de bolso” mal usado', 'Citação sem relação real com o tema.'], ['Onde fica a proposta de intervenção?', 'Na conclusão.']],
    referencias: refs
  }),
  aula('rd-desenvolvimento', {
    titulo: 'Desenvolvimento: argumentação e repertório',
    duracaoMin: 40,
    prerequisitos: ['rd-introducao'],
    resumoCurto: 'A estrutura de cada parágrafo de desenvolvimento: tópico frasal, fundamentação, análise e fechamento, com exemplo comentado.',
    secoes: [
      { titulo: 'O parágrafo em quatro movimentos', texto: `
Cada desenvolvimento defende **um** argumento anunciado na introdução:

1. **Tópico frasal**: a ideia do parágrafo, com conectivo de abertura (“Em primeiro lugar,”).
2. **Fundamentação**: repertório que sustenta a ideia (dado, autor, lei, fato histórico).
3. **Análise**: **explique** por que o repertório prova o argumento — é aqui que se ganha nota.
4. **Fechamento**: retome a tese (“Dessa forma, …”).

:::exemplo Desenvolvimento comentado
>> Tópico: “Em primeiro lugar, a baixa educação midiática favorece a circulação de notícias falsas.”
>> Fundamentação: “Segundo o filósofo Zygmunt Bauman, a modernidade líquida torna as relações e as informações efêmeras.”
>> Análise: “Nesse contexto, conteúdos são consumidos rapidamente e sem checagem, pois a escola raramente ensina a verificar fontes, o que torna o cidadão vulnerável a manipulações.”
=> Fechamento: “Assim, a ausência de formação crítica perpetua a desinformação.”
:::
` },
      { titulo: 'Erros que derrubam a nota', texto: `
- **Repertório sem análise**: citar e pular para outra ideia.
- **Argumento genérico** que serviria para qualquer tema.
- **Parágrafos que não conversam** com a tese.
- **Senso comum** (“todo mundo sabe que…”) no lugar de argumento.
- **Dois argumentos no mesmo parágrafo** sem aprofundar nenhum.

:::dica
Pergunte-se ao fim de cada parágrafo: “Se eu tirar o repertório, minha explicação ainda prova algo?” Se não, falta **análise**.
:::
` }
    ],
    exercicios: [
      escolha('Qual etapa do parágrafo de desenvolvimento mais diferencia uma redação mediana de uma excelente?', ['Tópico frasal', 'Análise do repertório', 'Uso de palavras difíceis', 'Número de citações'], 1, 'A **análise** mostra o raciocínio e liga repertório ao argumento.')
    ],
    resumo: ['Um argumento por parágrafo.', 'Tópico frasal → fundamentação → análise → fechamento.', 'Repertório sem análise vale pouco.', 'Evite senso comum e argumentos genéricos.'],
    flashcards: [['Tópico frasal', 'Frase que apresenta a ideia central do parágrafo.'], ['O que é “análise” no desenvolvimento?', 'Explicar como o repertório comprova o argumento.'], ['Quantos argumentos por parágrafo?', 'Um, bem aprofundado.']],
    referencias: refs
  }),
  aula('rd-coesao', {
    titulo: 'Coesão e conectivos na redação (Competência 4)',
    duracaoMin: 30,
    prerequisitos: ['rd-desenvolvimento'],
    resumoCurto: 'Conectivos entre e dentro dos parágrafos, retomadas sem repetição e os erros que custam pontos na Competência 4.',
    secoes: [
      { titulo: 'Conectivos estratégicos', texto: `
A Competência 4 avalia a articulação: **entre parágrafos**, **entre períodos** e **dentro dos períodos**.

| Posição | Exemplos |
|---|---|
| Início do D1 | Em primeiro lugar, Primordialmente, De início |
| Início do D2 | Além disso, Ademais, Somado a isso, Outrossim |
| Oposição | Entretanto, Todavia, No entanto |
| Causa/explicação | Isso porque, visto que, uma vez que |
| Conclusão | Portanto, Dessa forma, Diante do exposto |

:::atencao
Conectivo usado com valor **errado** é pior que nenhum: “Entretanto” (oposição) para somar ideias quebra a coerência.
:::
` },
      { titulo: 'Retomadas e repetições', texto: `
Evite repetir as mesmas palavras. Use:

- **pronomes**: “esse cenário”, “tal problema”, “isso”;
- **sinônimos e hiperônimos**: “a internet” → “as redes digitais” → “o ambiente virtual”;
- **expressões resumitivas**: “essa conjuntura”, “o quadro descrito”.

:::enem
A nota máxima na Competência 4 exige **repertório diversificado** de recursos coesivos e **ausência de inadequações**. Variar só os conectivos de abertura não basta: a coesão dentro dos períodos também conta.
:::
` }
    ],
    exercicios: [
      escolha('Qual conectivo é adequado para iniciar o segundo parágrafo de desenvolvimento, somando um novo argumento?', ['Entretanto', 'Além disso', 'Portanto', 'Embora'], 1, '**Além disso** indica adição.'),
      escolha('Para evitar repetir “desinformação”, uma retomada adequada seria:', ['ela mesma', 'esse fenômeno', 'aquilo lá', 'a coisa'], 1, '**Esse fenômeno** é expressão resumitiva adequada ao registro formal.')
    ],
    resumo: ['Competência 4: articulação entre e dentro dos parágrafos.', 'Conectivo com valor errado quebra a coerência.', 'Retome com pronomes, sinônimos e expressões resumitivas.', 'Diversidade sem inadequações = nota alta.'],
    flashcards: [['Conectivo de adição para o D2', 'Além disso / Ademais.'], ['Expressão resumitiva', 'Retoma uma ideia inteira: “esse cenário”, “tal quadro”.'], ['O que a Competência 4 avalia?', 'Mecanismos linguísticos de coesão.']],
    referencias: refs
  })
];
