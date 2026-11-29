// Matemática: os tópicos da matriz que ainda não tinham aula. RNCWEB
import { aula, escolha, numero, formula, REF } from './fabrica.js';

const refs = [REF.matrizMT, REF.iezzi];

export default [
  aula('mt-operacoes', {
    titulo: 'Operações e expressões: a ordem que nunca muda',
    duracaoMin: 30,
    resumoCurto: 'Prioridade das operações, sinais, distributiva e estimativa — a base que evita erro bobo em qualquer questão.',
    secoes: [
      { titulo: 'A ordem das operações', texto: `
Uma expressão é uma frase matemática, e toda frase tem regra de leitura. A ordem é sempre:

1. **Parênteses, colchetes e chaves** (de dentro para fora);
2. **Potências e raízes**;
3. **Multiplicações e divisões**, da esquerda para a direita;
4. **Somas e subtrações**, da esquerda para a direita.

:::exemplo Resolvendo com calma
Calcule 20 − 3 × (2 + 4)² ÷ 12.
>> Parênteses: 2 + 4 = 6.
>> Potência: 6² = 36.
>> Multiplicação e divisão, da esquerda para a direita: 3 × 36 = 108; 108 ÷ 12 = 9.
=> 20 − 9 = 11.
:::

:::atencao
Multiplicação **não** vem antes da divisão: as duas têm a mesma prioridade. 12 ÷ 3 × 2 = 4 × 2 = 8, e não 12 ÷ 6 = 2.
:::
` },
      { titulo: 'Sinais, distributiva e estimativa', texto: `
**Regra de sinais** (multiplicação e divisão): sinais iguais dão +, sinais diferentes dão −. Por isso (−3) × (−4) = 12 e (−20) ÷ 5 = −4.

A **distributiva** “espalha” a multiplicação: a(b + c) = ab + ac. Ela também é ótima para conta de cabeça: 7 × 98 = 7 × (100 − 2) = 700 − 14 = 686.

:::enem
O Enem raramente pede só a conta: ele pede **interpretação + conta**. Antes de calcular, estime. Se uma compra de 9 itens de R$ 4,90 deu R$ 441,00 na sua conta, algo está errado — o valor deveria ser perto de 9 × 5 = 45.
:::

:::dica
Para dividir por 5, multiplique por 2 e divida por 10: 135 ÷ 5 = 270 ÷ 10 = 27.
:::
` }
    ],
    exercicios: [
      numero('Calcule 50 − 4 × (3 + 2)².', -50, '(3 + 2)² = 25; 4 × 25 = 100; 50 − 100 = **−50**.', { dicas: ['Parênteses, depois potência, depois multiplicação.'] }),
      numero('Use a distributiva para calcular 6 × 199.', 1194, '6 × (200 − 1) = 1.200 − 6 = **1.194**.'),
      escolha('Quanto vale 18 ÷ 3 × 2?', ['3', '12', '6', '36'], 1, 'Mesma prioridade: da esquerda para a direita. 18 ÷ 3 = 6; 6 × 2 = **12**.')
    ],
    resumo: ['Parênteses → potências/raízes → × e ÷ → + e −.', 'Operações de mesma prioridade: da esquerda para a direita.', 'Sinais iguais: +; diferentes: −.', 'Estime antes de confiar na conta.'],
    flashcards: [['Ordem das operações', 'Parênteses, potências e raízes, multiplicação/divisão, soma/subtração.'], ['(−6) × (−7) = ?', '42 (sinais iguais → positivo).'], ['Propriedade distributiva', 'a(b + c) = ab + ac.'], ['12 ÷ 3 × 2 = ?', '8 — da esquerda para a direita.']],
    referencias: refs
  }),
  aula('mt-potencias', {
    titulo: 'Potências, raízes e notação científica',
    duracaoMin: 40,
    prerequisitos: ['mt-operacoes'],
    resumoCurto: 'Propriedades das potências, raízes como potências fracionárias e notação científica para números gigantes ou minúsculos.',
    secoes: [
      { titulo: 'Potência é multiplicação repetida', texto: `
a^{n} significa multiplicar a por ele mesmo n vezes: 2^{5} = 2 × 2 × 2 × 2 × 2 = 32.

:::formula Propriedades que você vai usar sempre
- a^{m} · a^{n} = a^{m + n}
- a^{m} ÷ a^{n} = a^{m − n}
- (a^{m})^{n} = a^{m·n}
- a^{0} = 1 (com a ≠ 0)
- a^{−n} = [[1 | a^{n}]]
:::

:::atencao
(−2)^{2} = 4, mas −2^{2} = −4: sem parênteses, o expoente vale só para o 2.
:::

A **raiz** é a operação inversa: √{49} = 7 porque 7² = 49. E toda raiz pode virar potência: √{a} = a^{1/2}; a raiz cúbica de a é a^{1/3}.
` },
      { titulo: 'Notação científica', texto: `
Um número está em notação científica quando é escrito como **N × 10^{k}**, com 1 ≤ N < 10.

| Número | Notação científica |
|---|---|
| 300.000.000 m/s (luz) | 3 × 10^{8} m/s |
| 0,000 001 m (1 micrômetro) | 1 × 10^{−6} m |
| 6.020 × 10^{20} | 6,02 × 10^{23} |

:::dica
Andou a vírgula para a **esquerda**, o expoente **sobe**; para a **direita**, **desce**. 45.000 = 4,5 × 10^{4} (a vírgula andou 4 casas para a esquerda).
:::

:::enem
Questões de astronomia, biologia (células, vírus) e química (mols) usam notação científica. Multiplicar é fácil: multiplica os N e **soma** os expoentes. (2 × 10^{3}) × (4 × 10^{5}) = 8 × 10^{8}.
:::
` }
    ],
    exercicios: [
      numero('Simplifique 2^{3} · 2^{4} ÷ 2^{5} e dê o valor.', 4, '2^{3 + 4 − 5} = 2^{2} = **4**.'),
      escolha('Como fica 0,00052 em notação científica?', ['5,2 × 10^{−4}', '52 × 10^{−5}', '5,2 × 10^{4}', '0,52 × 10^{−3}'], 0, 'A vírgula anda 4 casas para a direita até 5,2: expoente **−4**. As outras não têm 1 ≤ N < 10 ou erram o sinal.'),
      numero('Quanto é (3 × 10^{4}) × (2 × 10^{−2})?', 600, '6 × 10^{4 − 2} = 6 × 10^{2} = **600**.')
    ],
    resumo: ['Mesma base: multiplicação soma expoentes; divisão subtrai.', 'a^{0} = 1 e a^{−n} = 1/a^{n}.', 'Raiz é potência fracionária: √a = a^{1/2}.', 'Notação científica: N × 10^{k} com 1 ≤ N < 10.'],
    formulas: [formula('Produto de potências', 'a^{m} · a^{n} = a^{m + n}'), formula('Expoente negativo', 'a^{−n} = [[1 | a^{n}]]')],
    flashcards: [['a^{m} · a^{n} = ?', 'a^{m+n}'], ['Quanto vale qualquer número (≠ 0) elevado a zero?', '1'], ['√a em forma de potência', 'a^{1/2}'], ['Quando a vírgula anda para a esquerda, o expoente de 10…', 'aumenta.']],
    referencias: refs
  }),
  aula('mt-mmc-mdc', {
    titulo: 'Múltiplos, divisores, MMC e MDC sem decoreba',
    duracaoMin: 35,
    prerequisitos: ['mt-operacoes'],
    resumoCurto: 'Fatoração em primos e como reconhecer, pelo enunciado, se a questão pede MMC (coincidência) ou MDC (divisão em partes iguais).',
    secoes: [
      { titulo: 'Primos e fatoração', texto: `
Um número **primo** tem exatamente dois divisores: 1 e ele mesmo (2, 3, 5, 7, 11, 13…). Todo número inteiro maior que 1 pode ser escrito como produto de primos, de um único jeito:

360 = 2^{3} × 3^{2} × 5

:::dica Critérios de divisibilidade rápidos
- por 2: termina em número par;
- por 3: a soma dos algarismos é múltipla de 3;
- por 5: termina em 0 ou 5;
- por 10: termina em 0.
:::
` },
      { titulo: 'MMC ou MDC? O enunciado entrega', texto: `
| Pista no enunciado | O que usar |
|---|---|
| “voltarão a coincidir”, “ao mesmo tempo de novo”, “próximo encontro” | **MMC** |
| “maior tamanho possível”, “dividir em partes iguais sem sobras” | **MDC** |

**MMC** (mínimo múltiplo comum): fatore e pegue **todos** os primos, cada um com o **maior** expoente.
**MDC** (máximo divisor comum): pegue só os primos **comuns**, com o **menor** expoente.

:::exemplo Remédios e ônibus
Um remédio é tomado a cada 6 h e outro a cada 8 h, ambos às 7h. Quando coincidem de novo?
>> 6 = 2 × 3 e 8 = 2^{3}.
>> MMC = 2^{3} × 3 = 24.
=> Daqui a 24 h, às 7h do dia seguinte.
:::

:::exemplo Cortar fitas
Fitas de 48 cm e 72 cm serão cortadas em pedaços iguais, do maior tamanho possível, sem sobras.
>> 48 = 2^{4} × 3 e 72 = 2^{3} × 3^{2}.
>> MDC = 2^{3} × 3 = 24.
=> Pedaços de 24 cm (2 + 3 = 5 pedaços).
:::
` }
    ],
    exercicios: [
      numero('Dois faróis piscam a cada 12 s e a cada 18 s. Se piscaram juntos agora, em quantos segundos piscarão juntos de novo?', 36, 'MMC(12, 18) = 2² × 3² = **36 s**.', { unidade: 's' }),
      numero('Qual o maior número de kits iguais que se monta com 60 lápis e 84 borrachas, sem sobras?', 12, 'MDC(60, 84) = 2² × 3 = **12** kits (5 lápis e 7 borrachas cada).'),
      escolha('Qual destes números é primo?', ['51', '57', '59', '91'], 2, '51 = 3 × 17; 57 = 3 × 19; 91 = 7 × 13. **59** só é divisível por 1 e por ele mesmo.')
    ],
    resumo: ['Primo tem exatamente dois divisores.', 'MMC: todos os fatores, maiores expoentes — coincidências.', 'MDC: fatores comuns, menores expoentes — divisões iguais.', 'MMC(a, b) × MDC(a, b) = a × b.'],
    formulas: [formula('Relação MMC × MDC', 'MMC(a, b) · MDC(a, b) = a · b')],
    flashcards: [['“Voltarão a coincidir” pede…', 'MMC.'], ['“Maior tamanho possível sem sobras” pede…', 'MDC.'], ['Critério de divisibilidade por 3', 'Soma dos algarismos múltipla de 3.'], ['Fatoração de 360', '2³ × 3² × 5']],
    referencias: refs
  }),
  aula('mt-grandezas', {
    titulo: 'Unidades de medida e conversões que caem toda prova',
    duracaoMin: 35,
    resumoCurto: 'Comprimento, área, volume, capacidade, massa e tempo: a escada de conversões e as armadilhas de área e volume.',
    secoes: [
      { titulo: 'A escada do sistema métrico', texto: `
km → hm → dam → **m** → dm → cm → mm. Cada degrau multiplica (descendo) ou divide (subindo) por **10**.

Mas atenção: em **área** cada degrau vale **100** e em **volume** vale **1.000**, porque a unidade é elevada ao quadrado ou ao cubo.

| Grandeza | Relação |
|---|---|
| Comprimento | 1 m = 100 cm |
| Área | 1 m² = 10.000 cm² |
| Volume | 1 m³ = 1.000.000 cm³ = 1.000 L |
| Capacidade | 1 L = 1 dm³ = 1.000 mL = 1.000 cm³ |
| Terra | 1 hectare = 10.000 m² |

:::atencao
O erro número 1 é converter área como se fosse comprimento: 3 m² **não** são 300 cm², são 30.000 cm².
:::
` },
      { titulo: 'Tempo e velocidade', texto: `
Tempo **não** é decimal: 1 h = 60 min e 1 min = 60 s. Assim, 1,5 h = 1 h 30 min (e não 1 h 50 min).

Para converter velocidade: **km/h ÷ 3,6 = m/s** e **m/s × 3,6 = km/h**. O 3,6 vem de 3.600 s ÷ 1.000 m.

:::exemplo Consumo de água
Uma torneira pinga e desperdiça 40 mL por hora. Quantos litros por mês (30 dias)?
>> 40 mL × 24 h = 960 mL por dia.
>> 960 × 30 = 28.800 mL.
=> 28,8 L por mês.
:::
` }
    ],
    exercicios: [
      numero('Quantos litros cabem num aquário de 50 cm × 30 cm × 40 cm?', 60, '50 × 30 × 40 = 60.000 cm³ = **60 L** (1 L = 1.000 cm³).', { unidade: 'L' }),
      numero('Um terreno tem 2,5 hectares. Quantos m² são?', 25000, '1 ha = 10.000 m²; 2,5 × 10.000 = **25.000 m²**.', { unidade: 'm²' }),
      escolha('2,25 h equivalem a:', ['2 h 25 min', '2 h 15 min', '2 h 2,5 min', '2 h 45 min'], 1, '0,25 h × 60 = 15 min → **2 h 15 min**.')
    ],
    resumo: ['Comprimento: fator 10 por degrau; área: 100; volume: 1.000.', '1 m³ = 1.000 L; 1 L = 1 dm³.', '1 ha = 10.000 m².', 'Tempo é base 60; km/h ÷ 3,6 = m/s.'],
    flashcards: [['1 m³ = quantos litros?', '1.000 L'], ['1 m² = quantos cm²?', '10.000 cm²'], ['1 hectare', '10.000 m²'], ['Como passar de km/h para m/s?', 'Divida por 3,6.']],
    referencias: refs
  }),
  aula('mt-conjuntos', {
    titulo: 'Conjuntos e diagramas de Venn',
    duracaoMin: 30,
    resumoCurto: 'União, interseção e o truque de começar pelo meio do diagrama para não contar ninguém duas vezes.',
    secoes: [
      { titulo: 'Linguagem dos conjuntos', texto: `
- **A ∪ B** (união): elementos que estão em A **ou** em B (ou nos dois).
- **A ∩ B** (interseção): elementos que estão em A **e** em B.
- **A − B** (diferença): estão em A, mas não em B.

A fórmula que resolve quase tudo:

:::formula Princípio da inclusão-exclusão
n(A ∪ B) = n(A) + n(B) − n(A ∩ B)
:::

Subtrai-se a interseção porque ela foi contada duas vezes: uma em A, outra em B.
` },
      { titulo: 'Diagrama de Venn: sempre do centro para fora', texto: `
:::exemplo Pesquisa de leitura
Numa turma de 40 alunos, 25 leem notícias pelo celular, 18 leem jornal impresso e 7 fazem as duas coisas. Quantos não leem notícias?
>> Comece pela interseção: 7.
>> Só celular: 25 − 7 = 18. Só impresso: 18 − 7 = 11.
>> Leem algo: 18 + 7 + 11 = 36.
=> Não leem: 40 − 36 = 4 alunos.
:::

:::atencao
“25 leem pelo celular” inclui quem também lê o impresso. O erro clássico é somar 25 + 18 = 43 e concluir que a turma tem mais leitores que alunos.
:::
` }
    ],
    exercicios: [
      numero('Num grupo, 30 pessoas gostam de futebol, 20 de vôlei e 8 dos dois. Quantas gostam de pelo menos um dos esportes?', 42, '30 + 20 − 8 = **42**.'),
      numero('Dos 100 entrevistados, 60 usam o app A, 50 usam o B e 15 não usam nenhum. Quantos usam os dois?', 25, 'Usam algum: 85. 60 + 50 − x = 85 → x = **25**.')
    ],
    resumo: ['∪ = ou; ∩ = e.', 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B).', 'No diagrama de Venn, preencha primeiro a interseção.', 'Não esqueça quem está fora de todos os conjuntos.'],
    formulas: [formula('Inclusão-exclusão', 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)')],
    flashcards: [['A ∩ B significa…', 'Elementos que estão em A e em B.'], ['Por que se subtrai n(A ∩ B) na união?', 'Porque a interseção foi contada duas vezes.'], ['Primeira região a preencher num Venn', 'A interseção de todos os conjuntos.']],
    referencias: refs
  }),
  aula('mt-equacoes', {
    titulo: 'Equações e inequações do 1º grau: traduzindo o problema',
    duracaoMin: 40,
    prerequisitos: ['mt-operacoes'],
    resumoCurto: 'Como transformar texto em equação, isolar a incógnita e lidar com inequações (incluindo a troca de sinal).',
    secoes: [
      { titulo: 'Equação é uma balança', texto: `
Uma equação diz que dois lados pesam igual. Tudo o que você fizer de um lado, faz do outro — e a balança continua equilibrada.

:::exemplo Do texto para a equação
Um plano de celular custa R$ 30 fixos mais R$ 0,50 por minuto. Uma conta veio R$ 54. Quantos minutos foram usados?
>> Incógnita: x = minutos.
>> 30 + 0,5x = 54.
>> 0,5x = 24 → x = 24 ÷ 0,5.
=> x = 48 minutos.
:::

:::dica Tradutor rápido
“o dobro de” → 2x; “a metade de” → x/2; “excede em 5” → x + 5; “a soma de dois consecutivos” → x + (x + 1).
:::
` },
      { titulo: 'Inequações: a única regra nova', texto: `
Inequações usam <, >, ≤, ≥ e se resolvem como equações, com **uma** diferença:

:::atencao
Ao multiplicar ou dividir os dois lados por um número **negativo**, o sinal da desigualdade **inverte**. −2x > 6 → x < −3.
:::

:::enem
Inequações aparecem como “a partir de quantas unidades vale a pena…”, “qual o número máximo de…”. Depois de resolver, confira se a resposta precisa ser inteira (pessoas, peças, viagens) e arredonde no sentido certo.
:::
` }
    ],
    exercicios: [
      numero('Resolva 3(x − 2) = 2x + 5.', 11, '3x − 6 = 2x + 5 → **x = 11**.'),
      numero('Um táxi cobra R$ 5 + R$ 2,50/km. Com R$ 40, qual a maior distância inteira (em km) que se pode percorrer?', 14, '5 + 2,5x ≤ 40 → x ≤ 14 → **14 km**.', { unidade: 'km' }),
      escolha('Qual a solução de −4x + 2 ≥ 10?', ['x ≥ −2', 'x ≤ −2', 'x ≥ 2', 'x ≤ 2'], 1, '−4x ≥ 8 → dividindo por −4 o sinal inverte: **x ≤ −2**.')
    ],
    resumo: ['Defina a incógnita antes de montar a equação.', 'O que se faz de um lado, faz-se do outro.', 'Multiplicar/dividir por negativo inverte a desigualdade.', 'Confira se a resposta precisa ser inteira.'],
    flashcards: [['“O triplo de um número menos 4”', '3x − 4'], ['Quando o sinal de uma inequação inverte?', 'Ao multiplicar ou dividir por número negativo.'], ['Dois números consecutivos', 'x e x + 1']],
    referencias: refs
  }),
  aula('mt-sistemas', {
    titulo: 'Sistemas de equações: duas incógnitas, duas pistas',
    duracaoMin: 35,
    prerequisitos: ['mt-equacoes'],
    resumoCurto: 'Substituição e adição, com problemas de preço e quantidade, e o significado gráfico da solução.',
    secoes: [
      { titulo: 'Substituição e adição', texto: `
Se há duas incógnitas, precisamos de duas informações independentes.

:::exemplo Ingressos
Foram vendidos 200 ingressos, inteiros a R$ 40 e meias a R$ 20, arrecadando R$ 6.000. Quantas meias?
>> x + y = 200 e 40x + 20y = 6.000.
>> Da primeira: x = 200 − y.
>> 40(200 − y) + 20y = 6.000 → 8.000 − 20y = 6.000.
=> y = 100 meias (e 100 inteiras).
:::

No **método da adição**, você multiplica uma equação para que, somando, uma incógnita suma: x + y = 10 e x − y = 4 → somando, 2x = 14 → x = 7 e y = 3.
` },
      { titulo: 'O que a solução significa no gráfico', texto: `
Cada equação do 1º grau é uma reta. A solução do sistema é o **ponto de encontro** das retas.

- Retas que se cruzam: **uma** solução (sistema possível e determinado).
- Retas paralelas: **nenhuma** solução (impossível).
- Retas coincidentes: **infinitas** soluções (indeterminado).

:::conexao
Comparar planos de celular, tarifas ou preços de táxi é resolver um sistema: o ponto de encontro é onde os dois custam o mesmo.
:::
` }
    ],
    exercicios: [
      numero('x + y = 15 e x − y = 3. Quanto vale x?', 9, 'Somando: 2x = 18 → **x = 9** (y = 6).'),
      numero('Duas camisetas e uma calça custam R$ 160; uma camiseta e duas calças custam R$ 200. Qual o preço da calça?', 80, '2c + k = 160 e c + 2k = 200. Somando: 3c + 3k = 360 → c + k = 120. Então k = 200 − 120 = **R$ 80**.', { unidade: 'R$' })
    ],
    resumo: ['Duas incógnitas exigem duas equações independentes.', 'Substituição: isole e troque; adição: some para eliminar.', 'Solução = ponto de encontro das retas.', 'Paralelas: sem solução; coincidentes: infinitas.'],
    flashcards: [['Interpretação gráfica da solução de um sistema linear 2×2', 'O ponto de interseção das duas retas.'], ['Sistema com retas paralelas', 'Impossível (sem solução).'], ['Ideia do método da adição', 'Combinar as equações para eliminar uma incógnita.']],
    referencias: refs
  }),
  aula('mt-exponencial-log', {
    titulo: 'Função exponencial e logaritmos',
    duracaoMin: 45,
    nivel: 'intermediário',
    prerequisitos: ['mt-potencias', 'mt-funcao-afim'],
    resumoCurto: 'Crescimento que multiplica, decaimento, meia-vida e o logaritmo como a pergunta “qual expoente?”.',
    secoes: [
      { titulo: 'Crescer multiplicando', texto: `
Na função afim, a cada passo **somamos** o mesmo valor. Na **exponencial**, a cada passo **multiplicamos** pelo mesmo fator: f(t) = a · b^{t}.

- b > 1: crescimento (bactérias, juros compostos, viralização);
- 0 < b < 1: decaimento (remédio no sangue, radioatividade, depreciação).

:::exemplo Remédio no sangue
A cada 4 h, a quantidade de um medicamento no corpo cai pela metade. Começa com 400 mg. Quanto há após 12 h?
>> 12 h = 3 períodos de 4 h.
>> 400 × (½)^{3} = 400 ÷ 8.
=> 50 mg.
:::

:::analogia
Dobrar uma folha de papel: 1, 2, 4, 8, 16… camadas. Em 10 dobras são 1.024 camadas. É isso que “crescimento exponencial” significa.
:::
` },
      { titulo: 'Logaritmo: qual é o expoente?', texto: `
log_{b} a = x significa b^{x} = a. É só a pergunta “**b elevado a quanto dá a?**”.

- log_{10} 1000 = 3, porque 10^{3} = 1000;
- log_{2} 32 = 5, porque 2^{5} = 32.

:::formula Propriedades
- log(a · b) = log a + log b
- log(a ÷ b) = log a − log b
- log(a^{n}) = n · log a
:::

:::enem
Escalas logarítmicas aparecem em pH, decibéis e magnitude de terremotos: subir **1** unidade significa multiplicar por **10** a grandeza medida. Um pH 4 é 10 vezes mais ácido que um pH 5.
:::
` }
    ],
    exercicios: [
      numero('Uma cultura dobra a cada hora e começa com 300 bactérias. Quantas haverá após 5 h?', 9600, '300 × 2^{5} = 300 × 32 = **9.600**.'),
      numero('Calcule log_{3} 81.', 4, '3^{4} = 81 → **4**.'),
      escolha('Usando log 2 ≈ 0,3, quanto vale log 8?', ['0,6', '0,9', '2,4', '0,3'], 1, 'log 8 = log 2³ = 3 × 0,3 = **0,9**.')
    ],
    resumo: ['Exponencial: multiplica pelo mesmo fator a cada período.', 'Meia-vida: a cada período, divide por 2.', 'log_b a = x ⇔ b^x = a.', 'Escala logarítmica: +1 unidade = ×10.'],
    formulas: [formula('Função exponencial', 'f(t) = a · b^{t}'), formula('Definição de logaritmo', 'log_{b} a = x ⇔ b^{x} = a'), formula('Logaritmo de potência', 'log a^{n} = n · log a')],
    flashcards: [['log_{2} 64', '6'], ['Diferença entre crescimento linear e exponencial', 'Linear soma o mesmo valor; exponencial multiplica pelo mesmo fator.'], ['log(a·b)', 'log a + log b'], ['Na escala de pH, 1 unidade a menos significa…', 'Concentração de H⁺ 10 vezes maior.']],
    referencias: refs
  }),
  aula('mt-progressoes', {
    titulo: 'Progressões aritméticas e geométricas',
    duracaoMin: 40,
    prerequisitos: ['mt-equacoes'],
    resumoCurto: 'Sequências que somam (PA) ou multiplicam (PG): termo geral, soma dos termos e onde o Enem esconde cada uma.',
    secoes: [
      { titulo: 'PA: sempre a mesma soma', texto: `
Numa **progressão aritmética** cada termo é o anterior **mais** a razão r: 5, 8, 11, 14…(r = 3).

:::formula PA
- Termo geral: a_{n} = a_{1} + (n − 1)r
- Soma dos n primeiros: S_{n} = [[(a_{1} + a_{n}) · n | 2]]
:::

:::exemplo Economia mensal
Você guarda R$ 50 no 1º mês e R$ 10 a mais a cada mês. Quanto guarda no 12º mês e quanto acumulou?
>> a_{12} = 50 + 11 × 10 = 160.
>> S_{12} = (50 + 160) × 12 ÷ 2.
=> R$ 160 no 12º mês e R$ 1.260 no total.
:::

A ideia da soma veio, segundo a história contada sobre Gauss, de juntar o primeiro com o último: 1 + 100, 2 + 99… todos dão 101.
` },
      { titulo: 'PG: sempre o mesmo fator', texto: `
Numa **progressão geométrica** cada termo é o anterior **vezes** a razão q: 3, 6, 12, 24… (q = 2).

:::formula PG
- Termo geral: a_{n} = a_{1} · q^{n − 1}
- Soma dos n primeiros (q ≠ 1): S_{n} = [[a_{1}(q^{n} − 1) | q − 1]]
:::

:::conexao
PA é a versão discreta da função afim; PG é a versão discreta da exponencial. Juros simples formam PA; juros compostos, PG.
:::
` }
    ],
    exercicios: [
      numero('Qual o 20º termo da PA 7, 11, 15, …?', 83, 'a_{20} = 7 + 19 × 4 = **83**.'),
      numero('Qual a soma dos 10 primeiros termos da PG 1, 2, 4, …?', 1023, 'S = 1 × (2^{10} − 1) ÷ (2 − 1) = **1.023**.'),
      escolha('Uma cidade tem 10.000 habitantes e cresce 10% ao ano. A sequência das populações anuais é uma:', ['PA de razão 1.000', 'PG de razão 1,1', 'PA de razão 0,1', 'PG de razão 10'], 1, 'Crescer 10% é multiplicar por **1,1** a cada ano: PG.')
    ],
    resumo: ['PA soma a razão; PG multiplica pela razão.', 'PA: a_n = a_1 + (n − 1)r.', 'PG: a_n = a_1 · q^(n−1).', 'Juros simples ↔ PA; compostos ↔ PG.'],
    formulas: [formula('Termo geral da PA', 'a_{n} = a_{1} + (n − 1)r'), formula('Soma da PA', 'S_{n} = [[(a_{1} + a_{n})n | 2]]'), formula('Termo geral da PG', 'a_{n} = a_{1} · q^{n−1}')],
    flashcards: [['Termo geral da PA', 'a_n = a_1 + (n − 1)·r'], ['Soma dos termos da PA', '(a_1 + a_n)·n / 2'], ['Termo geral da PG', 'a_n = a_1 · q^(n−1)'], ['Crescimento de 5% ao ano forma que tipo de sequência?', 'PG de razão 1,05.']],
    referencias: refs
  }),
  aula('mt-combinatoria', {
    titulo: 'Análise combinatória: contar sem listar',
    duracaoMin: 45,
    nivel: 'intermediário',
    prerequisitos: ['mt-operacoes'],
    resumoCurto: 'Princípio fundamental da contagem, permutação, arranjo e combinação — e a pergunta que decide entre eles: a ordem importa?',
    secoes: [
      { titulo: 'Princípio fundamental da contagem', texto: `
Se uma escolha tem m opções e a seguinte tem n, as duas juntas têm **m × n** possibilidades.

:::exemplo Senhas
Uma senha tem 2 letras (26 opções) seguidas de 3 algarismos (10 opções). Quantas senhas existem?
>> 26 × 26 × 10 × 10 × 10.
=> 676.000 senhas.
:::

**Permutação** é arrumar n objetos distintos em fila: n! = n × (n − 1) × … × 1. Cinco pessoas numa fila: 5! = 120 maneiras.

:::dica Anagramas com letras repetidas
Divida pelos fatoriais das repetições. ARARA: [[5! | 3! · 2!]] = 10.
:::
` },
      { titulo: 'Arranjo ou combinação? A ordem decide', texto: `
| Situação | A ordem importa? | Ferramenta |
|---|---|---|
| Pódio (ouro, prata, bronze) | Sim | Arranjo |
| Presidente e vice | Sim | Arranjo |
| Comissão de 3 pessoas | Não | Combinação |
| Escolher 6 números na loteria | Não | Combinação |

:::formula
- Arranjo: A_{n,p} = [[n! | (n − p)!]]
- Combinação: C_{n,p} = [[n! | p!(n − p)!]]
:::

:::exemplo Comissão
De 8 voluntários, quantas comissões de 3 pessoas?
>> A ordem não importa (a comissão {Ana, Bia, Caio} é a mesma em qualquer ordem).
>> C_{8,3} = [[8 × 7 × 6 | 3 × 2 × 1]].
=> 56 comissões.
:::

:::atencao
Teste rápido: troque dois escolhidos de lugar. Se virou outra situação (outro pódio), é arranjo; se continuou a mesma (mesma comissão), é combinação.
:::
` }
    ],
    exercicios: [
      numero('Quantos anagramas tem a palavra LIVRO?', 120, '5 letras distintas: 5! = **120**.'),
      numero('Numa corrida com 10 atletas, de quantas formas pode sair o pódio (1º, 2º, 3º)?', 720, 'Ordem importa: 10 × 9 × 8 = **720**.'),
      numero('De quantas formas se escolhem 2 sabores de sorvete entre 6, sem repetir?', 15, 'Ordem não importa: C_{6,2} = 6 × 5 ÷ 2 = **15**.')
    ],
    resumo: ['PFC: multiplique as opções de cada etapa.', 'Permutação: n!.', 'A ordem importa → arranjo; não importa → combinação.', 'Repetições em anagramas: divida pelos fatoriais.'],
    formulas: [formula('Permutação', 'P_{n} = n!'), formula('Arranjo', 'A_{n,p} = [[n! | (n − p)!]]'), formula('Combinação', 'C_{n,p} = [[n! | p!(n − p)!]]')],
    flashcards: [['Escolher uma comissão: arranjo ou combinação?', 'Combinação — a ordem não importa.'], ['5! = ?', '120'], ['Anagramas de ARARA', '5!/(3!·2!) = 10'], ['C_{n,2} simplificado', 'n(n − 1)/2']],
    referencias: refs
  }),
  aula('mt-semelhanca', {
    titulo: 'Semelhança de triângulos e Teorema de Pitágoras',
    duracaoMin: 40,
    prerequisitos: ['mt-razao-proporcao'],
    resumoCurto: 'Triângulos com mesma forma têm lados proporcionais; triângulos retângulos obedecem a a² = b² + c².',
    secoes: [
      { titulo: 'Mesma forma, tamanhos diferentes', texto: `
Dois triângulos são **semelhantes** quando têm os mesmos ângulos. Aí os lados correspondentes são proporcionais.

:::exemplo Medir um prédio pela sombra
Uma pessoa de 1,8 m projeta sombra de 1,2 m. No mesmo instante, um prédio projeta sombra de 20 m. Qual a altura do prédio?
>> Os raios de sol são paralelos: os triângulos são semelhantes.
>> [[h | 20]] = [[1,8 | 1,2]].
=> h = 30 m.
:::

:::atencao
Se os lados se multiplicam por k, a **área** se multiplica por k² e o **volume** por k³. Uma maquete na escala 1:50 tem área 2.500 vezes menor que o real.
:::
` },
      { titulo: 'Pitágoras', texto: `
No triângulo retângulo, o lado oposto ao ângulo reto é a **hipotenusa** (a), o maior lado. Os outros são **catetos** (b e c).

:::formula Teorema de Pitágoras
a^{2} = b^{2} + c^{2}
:::

Ternos que aparecem sempre: (3, 4, 5), (5, 12, 13), (8, 15, 17) e seus múltiplos, como (6, 8, 10).

:::enem
Escadas apoiadas em paredes, rampas de acessibilidade, diagonais de telas e de terrenos retangulares são Pitágoras disfarçado. A diagonal de uma TV de 40” não é a largura!
:::
` }
    ],
    exercicios: [
      numero('Um terreno retangular mede 30 m por 40 m. Qual o comprimento da diagonal?', 50, '√{30² + 40²} = √{2500} = **50 m**.', { unidade: 'm' }),
      numero('Uma árvore projeta sombra de 6 m quando uma vara de 2 m projeta sombra de 1,5 m. Qual a altura da árvore?', 8, 'h/6 = 2/1,5 → h = **8 m**.', { unidade: 'm' }),
      escolha('Ampliando uma foto com fator 3 nos lados, a área fica multiplicada por:', ['3', '6', '9', '27'], 2, 'Área escala com k²: 3² = **9**.')
    ],
    resumo: ['Semelhantes: mesmos ângulos, lados proporcionais.', 'Lados ×k → área ×k² → volume ×k³.', 'Pitágoras: a² = b² + c² (a é a hipotenusa).', 'Ternos: 3-4-5, 5-12-13, 8-15-17.'],
    formulas: [formula('Pitágoras', 'a^{2} = b^{2} + c^{2}', 'a é a hipotenusa.')],
    flashcards: [['Teorema de Pitágoras', 'a² = b² + c², com a = hipotenusa.'], ['Se os lados dobram, a área…', 'quadruplica.'], ['Terno pitagórico mais famoso', '3, 4, 5'], ['Condição para semelhança de triângulos', 'Ângulos correspondentes iguais.']],
    referencias: refs
  }),
  aula('mt-trigonometria', {
    titulo: 'Trigonometria no triângulo retângulo',
    duracaoMin: 40,
    nivel: 'intermediário',
    prerequisitos: ['mt-semelhanca'],
    resumoCurto: 'Seno, cosseno e tangente como razões entre lados, os ângulos notáveis e as aplicações em rampas e alturas.',
    secoes: [
      { titulo: 'SOH-CAH-TOA em português', texto: `
Para um ângulo agudo θ do triângulo retângulo:

- **sen θ** = cateto oposto ÷ hipotenusa
- **cos θ** = cateto adjacente ÷ hipotenusa
- **tg θ** = cateto oposto ÷ cateto adjacente

| | 30° | 45° | 60° |
|---|---|---|---|
| sen | [[1 | 2]] | [[√2 | 2]] | [[√3 | 2]] |
| cos | [[√3 | 2]] | [[√2 | 2]] | [[1 | 2]] |
| tg | [[√3 | 3]] | 1 | √3 |

:::dica
A tabela tem simetria: o seno de 30° é o cosseno de 60°, e vice-versa. Basta decorar a linha do seno (1, √2, √3, todos sobre 2).
:::
` },
      { titulo: 'Aplicações: rampas, alturas e inclinação', texto: `
:::exemplo Rampa
Uma rampa de 10 m faz 30° com o chão. Qual o desnível vencido?
>> O desnível é o cateto oposto a 30°; a rampa é a hipotenusa.
>> sen 30° = h ÷ 10 → h = 10 × 0,5.
=> 5 m.
:::

A **inclinação** de uma rampa em porcentagem é a tangente × 100: subir 8 cm a cada 1 m é 8% de inclinação. As normas de acessibilidade limitam essa porcentagem.

:::conexao
Na Física, decompor forças num plano inclinado é exatamente isto: P·sen θ ao longo da rampa e P·cos θ perpendicular a ela.
:::
` }
    ],
    exercicios: [
      numero('Uma escada de 4 m forma 60° com o chão. A que altura ela toca a parede? (√3 ≈ 1,73)', 3.46, 'h = 4 · sen 60° = 4 × 0,865 ≈ **3,46 m**.', { unidade: 'm', tolerancia: 0.02 }),
      numero('Um observador a 20 m de um prédio vê o topo sob 45°. Qual a altura do prédio acima dos olhos dele?', 20, 'tg 45° = 1 = h/20 → **h = 20 m**.', { unidade: 'm' })
    ],
    resumo: ['sen = oposto/hipotenusa; cos = adjacente/hipotenusa; tg = oposto/adjacente.', 'sen 30° = 1/2; sen 45° = √2/2; sen 60° = √3/2.', 'sen θ = cos(90° − θ).', 'Inclinação % = tg θ × 100.'],
    formulas: [formula('Seno', 'sen θ = [[cateto oposto | hipotenusa]]'), formula('Cosseno', 'cos θ = [[cateto adjacente | hipotenusa]]'), formula('Tangente', 'tg θ = [[cateto oposto | cateto adjacente]]')],
    flashcards: [['sen 30°', '1/2'], ['tg 45°', '1'], ['cos 60°', '1/2'], ['Relação fundamental', 'sen²θ + cos²θ = 1']],
    referencias: refs
  }),
  aula('mt-geometria-espacial', {
    titulo: 'Geometria espacial: volumes e áreas de sólidos',
    duracaoMin: 45,
    nivel: 'intermediário',
    prerequisitos: ['mt-geometria-plana', 'mt-grandezas'],
    resumoCurto: 'Prismas, cilindros, pirâmides, cones e esferas: volume, planificação e a relação de 1/3 entre pirâmide e prisma.',
    secoes: [
      { titulo: 'Volume = área da base × altura (e o 1/3)', texto: `
Para **prismas e cilindros**, o volume é a área da base vezes a altura: V = A_{b} · h.

Para **pirâmides e cones**, que “afinam” até um ponto, o volume é **um terço** disso: V = [[A_{b} · h | 3]].

| Sólido | Volume |
|---|---|
| Paralelepípedo | a · b · c |
| Cubo | a^{3} |
| Cilindro | π r^{2} h |
| Cone | [[π r^{2} h | 3]] |
| Esfera | [[4 π r^{3} | 3]] |

:::exemplo Copo cônico × copo cilíndrico
Um copo cônico e um cilíndrico têm a mesma base e a mesma altura. Quantos copos cônicos enchem o cilíndrico?
=> 3, porque o cone tem 1/3 do volume do cilindro.
:::
` },
      { titulo: 'Área total e planificação', texto: `
A área total de um sólido é a soma das áreas de todas as faces — imagine “desmontar” a caixa (planificação).

- Cilindro: duas bases (2πr²) + lateral, que é um retângulo de largura 2πr e altura h: A = 2πr² + 2πrh.
- Cubo: 6 faces quadradas: 6a².

:::enem
Questões de embalagem pedem área (quanto material gasta) **ou** volume (quanto cabe). Leia qual das duas é pedida — é o erro mais comum.
:::
` }
    ],
    exercicios: [
      numero('Um cilindro tem raio 2 m e altura 5 m. Qual seu volume, com π = 3?', 60, '3 × 2² × 5 = **60 m³**.', { unidade: 'm³' }),
      numero('Uma pirâmide de base quadrada de lado 6 cm e altura 10 cm tem que volume?', 120, '(36 × 10) ÷ 3 = **120 cm³**.', { unidade: 'cm³' }),
      escolha('Se o raio de uma esfera dobra, seu volume fica multiplicado por:', ['2', '4', '6', '8'], 3, 'V ∝ r³: 2³ = **8**.')
    ],
    resumo: ['Prisma e cilindro: V = área da base × altura.', 'Pirâmide e cone: um terço disso.', 'Esfera: V = 4πr³/3.', 'Área = embalagem; volume = capacidade.'],
    formulas: [formula('Cilindro', 'V = π r^{2} h'), formula('Cone', 'V = [[π r^{2} h | 3]]'), formula('Esfera', 'V = [[4 π r^{3} | 3]]')],
    flashcards: [['Volume do cone em relação ao cilindro de mesma base e altura', 'Um terço.'], ['Área lateral do cilindro', '2πrh'], ['Volume da esfera', '4πr³/3'], ['Planificação da lateral de um cilindro', 'Um retângulo de largura 2πr e altura h.']],
    referencias: refs
  }),
  aula('mt-geometria-analitica', {
    titulo: 'Geometria analítica: pontos, distâncias e retas',
    duracaoMin: 40,
    nivel: 'intermediário',
    prerequisitos: ['mt-funcao-afim', 'mt-semelhanca'],
    resumoCurto: 'Plano cartesiano, distância entre pontos, ponto médio, coeficiente angular e equação da reta e da circunferência.',
    secoes: [
      { titulo: 'Distância e ponto médio', texto: `
A distância entre A(x_{1}, y_{1}) e B(x_{2}, y_{2}) é Pitágoras aplicado ao plano:

:::formula
d = √{(x_{2} − x_{1})^{2} + (y_{2} − y_{1})^{2}}
:::

O **ponto médio** é a média das coordenadas: M = ([[x_{1} + x_{2} | 2]], [[y_{1} + y_{2} | 2]]).

:::exemplo Mapa de bairro
Numa malha em que cada unidade vale 100 m, a escola está em (1, 2) e a casa em (4, 6). Qual a distância em linha reta?
>> Δx = 3, Δy = 4.
>> d = √{9 + 16} = 5 unidades.
=> 500 m.
:::
` },
      { titulo: 'Retas e circunferências', texto: `
O **coeficiente angular** m mede a inclinação: m = [[Δy | Δx]]. A equação da reta que passa por (x_{0}, y_{0}) é y − y_{0} = m(x − x_{0}).

- Retas **paralelas** têm o mesmo m.
- Retas **perpendiculares** têm m_{1} · m_{2} = −1.

A **circunferência** de centro (a, b) e raio r: (x − a)^{2} + (y − b)^{2} = r^{2}.

:::enem
Antenas com alcance circular, rotas em mapas quadriculados e “o ponto mais próximo” são as situações clássicas de geometria analítica no Enem.
:::
` }
    ],
    exercicios: [
      numero('Qual a distância entre (−1, 2) e (5, 10)?', 10, 'Δx = 6, Δy = 8 → √{100} = **10**.'),
      numero('Qual o coeficiente angular da reta que passa por (2, 3) e (6, 11)?', 2, 'm = (11 − 3) ÷ (6 − 2) = **2**.'),
      escolha('Uma antena em (0, 0) cobre um raio de 5 km. O ponto (3, 4) está:', ['fora da cobertura', 'exatamente na borda', 'dentro, longe da borda', 'impossível saber'], 1, 'Distância = √{9 + 16} = 5: **exatamente na borda**.')
    ],
    resumo: ['Distância entre pontos = Pitágoras no plano.', 'Ponto médio = média das coordenadas.', 'm = Δy/Δx; paralelas: mesmo m; perpendiculares: m₁m₂ = −1.', 'Circunferência: (x − a)² + (y − b)² = r².'],
    formulas: [formula('Distância entre pontos', 'd = √{(Δx)^{2} + (Δy)^{2}}'), formula('Coeficiente angular', 'm = [[Δy | Δx]]'), formula('Circunferência', '(x − a)^{2} + (y − b)^{2} = r^{2}')],
    flashcards: [['Condição de perpendicularidade entre retas', 'm₁ · m₂ = −1'], ['Ponto médio de (2, 4) e (6, 10)', '(4, 7)'], ['Equação da circunferência de centro (a, b) e raio r', '(x − a)² + (y − b)² = r²']],
    referencias: refs
  }),
  aula('mt-graficos-tabelas', {
    titulo: 'Leitura de gráficos e tabelas sem cair em armadilhas',
    duracaoMin: 35,
    resumoCurto: 'Barras, linhas, setores e tabelas: como ler eixos, escalas e legendas e responder exatamente o que foi perguntado.',
    secoes: [
      { titulo: 'Cada gráfico tem um trabalho', texto: `
| Gráfico | Serve para |
|---|---|
| Barras/colunas | comparar categorias |
| Linhas | mostrar evolução no tempo |
| Setores (pizza) | mostrar partes de um todo (soma 100%) |
| Dispersão | relacionar duas variáveis |

:::atencao Eixo que não começa no zero
Se o eixo vertical começa em 90, uma diferença de 92 para 96 parece enorme. Leia os **números**, não o tamanho das barras.
:::

:::dica Roteiro de leitura
1. Título e fonte; 2. o que cada eixo mede e em que **unidade** (mil? milhões? %?); 3. legenda; 4. só então a pergunta.
:::
` },
      { titulo: 'Variação, taxa e porcentagem de quê?', texto: `
Gráficos de porcentagem enganam: crescer de 10% para 15% é um aumento de **5 pontos percentuais**, mas de **50%** em termos relativos.

:::exemplo Desemprego
A taxa de desemprego passou de 8% para 12%. Houve aumento de quanto?
>> Em pontos percentuais: 12 − 8 = 4 p.p.
>> Relativo: 4 ÷ 8 = 0,5.
=> 4 pontos percentuais, ou aumento relativo de 50%.
:::

:::enem
Muitas alternativas trazem afirmações verdadeiras que **não respondem** à pergunta. Sublinhe o que se pede (o maior? a diferença? a variação percentual?) antes de olhar as opções.
:::
` }
    ],
    exercicios: [
      numero('Uma taxa subiu de 20% para 25%. Qual o aumento relativo, em %?', 25, '(25 − 20) ÷ 20 = 0,25 = **25%** (e 5 pontos percentuais).', { unidade: '%' }),
      escolha('Para mostrar a evolução mensal da temperatura média de uma cidade, o gráfico mais adequado é o de:', ['setores', 'linhas', 'pictograma de pizza', 'dispersão sem tempo'], 1, 'Evolução no tempo → **linhas**.')
    ],
    resumo: ['Barras comparam; linhas mostram tempo; setores mostram partes do todo.', 'Confira onde o eixo começa e a unidade.', 'Pontos percentuais ≠ variação percentual.', 'Responda exatamente o que foi perguntado.'],
    flashcards: [['Passar de 10% para 12% é aumento de…', '2 pontos percentuais (20% relativo).'], ['Gráfico ideal para partes de um todo', 'Setores (pizza).'], ['Primeira coisa a ler num gráfico', 'Título, eixos e unidades.']],
    referencias: refs
  })
];
