// Aulas de Matemática (parte 2) — texto autoral. RNCWEB
const base = { area: 'matematica', disciplina: 'matematica', revisao: { status: 'pendente' } };
const ref = { texto: 'Inep — Matriz de Referência do Enem: Matemática e suas Tecnologias', url: 'https://download.inep.gov.br/download/enem/matriz_referencia.pdf' };

export default [
  {
    ...base, id: 'mt-fracoes', titulo: 'Frações e decimais do zero', tituloCurto: 'Frações e decimais', topico: 'mt-fracoes', ordem: 2,
    duracaoMin: 40, nivel: 'básico', habilidades: ['MT-H1', 'MT-H3'], prerequisitos: [],
    resumoCurto: 'O que uma fração representa, como comparar, somar, multiplicar e dividir — e como transformar em decimal sem medo.',
    secoes: [
      { titulo: 'Fração é um pedaço de um inteiro', texto: `
Uma fração [[a | b]] diz duas coisas: o **denominador** (b, embaixo) conta em quantas partes iguais o inteiro foi dividido; o **numerador** (a, em cima) conta quantas dessas partes você pegou.

:::analogia
Uma barra de chocolate com 8 quadradinhos. Comeu 3? Você comeu [[3 | 8]] da barra. O 8 é “o tamanho de cada pedaço”, o 3 é “quantos pedaços”.
:::

Fração também é **divisão**: [[3 | 4]] = 3 ÷ 4 = 0,75. E é **razão**: “3 em cada 4 estudantes”. São três leituras da mesma coisa — o Enem usa as três.

:::atencao
Pedaços precisam ser **iguais**. Se você corta uma pizza em 4 pedaços de tamanhos diferentes, um pedaço não é [[1 | 4]].
:::
` },
      { titulo: 'Frações equivalentes e simplificação', texto: `
Multiplicar ou dividir numerador e denominador pelo **mesmo número** não muda o valor:

:::formula
[[1 | 2]] = [[2 | 4]] = [[4 | 8]] = [[50 | 100]]
:::

Simplificar é dividir os dois pelo mesmo divisor até não dar mais: [[18 | 24]] → (÷6) → [[3 | 4]].

### Comparar frações
- Mesmo denominador: maior numerador, maior fração.
- Denominadores diferentes: transforme em decimal (divida) ou iguale os denominadores.

:::exemplo Quem comeu mais?
Ana comeu [[2 | 3]] de uma torta e Bruno comeu [[3 | 5]] de outra igual. Quem comeu mais?
>> Em decimal: [[2 | 3]] ≈ 0,667 e [[3 | 5]] = 0,6.
>> Ou iguale denominadores (15): [[10 | 15]] e [[9 | 15]].
=> Ana comeu mais.
:::
` },
      { titulo: 'As quatro operações', texto: `
### Soma e subtração: precisa de denominador igual
Você não soma “terços” com “quartos” diretamente, assim como não soma metros com centímetros sem converter.

:::exemplo
[[1 | 3]] + [[1 | 4]] = ?
>> Denominador comum: 12 (o MMC de 3 e 4).
>> [[1 | 3]] = [[4 | 12]] e [[1 | 4]] = [[3 | 12]].
=> [[4 | 12]] + [[3 | 12]] = [[7 | 12]].
:::

### Multiplicação: em cima com em cima, embaixo com embaixo
[[2 | 3]] × [[3 | 5]] = [[6 | 15]] = [[2 | 5]]. Dica: “[[2 | 3]] **de** [[3 | 5]]” — o “de” vira multiplicação.

### Divisão: multiplique pelo inverso da segunda
[[3 | 4]] ÷ [[1 | 2]] = [[3 | 4]] × [[2 | 1]] = [[6 | 4]] = 1,5. Faz sentido: em [[3 | 4]] de pizza cabem 1,5 metades.

:::atencao
O erro clássico é somar direto: [[1 | 3]] + [[1 | 4]] ≠ [[2 | 7]]. Teste o absurdo: [[1 | 2]] + [[1 | 2]] daria [[2 | 4]] = [[1 | 2]]… meia pizza mais meia pizza não pode dar meia pizza!
:::
` },
      { titulo: 'Decimais e conversões rápidas', texto: `
Decimais são frações com denominador 10, 100, 1000… 0,35 = [[35 | 100]]. Para converter fração em decimal, divida; para converter decimal em fração, use a potência de 10 e simplifique.

| Fração | Decimal | Porcentagem |
|---|---|---|
| [[1 | 2]] | 0,5 | 50% |
| [[1 | 4]] | 0,25 | 25% |
| [[3 | 4]] | 0,75 | 75% |
| [[1 | 5]] | 0,2 | 20% |
| [[1 | 8]] | 0,125 | 12,5% |
| [[1 | 3]] | 0,333… | ≈ 33,3% |

:::enem
Frações aparecem em receitas, mapas, misturas de tintas, divisão de contas e probabilidade. Muitas questões ficam fáceis quando você troca a fração pelo decimal (ou o contrário) no momento certo.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Quanto é [[2 | 5]] + [[1 | 10]]? Responda em decimal.', tipo: 'numero', resposta: 0.5, dicas: ['Denominador comum: 10.', '[[2 | 5]] = [[4 | 10]].'], explicacao: '[[4 | 10]] + [[1 | 10]] = [[5 | 10]] = **0,5**.' },
      { pergunta: 'Uma receita pede [[3 | 4]] de xícara de açúcar. Você vai fazer meia receita. Quanto de açúcar?', tipo: 'escolha', opcoes: ['[[3 | 8]] de xícara', '[[1 | 4]] de xícara', '[[3 | 2]] de xícara', '[[1 | 2]] de xícara'], resposta: 0, dicas: ['“Metade de” vira multiplicação por [[1 | 2]].'], explicacao: '[[1 | 2]] × [[3 | 4]] = [[3 | 8]] de xícara.' },
      { pergunta: 'Quanto é 2 ÷ [[1 | 4]]?', tipo: 'numero', resposta: 8, dicas: ['Dividir por uma fração é multiplicar pelo inverso.', 'O inverso de [[1 | 4]] é 4.'], explicacao: '2 × 4 = **8**. Em 2 pizzas cabem 8 quartos.' }
    ],
    resumo: ['Denominador = em quantas partes iguais; numerador = quantas partes.', 'Soma e subtração exigem denominador comum (MMC).', 'Multiplicação: numerador × numerador e denominador × denominador.', 'Divisão: multiplique pelo inverso da segunda fração.', 'Fração, decimal e porcentagem são três formas do mesmo número.'],
    formulas: [{ nome: 'Divisão de frações', expressao: '[[a | b]] ÷ [[c | d]] = [[a | b]] × [[d | c]]' }, { nome: 'Soma com denominadores diferentes', expressao: '[[a | b]] + [[c | d]] = [[ad + bc | bd]]' }],
    flashcards: [
      { frente: 'O que o denominador indica?', verso: 'Em quantas partes iguais o inteiro foi dividido.' },
      { frente: 'Como somar [[1 | 3]] + [[1 | 6]]?', verso: 'Denominador comum 6: [[2 | 6]] + [[1 | 6]] = [[3 | 6]] = [[1 | 2]].' },
      { frente: 'Como dividir por uma fração?', verso: 'Multiplique pelo inverso dela.' },
      { frente: '[[1 | 8]] em decimal', verso: '0,125' },
      { frente: '0,35 em fração simplificada', verso: '[[7 | 20]]' }
    ],
    referencias: [ref, { texto: 'Portal da OBMEP — módulo de frações (videoaulas gratuitas)', url: 'https://portaldaobmep.impa.br' }]
  },
  {
    ...base, id: 'mt-razao-proporcao', titulo: 'Razão, proporção e regra de três', tituloCurto: 'Regra de três', topico: 'mt-razao-proporcao', ordem: 5,
    duracaoMin: 45, nivel: 'básico', habilidades: ['MT-H15', 'MT-H16'], prerequisitos: ['mt-fracoes'],
    resumoCurto: 'Grandezas diretamente e inversamente proporcionais, regra de três simples e composta, com o teste que evita o erro mais comum.',
    secoes: [
      { titulo: 'Razão: comparar por divisão', texto: `
Razão é a comparação entre duas grandezas por meio de uma divisão. Se uma turma tem 12 meninas e 18 meninos, a razão de meninas para meninos é [[12 | 18]] = [[2 | 3]]: para cada 2 meninas, há 3 meninos.

Razões famosas no Enem:
- **Velocidade** = [[distância | tempo]] (km/h).
- **Densidade demográfica** = [[habitantes | área]] (hab/km²).
- **Escala** = [[medida no desenho | medida real]].
- **Consumo** = [[distância | litros]] (km/L).

:::atencao
A ordem importa: “meninas **para** meninos” é [[12 | 18]]; “meninos para meninas” é [[18 | 12]].
:::
` },
      { titulo: 'Proporção e as duas relações entre grandezas', texto: `
**Proporção** é a igualdade entre duas razões: [[2 | 3]] = [[8 | 12]]. Nela vale a propriedade fundamental: **produto dos meios = produto dos extremos** (2 × 12 = 3 × 8).

### Diretamente proporcionais
Quando uma dobra, a outra dobra. Ex.: quantidade de pães e preço total.

### Inversamente proporcionais
Quando uma dobra, a outra cai pela metade. Ex.: número de pedreiros e tempo para levantar um muro (supondo que todos trabalham no mesmo ritmo).

:::analogia
Diretamente: “quanto mais, mais”. Inversamente: “quanto mais, menos” — mais gente dividindo a pizza, menos pizza pra cada um.
:::
` },
      { titulo: 'Regra de três simples, sem decorar setinha', texto: `
:::exemplo Direta
Com 4 litros de tinta pinto 30 m². Quantos litros para 75 m²?
>> Mais área → mais tinta: diretamente proporcionais.
>> [[4 | 30]] = [[x | 75]] → 30x = 300.
=> x = 10 litros.
:::

:::exemplo Inversa
5 torneiras iguais enchem um tanque em 12 h. Em quanto tempo 3 torneiras enchem?
>> Menos torneiras → mais tempo: inversamente proporcionais.
>> Na inversa, o **produto** é constante: 5 × 12 = 3 × x.
=> x = 20 h.
:::

:::dica Teste da razoabilidade
Antes de calcular, pergunte: a resposta deve ser **maior ou menor** que o valor que eu tenho? Se 3 torneiras dessem 7,2 h (menos que 12), algo está errado — com menos torneiras tem que demorar mais.
:::
` },
      { titulo: 'Regra de três composta', texto: `
Quando há três ou mais grandezas, compare cada uma com a incógnita **separadamente**, mantendo as outras fixas.

:::exemplo
6 máquinas produzem 900 peças em 5 dias. Quantas peças 8 máquinas produzem em 3 dias?
>> Peças × máquinas: mais máquinas, mais peças (direta).
>> Peças × dias: mais dias, mais peças (direta).
>> x = 900 × [[8 | 6]] × [[3 | 5]].
=> x = 900 × 0,8 = 720 peças.
:::

:::enem
O Enem gosta de regra de três “disfarçada”: receitas para mais pessoas, consumo de combustível, dosagem de remédio por peso corporal, mapas e maquetes. Identifique as grandezas, classifique (direta ou inversa) e só depois calcule.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Um carro faz 14 km por litro. Quantos litros ele gasta em 315 km?', tipo: 'numero', resposta: 22.5, unidade: 'L', dicas: ['Diretamente proporcional: mais km, mais litros.', 'Divida 315 por 14.'], explicacao: '315 ÷ 14 = **22,5 litros**.' },
      { pergunta: '8 operários fazem uma obra em 15 dias. Em quantos dias 12 operários, no mesmo ritmo, fariam?', tipo: 'numero', resposta: 10, unidade: 'dias', dicas: ['Mais operários, menos dias: inversa.', 'O produto operários × dias é constante: 8 × 15 = 120.'], explicacao: '120 ÷ 12 = **10 dias**.' }
    ],
    resumo: ['Razão compara duas grandezas por divisão; a ordem importa.', 'Proporção: produto dos meios = produto dos extremos.', 'Diretas: a razão é constante. Inversas: o produto é constante.', 'Na composta, compare cada grandeza com a incógnita separadamente.', 'Sempre teste se a resposta deve aumentar ou diminuir.'],
    formulas: [{ nome: 'Diretamente proporcionais', expressao: '[[y | x]] = k' }, { nome: 'Inversamente proporcionais', expressao: 'x · y = k' }],
    flashcards: [
      { frente: 'Como saber se a regra de três é inversa?', verso: 'Quando uma grandeza aumenta e a outra diminui na mesma proporção (o produto é constante).' },
      { frente: 'Propriedade fundamental da proporção', verso: '[[a | b]] = [[c | d]] ⇒ a·d = b·c.' },
      { frente: 'Densidade demográfica', verso: 'Habitantes divididos pela área (hab/km²).' },
      { frente: 'Mais trabalhadores, mesmo serviço: o tempo…', verso: 'Diminui — grandezas inversamente proporcionais.' }
    ],
    referencias: [ref]
  },
  {
    ...base, id: 'mt-funcao-afim', titulo: 'Funções e gráficos: a função afim', tituloCurto: 'Funções e Gráficos', topico: 'mt-funcao-afim', ordem: 13,
    duracaoMin: 50, nivel: 'intermediário', habilidades: ['MT-H19', 'MT-H20', 'MT-H21'], prerequisitos: ['mt-razao-proporcao'],
    resumoCurto: 'O que é uma função, como ler um gráfico cartesiano e como a função afim modela tarifas, salários e crescimento constante.',
    secoes: [
      { titulo: 'Função é uma regra que associa', texto: `
Uma **função** é uma regra que, para cada valor de entrada (x), entrega **um único** valor de saída (y). Um táxi que cobra R$ 5,00 de bandeirada mais R$ 3,00 por km é uma função: para cada distância, existe exatamente um preço.

:::formula
P(x) = 3x + 5
:::

- x: **variável independente** (você escolhe: quantos km).
- P(x): **variável dependente** (depende de x: o preço).

:::analogia
Função é uma máquina: entra um número, a máquina aplica a regra, sai outro número. Nunca sai “dois preços” para a mesma corrida.
:::
` },
      { titulo: 'O plano cartesiano sem mistério', texto: `
Cada ponto é um par (x, y): ande x na horizontal e y na vertical. O gráfico de uma função é o desenho de **todos** os pares (x, f(x)).

Na função do táxi:
| km (x) | preço P(x) |
|---|---|
| 0 | 5 |
| 1 | 8 |
| 2 | 11 |
| 5 | 20 |

Repare: a cada 1 km a mais, o preço sobe **sempre** R$ 3. Variação constante → o gráfico é uma **reta**.
` },
      { titulo: 'Função afim: f(x) = ax + b', texto: `
Toda função do tipo f(x) = ax + b (com a e b números reais) é chamada **afim**, e seu gráfico é uma reta.

- **a — taxa de variação (coeficiente angular):** quanto y muda quando x aumenta 1. a > 0: crescente; a < 0: decrescente; a = 0: constante.
- **b — coeficiente linear:** valor de f quando x = 0; é onde a reta corta o eixo y (o “valor fixo”).

:::formula Calculando a a partir de dois pontos
a = [[Δy | Δx]] = [[y_{2} − y_{1} | x_{2} − x_{1}]]
:::

:::exemplo Montando a lei a partir do gráfico
Uma reta passa por (0, 40) e (10, 90). Qual é a lei?
>> b é o valor em x = 0: b = 40.
>> a = [[90 − 40 | 10 − 0]] = 5.
=> f(x) = 5x + 40.
:::

Mexa nos coeficientes no laboratório e observe o que acontece com a reta.
`, laboratorio: 'funcao-afim' },
      { titulo: 'Raiz, crescimento e comparação de planos', texto: `
A **raiz** (ou zero) é o x que faz f(x) = 0: ax + b = 0 → x = [[−b | a]]. No gráfico, é onde a reta corta o eixo x.

:::exemplo Qual plano de celular compensa?
Plano A: R$ 30 fixos + R$ 0,50 por minuto. Plano B: R$ 50 fixos + R$ 0,10 por minuto. A partir de quantos minutos B é mais barato?
>> A(x) = 0,5x + 30 e B(x) = 0,1x + 50.
>> Igualando: 0,5x + 30 = 0,1x + 50 → 0,4x = 20 → x = 50.
=> Acima de 50 minutos, o plano B fica mais barato (as retas se cruzam em x = 50).
:::

:::atencao
Função **linear** (f(x) = ax, com b = 0) é um caso particular da afim: só ela é **proporcional**. No táxi com bandeirada, dobrar os km **não** dobra o preço, porque há o valor fixo b.
:::

:::enem
O Enem cobra muito: ler a taxa de variação num gráfico, montar a lei a partir de uma tabela e comparar dois planos (ponto de encontro de duas retas). Sempre identifique primeiro “o que é fixo” (b) e “o que varia por unidade” (a).
:::
` }
    ],
    exercicios: [
      { pergunta: 'Um eletricista cobra R$ 80 pela visita mais R$ 45 por hora. Quanto custa um serviço de 3 h?', tipo: 'numero', resposta: 215, unidade: 'R$', dicas: ['f(x) = 45x + 80.'], explicacao: '45 × 3 + 80 = **R$ 215**.' },
      { pergunta: 'Qual a raiz de f(x) = 4x − 10?', tipo: 'numero', resposta: 2.5, dicas: ['Faça f(x) = 0.', '4x = 10.'], explicacao: 'x = 10 ÷ 4 = **2,5**.' },
      { pergunta: 'Uma reta passa por (2, 7) e (5, 16). Qual é a taxa de variação a?', tipo: 'numero', resposta: 3, dicas: ['a = Δy ÷ Δx.', 'Δy = 16 − 7 e Δx = 5 − 2.'], explicacao: 'a = 9 ÷ 3 = **3**.' }
    ],
    resumo: ['Função associa a cada x um único y.', 'Função afim: f(x) = ax + b; gráfico é uma reta.', 'a é a taxa de variação (Δy/Δx); b é o valor inicial (corte no eixo y).', 'Raiz: x = −b/a, onde a reta corta o eixo x.', 'Comparar planos = igualar as duas funções e achar o ponto de encontro.'],
    formulas: [{ nome: 'Função afim', expressao: 'f(x) = ax + b' }, { nome: 'Taxa de variação', expressao: 'a = [[Δy | Δx]]' }, { nome: 'Raiz', expressao: 'x = [[−b | a]]' }],
    flashcards: [
      { frente: 'O que o coeficiente a da função afim representa?', verso: 'A taxa de variação: quanto y muda quando x aumenta 1.' },
      { frente: 'O que o coeficiente b representa?', verso: 'O valor de f(0): onde a reta corta o eixo y (valor fixo).' },
      { frente: 'Se a < 0, a função é…', verso: 'Decrescente.' },
      { frente: 'Como achar o ponto em que dois planos se igualam?', verso: 'Iguale as duas leis e resolva a equação.' },
      { frente: 'Função linear é…', verso: 'Afim com b = 0: f(x) = ax (grandezas proporcionais).' }
    ],
    referencias: [ref, { texto: 'IEZZI, G. et al. Fundamentos de Matemática Elementar, vol. 1 — Conjuntos e funções.' }]
  },
  {
    ...base, id: 'mt-funcao-quadratica', titulo: 'Função quadrática e o máximo/mínimo', tituloCurto: 'Função quadrática', topico: 'mt-funcao-quadratica', ordem: 14,
    duracaoMin: 50, nivel: 'intermediário', habilidades: ['MT-H19', 'MT-H20', 'MT-H21'], prerequisitos: ['mt-funcao-afim'],
    resumoCurto: 'Parábolas, Bhaskara com significado, vértice como ponto de lucro máximo ou custo mínimo.',
    secoes: [
      { titulo: 'Quando a variação não é constante', texto: `
Na função afim, y cresce sempre o mesmo tanto. Mas e a área de um quadrado de lado x? Lado 1 → área 1; lado 2 → 4; lado 3 → 9. A área cresce cada vez **mais rápido**. Esse comportamento aparece nas funções do tipo:

:::formula
f(x) = ax^{2} + bx + c (a ≠ 0)
:::

O gráfico é uma **parábola**: com a > 0 ela “sorri” (concavidade para cima, tem ponto de **mínimo**); com a < 0 ela “fica triste” (para baixo, tem ponto de **máximo**).
` },
      { titulo: 'Raízes: onde a parábola cruza o eixo x', texto: `
As raízes resolvem ax^{2} + bx + c = 0. A fórmula de Bhaskara:

:::formula
Δ = b^{2} − 4ac
x = [[−b ± √{Δ} | 2a]]
:::

- Δ > 0: duas raízes reais diferentes (cruza o eixo duas vezes).
- Δ = 0: uma raiz (encosta no eixo).
- Δ < 0: nenhuma raiz real (não toca o eixo).

:::exemplo
Resolva x^{2} − 5x + 6 = 0.
>> a = 1, b = −5, c = 6 → Δ = 25 − 24 = 1.
>> x = [[5 ± 1 | 2]].
=> x₁ = 2 e x₂ = 3.
:::

:::dica Soma e produto
Com a = 1, procure dois números cuja **soma** é −b e cujo **produto** é c. Em x^{2} − 5x + 6: soma 5, produto 6 → 2 e 3. Muito mais rápido!
:::
` },
      { titulo: 'O vértice: o ponto mais famoso do Enem', texto: `
:::formula
x_{v} = [[−b | 2a]]    y_{v} = [[−Δ | 4a]]
:::

O vértice dá o **valor máximo ou mínimo** da função — por isso aparece em problemas de lucro máximo, altura máxima de um projétil, área máxima de um cercado.

:::exemplo Lucro máximo
O lucro de uma lanchonete é L(x) = −2x^{2} + 80x − 200 (x = preço do lanche em reais). Qual preço dá lucro máximo?
>> a = −2 < 0: parábola para baixo, tem máximo.
>> x_{v} = [[−80 | 2 · (−2)]] = 20.
>> L(20) = −800 + 1600 − 200 = 600.
=> Preço de R$ 20 e lucro máximo de R$ 600.
:::

Brinque com a, b e c no laboratório e veja o vértice se mover.
`, laboratorio: 'funcao-quadratica' },
      { titulo: 'Erros comuns e como cai', texto: `
:::atencao
- Esquecer o sinal de b: em x_{v} = −b/2a, se b = −80, então −b = +80.
- Confundir “qual é o valor máximo” (y_{v}) com “onde ocorre o máximo” (x_{v}).
- Achar que toda parábola tem raízes: com Δ < 0, não tem.
:::

:::enem
Questões de lançamento de objetos, arcos de pontes e janelas parabólicas, receita = preço × quantidade (que vira quadrática quando a quantidade depende do preço). Leia o enunciado procurando “máximo”, “mínimo”, “maior área”, “maior lucro” — é o vértice.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Qual é o x do vértice de f(x) = x^{2} − 8x + 3?', tipo: 'numero', resposta: 4, dicas: ['x_{v} = −b / 2a.', 'b = −8, a = 1.'], explicacao: 'x_{v} = 8 ÷ 2 = **4**.' },
      { pergunta: 'Quantas raízes reais tem f(x) = x^{2} + 2x + 5?', tipo: 'escolha', opcoes: ['Nenhuma', 'Uma', 'Duas'], resposta: 0, dicas: ['Calcule Δ = b² − 4ac.'], explicacao: 'Δ = 4 − 20 = −16 < 0: **nenhuma raiz real**.' },
      { pergunta: 'Uma bola segue h(t) = −5t^{2} + 20t (h em metros). Qual a altura máxima?', tipo: 'numero', resposta: 20, unidade: 'm', dicas: ['O tempo do máximo é t_{v} = −b/2a = 2.', 'Calcule h(2).'], explicacao: 'h(2) = −20 + 40 = **20 m**.' }
    ],
    resumo: ['f(x) = ax² + bx + c tem gráfico em parábola.', 'a > 0: mínimo; a < 0: máximo.', 'Δ = b² − 4ac decide quantas raízes reais existem.', 'Vértice: xv = −b/2a e yv = −Δ/4a.', 'Máximo/mínimo em problemas de lucro, área e altura = vértice.'],
    formulas: [{ nome: 'Discriminante', expressao: 'Δ = b^{2} − 4ac' }, { nome: 'Bhaskara', expressao: 'x = [[−b ± √{Δ} | 2a]]' }, { nome: 'Vértice', expressao: 'x_{v} = [[−b | 2a]], y_{v} = [[−Δ | 4a]]' }],
    flashcards: [
      { frente: 'Parábola com a < 0 tem…', verso: 'Concavidade para baixo e ponto de máximo.' },
      { frente: 'Δ < 0 significa…', verso: 'Nenhuma raiz real: a parábola não toca o eixo x.' },
      { frente: 'Fórmula do x do vértice', verso: 'x_{v} = −b / 2a' },
      { frente: 'Soma e produto das raízes (a = 1)', verso: 'Soma = −b; produto = c.' }
    ],
    referencias: [ref]
  },
  {
    ...base, id: 'mt-estatistica', titulo: 'Estatística: média, mediana, moda e dispersão', tituloCurto: 'Estatística', topico: 'mt-estatistica', ordem: 23,
    duracaoMin: 45, nivel: 'intermediário', habilidades: ['MT-H27', 'MT-H28', 'MT-H29'], prerequisitos: ['mt-fracoes'],
    resumoCurto: 'Medidas de tendência central, quando cada uma representa melhor os dados e o que o desvio padrão realmente mede.',
    secoes: [
      { titulo: 'Resumir muitos números em poucos', texto: `
Estatística é a arte de resumir dados sem perder o que importa. Três medidas tentam responder “qual é o valor típico?”:

- **Média aritmética:** soma tudo e divide pela quantidade.
- **Mediana:** o valor do meio, com os dados **em ordem**.
- **Moda:** o valor que mais se repete.

:::exemplo
Notas: 4, 7, 7, 8, 9.
>> Média: (4 + 7 + 7 + 8 + 9) ÷ 5 = 35 ÷ 5 = 7.
>> Mediana: o termo do meio (3º) = 7.
=> Moda: 7 (aparece duas vezes).
:::

Com quantidade **par** de dados, a mediana é a média dos dois centrais: em 2, 4, 6, 10 → (4 + 6) ÷ 2 = 5.
` },
      { titulo: 'Qual medida usar? (o Enem adora isso)', texto: `
Imagine os salários de uma empresa: oito funcionários ganham R$ 2.000 e o dono ganha R$ 50.000. A média dá R$ 7.333 — ninguém ganha isso! A **mediana** (R$ 2.000) representa muito melhor o salário típico.

:::analogia
A média é como uma gangorra: um valor muito extremo puxa o ponto de equilíbrio para o lado dele. A mediana só olha “quem está no meio da fila”, então não se abala com um valor gigante na ponta.
:::

| Situação | Melhor medida |
|---|---|
| Dados sem valores extremos | Média |
| Valores discrepantes (renda, preço de imóveis) | Mediana |
| Dados categóricos (cor preferida, tamanho de roupa) | Moda |

Teste no laboratório: coloque um valor enorme e veja a média disparar enquanto a mediana quase não se mexe.
`, laboratorio: 'estatistica' },
      { titulo: 'Média ponderada', texto: `
Quando os valores têm **pesos** diferentes, multiplique cada um pelo seu peso, some e divida pela soma dos pesos.

:::exemplo
Prova com peso 3 (nota 6) e trabalho com peso 2 (nota 9).
>> (6 × 3 + 9 × 2) ÷ (3 + 2) = (18 + 18) ÷ 5.
=> Média = 36 ÷ 5 = 7,2.
:::

:::conexao
O cálculo da média no Sisu, com pesos diferentes por área conforme o curso, é uma média ponderada.
:::
` },
      { titulo: 'Dispersão: os dados estão juntos ou espalhados?', texto: `
Duas turmas com média 7: na turma A, todos tiraram entre 6 e 8; na turma B, metade tirou 4 e metade 10. A média é igual, mas a **dispersão** é muito diferente.

- **Amplitude:** maior valor − menor valor.
- **Desvio padrão:** mede, em média, o quanto os dados se afastam da média. Quanto **maior**, mais espalhados (menos regulares) os dados.

:::formula Desvio padrão (população)
σ = √{[[Σ(x_{i} − x̄)^{2} | n]]}
:::

:::enem
O Enem raramente pede o cálculo completo do desvio padrão; pede **interpretação**: “qual candidato foi mais regular?” → o de **menor** desvio padrão. Também cobra mediana de dados em tabela de frequências — monte a lista em ordem ou conte as posições.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Qual a mediana de 3, 9, 1, 7, 5, 11?', tipo: 'numero', resposta: 6, dicas: ['Ordene: 1, 3, 5, 7, 9, 11.', 'São 6 valores: média dos dois do meio.'], explicacao: '(5 + 7) ÷ 2 = **6**.' },
      { pergunta: 'Dois atletas têm média 10 s nos 100 m. Desvio padrão: Ana 0,3 s; Bia 0,8 s. Quem é mais regular?', tipo: 'escolha', opcoes: ['Ana', 'Bia', 'São igualmente regulares'], resposta: 0, dicas: ['Desvio padrão menor = dados mais próximos da média.'], explicacao: '**Ana**: menor desvio padrão significa tempos mais parecidos entre si.' }
    ],
    resumo: ['Média: soma ÷ quantidade; sensível a valores extremos.', 'Mediana: valor central com dados ordenados; resiste a extremos.', 'Moda: valor mais frequente; serve para dados categóricos.', 'Média ponderada: Σ(valor × peso) ÷ Σpesos.', 'Desvio padrão menor = dados mais regulares.'],
    formulas: [{ nome: 'Média', expressao: 'x̄ = [[Σx_{i} | n]]' }, { nome: 'Média ponderada', expressao: 'x̄ = [[Σx_{i} p_{i} | Σp_{i}]]' }],
    flashcards: [
      { frente: 'Medida mais adequada para renda com valores muito altos', verso: 'Mediana.' },
      { frente: 'Mediana com quantidade par de dados', verso: 'Média dos dois valores centrais (com os dados ordenados).' },
      { frente: 'Desvio padrão maior significa…', verso: 'Dados mais espalhados em relação à média (menos regularidade).' },
      { frente: 'Moda', verso: 'Valor com maior frequência.' }
    ],
    referencias: [ref, { texto: 'IBGE Educa — conceitos de estatística', url: 'https://educa.ibge.gov.br' }]
  },
  {
    ...base, id: 'mt-probabilidade', titulo: 'Probabilidade sem decoreba', tituloCurto: 'Probabilidade', topico: 'mt-probabilidade', ordem: 25,
    duracaoMin: 45, nivel: 'intermediário', habilidades: ['MT-H28', 'MT-H29', 'MT-H30'], prerequisitos: ['mt-fracoes'],
    resumoCurto: 'Casos favoráveis sobre possíveis, eventos independentes, “e” multiplica, “ou” soma, e o complementar que salva tempo.',
    secoes: [
      { titulo: 'A definição que resolve metade das questões', texto: `
Se todos os resultados são **igualmente prováveis**:

:::formula
P(A) = [[casos favoráveis | casos possíveis]]
:::

Probabilidade é um número entre 0 (impossível) e 1 (certo), e pode ser escrita como fração, decimal ou porcentagem.

:::exemplo
Num dado comum, qual a probabilidade de sair número maior que 4?
>> Possíveis: {1, 2, 3, 4, 5, 6} → 6.
>> Favoráveis: {5, 6} → 2.
=> P = [[2 | 6]] = [[1 | 3]] ≈ 33%.
:::
` },
      { titulo: '“E” multiplica, “ou” soma', texto: `
### Eventos independentes (um não interfere no outro)
P(A **e** B) = P(A) × P(B). Duas moedas: P(cara e cara) = [[1 | 2]] × [[1 | 2]] = [[1 | 4]].

### Eventos mutuamente exclusivos (não acontecem juntos)
P(A **ou** B) = P(A) + P(B). Num dado: P(1 ou 2) = [[1 | 6]] + [[1 | 6]] = [[1 | 3]].

### Quando podem acontecer juntos
P(A ou B) = P(A) + P(B) − P(A e B), para não contar duas vezes o que está na interseção.

:::atencao Sem reposição muda tudo
Tirar duas bolas de uma urna **sem devolver** muda o total na segunda retirada. Urna com 3 vermelhas e 2 azuis: P(duas vermelhas) = [[3 | 5]] × [[2 | 4]] = [[6 | 20]] = [[3 | 10]].
:::
` },
      { titulo: 'O truque do complementar', texto: `
Às vezes é muito mais fácil calcular a chance de algo **não** acontecer:

:::formula
P(pelo menos um) = 1 − P(nenhum)
:::

:::exemplo
Lançando 3 moedas, qual a probabilidade de sair pelo menos uma cara?
>> P(nenhuma cara) = P(coroa, coroa, coroa) = ([[1 | 2]])^{3} = [[1 | 8]].
=> P(pelo menos uma cara) = 1 − [[1 | 8]] = [[7 | 8]].
:::

No laboratório, lance milhares de dados e veja a frequência de cada face se aproximar de [[1 | 6]] — é a **lei dos grandes números**.
`, laboratorio: 'probabilidade' },
      { titulo: 'Como cai no Enem', texto: `
:::enem
Sorteios, exames médicos (falso positivo), genética (probabilidade de filho com certa característica — conexão com Biologia), loterias e escolha da opção “mais provável”. Leia com atenção: “pelo menos”, “exatamente”, “sem reposição” e “sabendo que” mudam a conta.
:::

:::conexao
Em genética, um casal Aa × Aa tem [[1 | 4]] de chance de ter filho aa a cada gestação — e cada gestação é independente da anterior.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Uma urna tem 4 bolas azuis e 6 verdes. Qual a probabilidade de tirar uma azul? (em %)', tipo: 'numero', resposta: 40, unidade: '%', dicas: ['Favoráveis: 4. Possíveis: 10.'], explicacao: '4 ÷ 10 = 0,4 = **40%**.' },
      { pergunta: 'Qual a probabilidade de, em dois lançamentos de um dado, sair 6 nos dois?', tipo: 'escolha', opcoes: ['[[1 | 36]]', '[[1 | 12]]', '[[1 | 6]]', '[[2 | 6]]'], resposta: 0, dicas: ['“6 e 6”: eventos independentes, multiplique.'], explicacao: '[[1 | 6]] × [[1 | 6]] = **[[1 | 36]]**.' }
    ],
    resumo: ['P = favoráveis ÷ possíveis, se os resultados são equiprováveis.', 'Independentes: “e” → multiplica.', 'Exclusivos: “ou” → soma.', 'Pelo menos um = 1 − P(nenhum).', 'Sem reposição: o total muda a cada retirada.'],
    formulas: [{ nome: 'Probabilidade clássica', expressao: 'P(A) = [[favoráveis | possíveis]]' }, { nome: 'União', expressao: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)' }, { nome: 'Complementar', expressao: 'P(Ā) = 1 − P(A)' }],
    flashcards: [
      { frente: 'P(A e B) para eventos independentes', verso: 'P(A) × P(B).' },
      { frente: 'Como calcular “pelo menos um”?', verso: '1 − P(nenhum).' },
      { frente: 'Probabilidade de cara em 3 lançamentos seguidos', verso: '[[1 | 8]].' },
      { frente: 'O que muda “sem reposição”?', verso: 'O total de casos (e às vezes os favoráveis) diminui a cada retirada.' }
    ],
    referencias: [ref]
  },
  {
    ...base, id: 'mt-financeira', titulo: 'Juros simples e compostos na vida real', tituloCurto: 'Juros', topico: 'mt-financeira', ordem: 7,
    duracaoMin: 45, nivel: 'intermediário', habilidades: ['MT-H3', 'MT-H5', 'MT-H21'], prerequisitos: ['mt-porcentagem'],
    resumoCurto: 'Por que o cartão de crédito vira uma bola de neve, como comparar parcelamentos e o que é juro sobre juro.',
    secoes: [
      { titulo: 'Juros: o aluguel do dinheiro', texto: `
Quem empresta dinheiro cobra um “aluguel” por ele: os **juros**. Vocabulário básico:
- **Capital (C):** valor inicial.
- **Taxa (i):** porcentagem cobrada por período (ao mês, ao ano).
- **Tempo (t):** número de períodos.
- **Montante (M):** capital + juros.

:::atencao
Taxa e tempo precisam estar na **mesma unidade**. Taxa ao mês com tempo em meses; taxa ao ano com tempo em anos.
:::
` },
      { titulo: 'Juros simples: sempre sobre o capital inicial', texto: `
:::formula
J = C · i · t    M = C(1 + i·t)
:::

:::exemplo
R$ 1.000 a 2% ao mês, juros simples, por 6 meses.
>> J = 1000 × 0,02 × 6 = 120.
=> M = R$ 1.120. Todo mês rende os mesmos R$ 20.
:::

No gráfico, o montante cresce em **linha reta** — é uma função afim do tempo.
` },
      { titulo: 'Juros compostos: juro sobre juro', texto: `
Cada mês, os juros entram no saldo e passam a render também. É a mesma lógica dos aumentos sucessivos da aula de porcentagem.

:::formula
M = C(1 + i)^{t}
:::

:::exemplo
R$ 1.000 a 2% ao mês, juros compostos, por 6 meses.
>> M = 1000 × 1,02^{6}.
>> 1,02^{6} ≈ 1,1262.
=> M ≈ R$ 1.126,16 — um pouco mais que no simples. Em prazos longos, a diferença explode.
:::

Compare as duas curvas no laboratório. Coloque 10% ao mês (taxa comum no rotativo de cartão) e 24 meses para entender a “bola de neve”.
`, laboratorio: 'juros' },
      { titulo: 'Decidindo como consumidor', texto: `
:::exemplo À vista ou parcelado?
Um celular custa R$ 1.800 à vista ou 2 × R$ 950 (entrada + 1 parcela em 30 dias). Qual a taxa embutida?
>> Pagando a entrada de 950, você fica devendo 1800 − 950 = 850.
>> Mas paga 950 depois de um mês: juros de 100 sobre 850.
=> Taxa ≈ [[100 | 850]] ≈ 11,8% ao mês — caríssimo!
:::

:::enem
O Enem cobra escolha entre propostas de financiamento, comparação entre aplicar e parcelar e leitura de tabelas com potências (ex.: 1,1^{5} ≈ 1,61 dado no enunciado). Use os valores aproximados fornecidos: não tente calcular potências grandes de cabeça.
:::

:::conexao
Crescimento de populações e decaimento radioativo seguem o mesmo modelo exponencial: valor × fator^{tempo}.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Quanto rende R$ 500 a juros simples de 3% ao mês em 4 meses (só os juros)?', tipo: 'numero', resposta: 60, unidade: 'R$', dicas: ['J = C · i · t.'], explicacao: '500 × 0,03 × 4 = **R$ 60**.' },
      { pergunta: 'Usando 1,1^{2} = 1,21: quanto vale R$ 2.000 após 2 meses a 10% ao mês, juros compostos?', tipo: 'numero', resposta: 2420, unidade: 'R$', dicas: ['M = C(1 + i)^{t}.'], explicacao: '2000 × 1,21 = **R$ 2.420**.' }
    ],
    resumo: ['Simples: juros sempre sobre o capital inicial; crescimento linear.', 'Compostos: juros sobre juros; crescimento exponencial.', 'Taxa e tempo na mesma unidade.', 'Para comparar ofertas, descubra a taxa embutida no parcelamento.'],
    formulas: [{ nome: 'Juros simples', expressao: 'M = C(1 + i·t)' }, { nome: 'Juros compostos', expressao: 'M = C(1 + i)^{t}' }],
    flashcards: [
      { frente: 'Gráfico do montante em juros simples', verso: 'Reta (função afim do tempo).' },
      { frente: 'Gráfico do montante em juros compostos', verso: 'Curva exponencial.' },
      { frente: 'Fórmula do montante composto', verso: 'M = C(1 + i)^{t}' },
      { frente: 'Por que o rotativo do cartão vira bola de neve?', verso: 'Juros compostos altos: cada mês os juros incidem sobre os juros anteriores.' }
    ],
    referencias: [ref, { texto: 'Banco Central do Brasil — Calculadora do Cidadão (simulação de financiamentos e aplicações), disponível no site do BCB.' }]
  },
  {
    ...base, id: 'mt-geometria-plana', titulo: 'Geometria plana: áreas e perímetros', tituloCurto: 'Áreas e perímetros', topico: 'mt-geometria-plana', ordem: 17,
    duracaoMin: 45, nivel: 'básico', habilidades: ['MT-H7', 'MT-H8', 'MT-H12'], prerequisitos: ['mt-fracoes'],
    resumoCurto: 'Perímetro é contorno, área é superfície. As fórmulas das figuras mais cobradas e como decompor figuras estranhas.',
    secoes: [
      { titulo: 'Perímetro × área', texto: `
- **Perímetro:** comprimento do **contorno** (some os lados). Unidade: m, cm…
- **Área:** tamanho da **superfície**. Unidade: m², cm²…

:::analogia
Cercar um terreno com arame → perímetro. Comprar grama para cobrir o terreno → área.
:::

:::atencao
1 m² não é 100 cm², é 10.000 cm² (100 cm × 100 cm). Conversões de área “elevam ao quadrado” o fator de conversão.
:::
` },
      { titulo: 'As figuras principais', texto: `
| Figura | Área |
|---|---|
| Retângulo | base × altura |
| Quadrado | lado^{2} |
| Triângulo | [[base × altura | 2]] |
| Paralelogramo | base × altura |
| Trapézio | [[(B + b) × h | 2]] |
| Losango | [[D × d | 2]] |
| Círculo | π r^{2} |

O comprimento da circunferência é C = 2πr. No Enem, normalmente usa-se π ≈ 3 ou 3,14 (o enunciado informa).

:::dica De onde vem a área do triângulo
Todo triângulo é metade de um paralelogramo de mesma base e altura. Por isso “base × altura ÷ 2”.
:::
` },
      { titulo: 'Figuras compostas: decompor ou subtrair', texto: `
:::exemplo Área de uma piscina em L
Um terreno retangular de 20 m × 12 m tem um canteiro circular de raio 2 m. Qual a área livre? (use π = 3)
>> Retângulo: 20 × 12 = 240 m².
>> Canteiro: 3 × 2^{2} = 12 m².
=> Área livre = 240 − 12 = 228 m².
:::

### Ampliação e redução
Se todas as medidas de uma figura são multiplicadas por k, o perímetro é multiplicado por k, mas a **área por k^{2}**. Dobrar os lados de um quadrado quadruplica a área.

:::enem
Pisos e azulejos (quantas peças cabem), tinta por m², terrenos, plantas baixas com escala (conexão com a aula de escalas) e comparação entre embalagens. Desenhe a figura — mesmo que o enunciado já traga — e marque as medidas.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Quantos pisos de 50 cm × 50 cm são necessários para cobrir uma sala de 4 m × 3 m (sem perdas)?', tipo: 'numero', resposta: 48, dicas: ['Área da sala: 12 m².', 'Área de cada piso: 0,5 × 0,5 = 0,25 m².'], explicacao: '12 ÷ 0,25 = **48 pisos**.' },
      { pergunta: 'Se o raio de um círculo triplica, a área fica multiplicada por quanto?', tipo: 'numero', resposta: 9, dicas: ['A área depende de r².'], explicacao: '3^{2} = **9 vezes**.' }
    ],
    resumo: ['Perímetro = contorno; área = superfície.', 'Triângulo = base × altura ÷ 2; trapézio = (B + b) × h ÷ 2; círculo = πr².', 'Figuras compostas: decomponha ou subtraia.', 'Medidas × k → área × k².', '1 m² = 10.000 cm².'],
    formulas: [{ nome: 'Área do círculo', expressao: 'A = π r^{2}' }, { nome: 'Comprimento da circunferência', expressao: 'C = 2π r' }, { nome: 'Área do trapézio', expressao: 'A = [[(B + b) h | 2]]' }],
    flashcards: [
      { frente: 'Quantos cm² há em 1 m²?', verso: '10.000 cm².' },
      { frente: 'Lados dobram: o que acontece com a área?', verso: 'Fica 4 vezes maior.' },
      { frente: 'Área do losango', verso: '(diagonal maior × diagonal menor) ÷ 2.' },
      { frente: 'Comprimento da circunferência', verso: 'C = 2πr.' }
    ],
    referencias: [ref]
  },
  {
    ...base, id: 'mt-escalas', titulo: 'Escalas, grandezas e unidades de medida', tituloCurto: 'Escalas e unidades', topico: 'mt-escalas', ordem: 9,
    duracaoMin: 35, nivel: 'básico', habilidades: ['MT-H10', 'MT-H11', 'MT-H12'], prerequisitos: ['mt-razao-proporcao'],
    resumoCurto: 'Ler mapas e plantas com escala, converter unidades de comprimento, área, volume e capacidade sem errar vírgula.',
    secoes: [
      { titulo: 'Escala é uma razão', texto: `
:::formula
escala = [[medida no desenho | medida real]]
:::

Escala 1:500 significa que 1 unidade no desenho vale 500 unidades reais (na **mesma unidade**). 1 cm na planta = 500 cm = 5 m na vida real.

:::exemplo
Num mapa de escala 1:2.000.000, duas cidades estão a 6 cm. Qual a distância real?
>> 6 cm × 2.000.000 = 12.000.000 cm.
>> 12.000.000 cm = 120.000 m.
=> 120 km.
:::

:::dica
Quanto **maior** o denominador, **menor** a escala (mostra área maior com menos detalhe). 1:1.000 é escala maior que 1:1.000.000.
:::
` },
      { titulo: 'Conversões sem medo', texto: `
Comprimento: km → hm → dam → **m** → dm → cm → mm. Cada degrau multiplica ou divide por **10**.

| Grandeza | Cada degrau vale |
|---|---|
| Comprimento (m) | × 10 |
| Área (m²) | × 100 |
| Volume (m³) | × 1.000 |

### Volume e capacidade
- 1 dm³ = **1 litro**.
- 1 m³ = 1.000 litros.
- 1 cm³ = 1 mL.

:::exemplo
Uma caixa-d’água de 1,5 m × 1 m × 0,8 m comporta quantos litros?
>> Volume = 1,5 × 1 × 0,8 = 1,2 m³.
=> 1,2 × 1.000 = 1.200 litros.
:::

:::enem
Escalas em mapas e maquetes, consumo de água em m³ na conta de luz/água, dosagem em mL e conversão de velocidade (km/h ↔ m/s: divida ou multiplique por 3,6).
:::
` }
    ],
    exercicios: [
      { pergunta: 'Numa planta de escala 1:50, uma parede mede 8 cm. Qual o comprimento real em metros?', tipo: 'numero', resposta: 4, unidade: 'm', dicas: ['8 × 50 = 400 cm.'], explicacao: '400 cm = **4 m**.' },
      { pergunta: 'Quantos litros cabem em 2,5 m³?', tipo: 'numero', resposta: 2500, unidade: 'L', dicas: ['1 m³ = 1.000 L.'], explicacao: '2,5 × 1.000 = **2.500 L**.' }
    ],
    resumo: ['Escala = desenho ÷ real, na mesma unidade.', 'Comprimento ×10, área ×100, volume ×1.000 por degrau.', '1 dm³ = 1 L; 1 m³ = 1.000 L; 1 cm³ = 1 mL.', 'km/h ÷ 3,6 = m/s.'],
    formulas: [{ nome: 'Escala', expressao: 'E = [[d | D]]' }, { nome: 'Volume e capacidade', expressao: '1 m^{3} = 1000 L' }],
    flashcards: [
      { frente: 'Escala 1:100.000 — 1 cm equivale a…', verso: '100.000 cm = 1 km.' },
      { frente: '1 m³ equivale a quantos litros?', verso: '1.000 litros.' },
      { frente: '1 cm³ equivale a…', verso: '1 mL.' },
      { frente: 'Qual escala mostra mais detalhes: 1:500 ou 1:50.000?', verso: '1:500 (escala maior).' }
    ],
    referencias: [ref]
  }
];
