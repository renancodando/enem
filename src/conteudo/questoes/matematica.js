// Questões autorais de Matemática — inéditas, escritas no estilo do Enem. Não são questões do Inep. RNCWEB
import extras from './partes/matematica-2.js';

const q = (dados) => ({ area: 'matematica', disciplina: 'matematica', autoral: true, ...dados });

export default [
  q({
    id: 'mt-001', topico: 'mt-porcentagem', aula: 'mt-porcentagem', habilidade: 'MT-H3', dificuldade: 1,
    enunciado: `Uma papelaria anuncia: “Na compra de qualquer mochila, 15% de desconto à vista”. Uma estudante escolheu uma mochila de R$ 160,00 e vai pagar à vista.

Quanto ela vai pagar pela mochila?`,
    alternativas: ['R$ 24,00', 'R$ 136,00', 'R$ 145,00', 'R$ 140,00', 'R$ 184,00'],
    correta: 1,
    resolucao: `Desconto de 15% significa pagar 85% do preço. Fator: 0,85.

160 × 0,85 = **136**. Outra forma: 10% de 160 = 16; 5% = 8; desconto = 24; preço final = 160 − 24 = 136.`,
    porQue: [
      'R$ 24,00 é o valor do desconto, não o preço a pagar.',
      'Correta: 160 × 0,85 = 136.',
      'Subtraiu R$ 15 em vez de 15% do preço.',
      'Calculou 12,5% de desconto (R$ 20), confundindo a porcentagem.',
      'Somou o desconto ao preço, como se fosse um acréscimo.'
    ]
  }),
  q({
    id: 'mt-002', topico: 'mt-porcentagem', aula: 'mt-porcentagem', habilidade: 'MT-H4', dificuldade: 2,
    enunciado: `O preço de um litro de leite subiu 10% em março e mais 10% em abril. Um comerciante afirmou que, no acumulado dos dois meses, o leite ficou 20% mais caro.

A afirmação do comerciante está`,
    alternativas: [
      'correta, porque 10% + 10% = 20%.',
      'incorreta, porque o aumento acumulado foi de 21%.',
      'incorreta, porque o aumento acumulado foi de 19%.',
      'incorreta, porque o aumento acumulado foi de 100%.',
      'correta, porque os dois aumentos têm o mesmo percentual.'
    ],
    correta: 1,
    resolucao: `Aumentos sucessivos multiplicam fatores: 1,10 × 1,10 = 1,21. O preço final é 121% do inicial, ou seja, **21% de aumento**. O segundo aumento incide sobre um preço já aumentado.`,
    porQue: [
      'Somar porcentagens sucessivas é o erro clássico: o segundo aumento é sobre uma base maior.',
      'Correta: 1,1 × 1,1 = 1,21.',
      '19% seria o resultado de dois descontos de 10%, não de dois aumentos.',
      'Não há base para 100%; seria preciso dobrar o preço.',
      'Ter o mesmo percentual não permite somá-los.'
    ]
  }),
  q({
    id: 'mt-003', topico: 'mt-porcentagem', aula: 'mt-porcentagem', habilidade: 'MT-H1', dificuldade: 2,
    enunciado: `Em uma cidade, a taxa de abandono escolar no ensino médio caiu de 8% para 6% entre dois anos.

Em relação à taxa inicial, essa redução corresponde a uma queda de`,
    alternativas: ['2%', '6%', '25%', '33%', '75%'],
    correta: 2,
    resolucao: `A diferença entre as taxas é de 2 **pontos percentuais**. Mas a pergunta é “em relação à taxa inicial”: [[2 | 8]] = 0,25 = **25%**.`,
    porQue: [
      '2 é a diferença em pontos percentuais, não a variação relativa.',
      '6% é a taxa final.',
      'Correta: 2 ÷ 8 = 0,25.',
      'Dividiu 2 pela taxa final (6), e não pela inicial.',
      '75% é a razão entre a taxa final e a inicial (6 ÷ 8), não a queda.'
    ]
  }),
  q({
    id: 'mt-004', topico: 'mt-porcentagem', aula: 'mt-porcentagem', habilidade: 'MT-H3', dificuldade: 2,
    enunciado: `Após um reajuste de 12%, a mensalidade de um cursinho comunitário passou a ser R$ 84,00.

Qual era o valor da mensalidade antes do reajuste?`,
    alternativas: ['R$ 72,00', 'R$ 73,92', 'R$ 10,08', 'R$ 75,00', 'R$ 94,08'],
    correta: 3,
    resolucao: `Valor antigo × 1,12 = 84. Logo, valor antigo = 84 ÷ 1,12 = **75**. Conferindo: 75 × 1,12 = 84. ✔`,
    porQue: [
      'Subtraiu R$ 12 em vez de desfazer um aumento de 12%.',
      'Calculou 12% de desconto sobre 84 (84 × 0,88); um desconto não desfaz um aumento de mesma taxa.',
      'R$ 10,08 é 12% de 84 — um valor de reajuste calculado sobre a base errada, não a mensalidade.',
      'Correta: 84 ÷ 1,12 = 75.',
      'Aplicou um novo aumento de 12% sobre 84.'
    ]
  }),
  q({
    id: 'mt-005', topico: 'mt-porcentagem', aula: 'mt-porcentagem', habilidade: 'MT-H5', dificuldade: 3,
    enunciado: `Uma loja oferece duas promoções para um fone de ouvido de R$ 200,00:

- **Promoção I:** desconto de 30% no preço.
- **Promoção II:** desconto de 20% e, sobre o valor já descontado, mais 10% no pagamento via Pix.

Um cliente que paga via Pix e escolhe a promoção mais vantajosa economiza, em relação à outra promoção,`,
    alternativas: ['R$ 0,00, pois as promoções são equivalentes.', 'R$ 4,00', 'R$ 20,00', 'R$ 56,00', 'R$ 60,00'],
    correta: 1,
    resolucao: `Promoção I: 200 × 0,70 = **R$ 140**.

Promoção II: 200 × 0,80 × 0,90 = 200 × 0,72 = **R$ 144**.

A Promoção I é mais vantajosa e a economia é de 144 − 140 = **R$ 4,00**.`,
    porQue: [
      'Os descontos sucessivos de 20% e 10% equivalem a 28%, não 30%.',
      'Correta: R$ 144 − R$ 140 = R$ 4.',
      'R$ 20 seria 10% do preço cheio; o desconto do Pix incide sobre R$ 160, e a pergunta é a diferença entre as promoções.',
      'R$ 56 é o desconto total da Promoção II, não a diferença entre as duas.',
      'R$ 60 é o desconto total da Promoção I, não a diferença entre as duas.'
    ]
  }),
  ...extras
];
