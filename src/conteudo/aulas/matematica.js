// Aulas de Matemática — texto autoral. RNCWEB
import extras from './partes/matematica-2.js';
import novas from './partes/matematica-3.js';

export default [
  {
    id: 'mt-porcentagem',
    titulo: 'Porcentagem do zero: aumentos, descontos e variações',
    tituloCurto: 'Porcentagem',
    area: 'matematica', disciplina: 'matematica', topico: 'mt-porcentagem', ordem: 6,
    duracaoMin: 45, nivel: 'básico',
    habilidades: ['MT-H1', 'MT-H3', 'MT-H4'],
    prerequisitos: ['mt-fracoes'],
    resumoCurto: 'O que “por cento” significa, três formas de calcular, fator multiplicativo e o erro clássico dos aumentos sucessivos.',
    secoes: [
      {
        titulo: 'O que “por cento” quer dizer, de verdade',
        texto: `
Porcentagem é só um jeito padronizado de comparar uma parte com um todo. A palavra já entrega o segredo: **por cento** = “a cada 100”.

Quando alguém diz que 30% dos alunos de uma escola vão de ônibus, está dizendo: *se a escola tivesse exatamente 100 alunos, 30 iriam de ônibus*. A escola pode ter 40 ou 4.000 alunos — a proporção é a mesma.

:::analogia
Pensa numa pizza gigante cortada em 100 fatias iguais. **30%** é pegar 30 dessas fatias. Se a pizza for maior ou menor, cada fatia muda de tamanho, mas 30% continua sendo “30 de cada 100 pedaços”.
:::

Por isso toda porcentagem pode ser escrita de três formas equivalentes:

| Porcentagem | Fração | Decimal |
|---|---|---|
| 50% | [[50 | 100]] = [[1 | 2]] | 0,5 |
| 25% | [[25 | 100]] = [[1 | 4]] | 0,25 |
| 10% | [[10 | 100]] = [[1 | 10]] | 0,1 |
| 1% | [[1 | 100]] | 0,01 |
| 150% | [[150 | 100]] = [[3 | 2]] | 1,5 |

Repara na última linha: porcentagem pode passar de 100%. Se o preço de algo hoje é 150% do preço antigo, ele está **uma vez e meia** mais caro que antes.

:::dica
Para transformar porcentagem em decimal, ande com a vírgula **duas casas para a esquerda**: 37% → 0,37; 4% → 0,04; 120% → 1,2.
:::
`
      },
      {
        titulo: 'Três jeitos de calcular (escolha o que fizer sentido pra você)',
        texto: `
Pergunta: **quanto é 15% de 240?**

### Jeito 1 — fração
15% é [[15 | 100]]. Então calculamos [[15 | 100]] × 240 = [[3600 | 100]] = **36**.

### Jeito 2 — decimal
15% = 0,15. Então 0,15 × 240 = **36**. Esse é o mais rápido quando você já tem calculadora mental de decimais.

### Jeito 3 — partir em pedaços fáceis
Esse é o favorito de quem não gosta de conta: 10% de 240 é 24 (basta tirar um zero / andar a vírgula uma casa). 5% é metade de 10%, então 12. Somando: 15% = 10% + 5% = 24 + 12 = **36**.

:::analogia
O jeito 3 é igual a pagar uma conta de R$ 15 com uma nota de 10 e uma de 5. Você monta a porcentagem difícil com porcentagens fáceis: 10%, 5%, 1%, 50%, 25%.
:::

:::exemplo Calculando sem calculadora
Uma loja vende um tênis por R$ 280 e oferece 35% de desconto no Pix. De quanto é o desconto?
>> 10% de 280 = 28.
>> 30% = 3 × 10% = 84.
>> 5% = metade de 10% = 14.
>> 35% = 30% + 5% = 84 + 14 = 98.
=> O desconto é de R$ 98, e o tênis sai por 280 − 98 = R$ 182.
:::

### E quando a pergunta é ao contrário?
“**18 é quantos por cento de 72?**” Aqui você quer a razão parte/todo:

:::formula
porcentagem = [[parte | todo]] × 100%
:::

[[18 | 72]] = 0,25 → **25%**.

:::atencao
Muita gente divide ao contrário ([[72 | 18]] = 4) e responde 400%. Antes de dividir, pergunte: *quem é o todo?* O todo é sempre aquilo que vem depois do “de” (“18 é quantos por cento **de 72**”).
:::
`
      },
      {
        titulo: 'Aumentos e descontos: o truque do fator multiplicativo',
        texto: `
Aqui mora o pulo do gato que o ENEM adora. Em vez de calcular a porcentagem e depois somar ou subtrair, multiplique **direto** pelo fator.

- Aumentar 20% é ficar com 100% + 20% = 120% do valor → multiplicar por **1,2**.
- Dar 20% de desconto é ficar com 100% − 20% = 80% do valor → multiplicar por **0,8**.

:::formula Fator multiplicativo
aumento de i% → valor × (1 + [[i | 100]])
desconto de i% → valor × (1 − [[i | 100]])
:::

:::exemplo
Um salário de R$ 2.500 teve reajuste de 6%. Qual o novo salário?
>> O novo salário é 106% do antigo, então o fator é 1,06.
>> 2.500 × 1,06 = 2.650.
=> R$ 2.650,00.
:::

Brinque com o simulador abaixo: mude o valor e a porcentagem e veja o fator funcionando.
`,
        laboratorio: 'porcentagem'
      },
      {
        titulo: 'Aumentos sucessivos: o erro que mais derruba gente',
        texto: `
Se um produto sobe 20% e depois sobe mais 20%, ele subiu 40%? **Não.**

O segundo aumento é calculado sobre o preço **já aumentado**. Vamos testar com R$ 100:

1. Primeiro aumento: 100 × 1,2 = 120.
2. Segundo aumento: 120 × 1,2 = 144.

Aumento total: de 100 para 144 → **44%**, não 40%. Os fatores se **multiplicam**: 1,2 × 1,2 = 1,44.

:::atencao Desconto depois de aumento não volta ao preço original
Sobe 25% e depois cai 25%: 100 × 1,25 × 0,75 = 93,75. O preço final é **menor** que o original! O desconto foi aplicado sobre uma base maior.
:::

:::formula Aumentos e descontos sucessivos
fator total = f₁ × f₂ × f₃ × …
:::

:::conexao
É exatamente a lógica dos **juros compostos** (Matemática Financeira) e do crescimento de populações de bactérias (Biologia): cada período multiplica o valor anterior pelo mesmo fator.
:::
`
      },
      {
        titulo: 'Variação percentual × pontos percentuais',
        texto: `
Uma notícia diz: “o desemprego caiu de 10% para 8%”. Caiu 2%? Depende do que você está medindo.

- Em **pontos percentuais (p.p.)**, a queda foi de 10 − 8 = **2 p.p.** — é a diferença direta entre as duas taxas.
- Em **variação percentual**, a queda foi de [[2 | 10]] = 0,2 = **20%** — porque 2 é 20% do valor inicial 10.

:::formula Variação percentual
variação = [[valor final − valor inicial | valor inicial]] × 100%
:::

Se der positivo, foi aumento; se der negativo, foi queda.

:::enem
O ENEM costuma trazer gráficos de notícia (inflação, desmatamento, consumo de energia) e pedir a variação percentual entre dois anos. Também aparece muito a pergunta “qual era o preço **antes** do aumento?” — aí você **divide** pelo fator: se depois de subir 12% custa R$ 336, antes custava 336 ÷ 1,12 = R$ 300.
:::
`
      },
      {
        titulo: 'Checklist mental para qualquer questão de porcentagem',
        texto: `
1. **Quem é o todo?** (a base sobre a qual a porcentagem incide)
2. É aumento, desconto ou comparação? Escreva o **fator**.
3. Tem mais de uma etapa? **Multiplique os fatores**, nunca some as porcentagens.
4. A pergunta quer o valor **antes**? Divida pelo fator.
5. A resposta faz sentido? Desconto não pode deixar algo mais caro; 10% de um número tem que ser bem menor que ele.

:::dica Teste da razoabilidade
O ENEM costuma colocar entre as alternativas os erros clássicos (somar porcentagens, dividir pelo todo errado). Estimar a resposta antes de calcular já elimina metade das opções.
:::
`
      }
    ],
    exercicios: [
      {
        pergunta: 'Quanto é 35% de 60?',
        tipo: 'numero', resposta: 21,
        dicas: ['10% de 60 é 6.', '30% é três vezes 10%, e 5% é metade de 10%.'],
        explicacao: '10% = 6, então 30% = 18 e 5% = 3. Logo 35% = 18 + 3 = **21**. Ou direto: 0,35 × 60 = 21.'
      },
      {
        pergunta: 'Uma camiseta custava R$ 80 e passou a custar R$ 92. Qual foi o aumento percentual?',
        tipo: 'numero', resposta: 15, unidade: '%',
        dicas: ['O aumento em reais foi 92 − 80.', 'Divida o aumento pelo preço **inicial**.'],
        explicacao: 'Aumento de R$ 12. [[12 | 80]] = 0,15 = **15%**.'
      },
      {
        pergunta: 'Um produto teve dois descontos sucessivos de 10%. Qual o desconto total equivalente?',
        tipo: 'escolha', opcoes: ['20%', '19%', '18%', '21%'], resposta: 1,
        dicas: ['Cada desconto de 10% multiplica o preço por 0,9.', 'Calcule 0,9 × 0,9 e compare com 1.'],
        explicacao: '0,9 × 0,9 = 0,81. O preço final é 81% do original, então o desconto total foi de **19%** — e não 20%.'
      },
      {
        pergunta: 'Depois de um aumento de 25%, uma passagem passou a custar R$ 5,00. Quanto custava antes?',
        tipo: 'numero', resposta: 4, unidade: 'R$',
        dicas: ['Preço antigo × 1,25 = 5.', 'Para desfazer uma multiplicação, divida.'],
        explicacao: '5 ÷ 1,25 = **4**. Conferindo: 4 × 1,25 = 5. ✔'
      }
    ],
    resumo: [
      'Porcentagem é uma razão com denominador 100: 37% = [[37 | 100]] = 0,37.',
      'Para achar a porcentagem de uma parte: [[parte | todo]] × 100%.',
      'Aumento de i% → multiplicar por (1 + i/100); desconto de i% → multiplicar por (1 − i/100).',
      'Aumentos e descontos sucessivos: **multiplique os fatores**, nunca some as porcentagens.',
      'Para achar o valor antes de um aumento ou desconto, **divida** pelo fator.',
      'Pontos percentuais medem a diferença entre taxas; variação percentual mede quanto essa diferença representa do valor inicial.'
    ],
    formulas: [
      { nome: 'Parte de um todo', expressao: 'parte = [[p | 100]] × todo' },
      { nome: 'Taxa percentual', expressao: 'p = [[parte | todo]] × 100%' },
      { nome: 'Fator de aumento', expressao: 'f = 1 + [[i | 100]]' },
      { nome: 'Fator de desconto', expressao: 'f = 1 − [[i | 100]]' },
      { nome: 'Variação percentual', expressao: '[[V_{f} − V_{i} | V_{i}]] × 100%' }
    ],
    flashcards: [
      { frente: 'O que significa “por cento”?', verso: 'A cada 100. 30% = 30 de cada 100 = [[30 | 100]] = 0,3.' },
      { frente: 'Como transformar 7% em decimal?', verso: 'Ande com a vírgula duas casas para a esquerda: 0,07.' },
      { frente: 'Fator multiplicativo de um aumento de 18%', verso: '1,18' },
      { frente: 'Fator multiplicativo de um desconto de 35%', verso: '0,65' },
      { frente: 'Dois aumentos sucessivos de 10% equivalem a quanto?', verso: '1,1 × 1,1 = 1,21 → aumento de 21%.' },
      { frente: 'Como achar o preço antes de um aumento de 20% se agora custa R$ 60?', verso: 'Divida pelo fator: 60 ÷ 1,2 = R$ 50.' },
      { frente: 'Taxa caiu de 12% para 9%: quantos pontos percentuais?', verso: '3 p.p. (e variação percentual de −25%).' },
      { frente: 'Fórmula da variação percentual', verso: '(final − inicial) ÷ inicial × 100%' }
    ],
    referencias: [
      { texto: 'Inep — Matriz de Referência do Enem: Matemática e suas Tecnologias (H1, H3, H4)', url: 'https://download.inep.gov.br/download/enem/matriz_referencia.pdf' },
      { texto: 'IEZZI, G. et al. Fundamentos de Matemática Elementar, vol. 11 — Matemática comercial.' },
      { texto: 'IBGE — explicação sobre índices de preços e variação percentual (IPCA)', url: 'https://www.ibge.gov.br/explica/inflacao.php' }
    ],
    revisao: { status: 'pendente' }
  },
  ...extras,
  ...novas
];
