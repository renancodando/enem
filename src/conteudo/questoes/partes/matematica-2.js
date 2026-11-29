// Questões autorais de Matemática (parte 2) — inéditas, no estilo do Enem. RNCWEB
const q = (dados) => ({ area: 'matematica', disciplina: 'matematica', autoral: true, ...dados });

export default [
  q({ id: 'mt-006', topico: 'mt-fracoes', aula: 'mt-fracoes', habilidade: 'MT-H3', dificuldade: 1,
    enunciado: `Uma cooperativa dividiu a produção de mel da seguinte forma: [[1 | 2]] foi vendida em feiras, [[1 | 3]] foi para merenda escolar e o restante ficou em estoque.

Que fração da produção ficou em estoque?`,
    alternativas: ['[[1 | 6]]', '[[2 | 5]]', '[[5 | 6]]', '[[1 | 3]]', '[[2 | 3]]'], correta: 0,
    resolucao: `Vendido + merenda: [[1 | 2]] + [[1 | 3]] = [[3 | 6]] + [[2 | 6]] = [[5 | 6]]. Estoque: 1 − [[5 | 6]] = **[[1 | 6]]**.`,
    porQue: ['Correta: 1 − 5/6 = 1/6.', 'Somou numeradores e denominadores: (1+1)/(2+3), operação inválida.', '5/6 é o que saiu, não o que ficou.', '1/3 é a parte da merenda, não a do estoque.', '2/3 seria o que sobra só depois da merenda (1 − 1/3).'] }),
  q({ id: 'mt-007', topico: 'mt-fracoes', aula: 'mt-fracoes', habilidade: 'MT-H1', dificuldade: 2,
    enunciado: `Uma receita de pão rende 12 unidades e usa [[3 | 4]] de xícara de óleo. Uma padaria comunitária quer fazer 30 pães com a mesma receita.

Quantas xícaras de óleo serão necessárias?`,
    alternativas: ['1,5', '1,875', '2,25', '2,5', '3,0'], correta: 1,
    resolucao: `30 pães são [[30 | 12]] = 2,5 receitas. Óleo: 2,5 × [[3 | 4]] = 2,5 × 0,75 = **1,875 xícara**.`,
    porQue: ['Usou o dobro da receita (2 × 0,75).', 'Correta: 2,5 × 0,75 = 1,875.', 'Usou 3 receitas.', 'Confundiu o número de receitas (2,5) com a quantidade de óleo.', 'Usou 4 receitas.'] }),
  q({ id: 'mt-008', topico: 'mt-razao-proporcao', aula: 'mt-razao-proporcao', habilidade: 'MT-H16', dificuldade: 1,
    enunciado: `Para preparar um suco, a embalagem recomenda 1 parte de concentrado para 6 partes de água. Uma escola vai preparar 21 litros de suco já misturado.

Quantos litros de concentrado serão usados?`,
    alternativas: ['3,0', '3,5', '4,2', '6,0', '7,0'], correta: 0,
    resolucao: `Cada “porção” tem 1 + 6 = 7 partes. 21 ÷ 7 = 3 litros por parte. Concentrado = 1 parte = **3 litros** (e 18 litros de água).`,
    porQue: ['Correta: 21 ÷ 7 × 1 = 3.', 'Dividiu 21 por 6, ignorando que o total inclui o concentrado.', 'Dividiu 21 por 5.', 'Confundiu concentrado com a proporção de água.', 'Dividiu 21 por 3.'] }),
  q({ id: 'mt-009', topico: 'mt-razao-proporcao', aula: 'mt-razao-proporcao', habilidade: 'MT-H16', dificuldade: 2,
    enunciado: `Em um mutirão, 6 voluntários limpam uma praça em 8 horas, trabalhando todos no mesmo ritmo. A organização conseguiu 10 voluntários.

Mantido o ritmo de trabalho, em quanto tempo a praça será limpa?`,
    alternativas: ['4 h 48 min', '5 h', '13 h 20 min', '4 h 08 min', '6 h'], correta: 0,
    resolucao: `Grandezas inversamente proporcionais: 6 × 8 = 10 × t → t = 48 ÷ 10 = 4,8 h. 0,8 h = 48 min. Resposta: **4 h 48 min**.`,
    porQue: ['Correta: 4,8 h = 4 h 48 min.', 'Arredondou 4,8 h para 5 h.', 'Fez regra de três direta (mais voluntários, mais tempo).', 'Converteu 0,8 h como 8 minutos.', 'Subtraiu um tempo fixo por voluntário a mais; a relação correta é inversamente proporcional.'] }),
  q({ id: 'mt-010', topico: 'mt-razao-proporcao', aula: 'mt-razao-proporcao', habilidade: 'MT-H18', dificuldade: 3,
    enunciado: `Uma gráfica imprime 1.800 folhetos em 4 horas usando 3 impressoras iguais. Para uma campanha de vacinação, precisa imprimir 4.500 folhetos usando 5 impressoras.

Em quantas horas o trabalho será concluído?`,
    alternativas: ['4', '6', '10', '16,7', '2,4'], correta: 1,
    resolucao: `Taxa por impressora: 1800 ÷ (3 × 4) = 150 folhetos por hora. Com 5 impressoras: 750 por hora. Tempo: 4500 ÷ 750 = **6 h**.`,
    porQue: ['Manteve o tempo original.', 'Correta: 4500 ÷ (5 × 150) = 6.', 'Considerou só a razão entre as quantidades de folhetos (2,5 × 4) sem o aumento de impressoras.', 'Tratou impressoras como diretamente proporcionais ao tempo.', 'Considerou só a mudança no número de impressoras e esqueceu o aumento de folhetos.'] }),
  q({ id: 'mt-011', topico: 'mt-funcao-afim', aula: 'mt-funcao-afim', habilidade: 'MT-H19', dificuldade: 1,
    enunciado: `Um aplicativo de transporte cobra uma tarifa fixa de R$ 4,00 mais R$ 1,80 por quilômetro rodado.

A expressão que dá o valor V, em reais, de uma corrida de x quilômetros é`,
    alternativas: ['V = 4x + 1,80', 'V = 1,80x + 4', 'V = 5,80x', 'V = 1,80x − 4', 'V = 4 + 1,80'], correta: 1,
    resolucao: `O valor fixo é o termo independente (b = 4) e o valor por km multiplica x (a = 1,80): **V = 1,80x + 4**.`,
    porQue: ['Trocou o valor fixo com o valor por quilômetro.', 'Correta.', 'Somou fixo e variável, como se a tarifa fixa fosse cobrada por km.', 'Subtraiu a tarifa fixa.', 'Ignorou a quantidade de quilômetros.'] }),
  q({ id: 'mt-012', topico: 'mt-funcao-afim', aula: 'mt-funcao-afim', habilidade: 'MT-H20', dificuldade: 2,
    enunciado: `O gráfico de uma função afim mostra o nível de água de uma cisterna, em centímetros, ao longo dos dias sem chuva: no dia 0 o nível era 180 cm e, no dia 12, era 120 cm. A diminuição é constante.

Mantida essa tendência, em que dia a cisterna ficará vazia (nível 0)?`,
    alternativas: ['Dia 24', 'Dia 30', 'Dia 36', 'Dia 40', 'Dia 60'], correta: 2,
    resolucao: `Taxa: (120 − 180) ÷ 12 = −5 cm/dia. Nível: N(t) = 180 − 5t. N(t) = 0 → t = 36. **Dia 36**.`,
    porQue: ['Supôs que em mais 12 dias secaria, sem calcular a taxa.', 'Dividiu 180 por 6.', 'Correta: 180 ÷ 5 = 36.', 'Errou a taxa como −4,5 cm/dia.', 'Dividiu 120 por 2.'] }),
  q({ id: 'mt-013', topico: 'mt-funcao-afim', aula: 'mt-funcao-afim', habilidade: 'MT-H21', dificuldade: 2,
    enunciado: `Dois planos de internet são oferecidos em uma cidade:

- **Plano X:** R$ 60 por mês, sem limite de dados.
- **Plano Y:** R$ 25 por mês mais R$ 7 por gigabyte usado.

A partir de quantos gigabytes por mês o Plano X passa a ser mais vantajoso?`,
    alternativas: ['Mais de 3 GB', 'Mais de 5 GB', 'Mais de 7 GB', 'Mais de 8 GB', 'Mais de 12 GB'], correta: 1,
    resolucao: `Iguale: 25 + 7g = 60 → 7g = 35 → g = 5. Acima de 5 GB, o Plano Y custa mais que R$ 60, então o **X compensa para mais de 5 GB**.`,
    porQue: ['Não iguala corretamente os custos.', 'Correta.', 'Confundiu o preço do GB com a quantidade.', 'Dividiu 60 por 7, ignorando a tarifa fixa do plano Y.', 'Somou as mensalidades (85) e dividiu por 7.'] }),
  q({ id: 'mt-014', topico: 'mt-funcao-afim', aula: 'mt-funcao-afim', habilidade: 'MT-H20', dificuldade: 3,
    enunciado: `Uma loja de bicicletas tem custo fixo mensal de R$ 9.000 e custo de R$ 450 por bicicleta montada. Cada bicicleta é vendida por R$ 750.

Quantas bicicletas a loja precisa vender por mês para não ter prejuízo (lucro maior ou igual a zero)?`,
    alternativas: ['12', '20', '30', '13', '8'], correta: 2,
    resolucao: `Lucro: L(x) = 750x − (9000 + 450x) = 300x − 9000. L(x) ≥ 0 → x ≥ 30. **30 bicicletas**.`,
    porQue: ['Dividiu 9000 por 750, esquecendo o custo variável.', 'Dividiu 9000 por 450, confundindo custo com margem.', 'Correta: 9000 ÷ 300.', 'Somou o custo de uma bicicleta ao fixo e dividiu pelo preço de venda.', 'Somou preço e custo unitário (1.200) e dividiu o custo fixo por esse valor.'] }),
  q({ id: 'mt-015', topico: 'mt-funcao-quadratica', aula: 'mt-funcao-quadratica', habilidade: 'MT-H21', dificuldade: 2,
    enunciado: `Um produtor quer cercar uma horta retangular encostada num muro, usando 40 m de tela nos outros três lados. Se x é a medida de cada lado perpendicular ao muro, a área é A(x) = x(40 − 2x).

Qual é a maior área possível da horta?`,
    alternativas: ['100 m²', '150 m²', '200 m²', '400 m²', '800 m²'], correta: 2,
    resolucao: `A(x) = −2x² + 40x. Vértice: x_{v} = −40 ÷ (2 × −2) = 10 m. A(10) = 10 × 20 = **200 m²**.`,
    porQue: ['Usou um quadrado de 10 m sem considerar o lado paralelo ao muro (20 m).', 'Não corresponde ao máximo.', 'Correta.', 'Imaginou 20 × 20, mas a tela só tem 40 m para três lados.', 'Multiplicou 40 por 20.'] }),
  q({ id: 'mt-016', topico: 'mt-funcao-quadratica', aula: 'mt-funcao-quadratica', habilidade: 'MT-H20', dificuldade: 2,
    enunciado: `A altura de um foguete de garrafa PET, em metros, é dada por h(t) = −5t² + 30t, com t em segundos.

Após quantos segundos o foguete volta ao chão?`,
    alternativas: ['3 s', '5 s', '6 s', '15 s', '30 s'], correta: 2,
    resolucao: `h(t) = 0 → −5t² + 30t = 0 → t(−5t + 30) = 0 → t = 0 ou t = 6. O foguete volta ao chão em **6 s** (o máximo ocorre em t = 3 s).`,
    porQue: ['3 s é o instante da altura máxima, não da volta ao chão.', 'Não é raiz da função.', 'Correta.', 'Dividiu 30 por 2.', 'Confundiu o coeficiente b com o tempo.'] }),
  q({ id: 'mt-017', topico: 'mt-funcao-quadratica', aula: 'mt-funcao-quadratica', habilidade: 'MT-H21', dificuldade: 3,
    enunciado: `Uma barraca vende 200 espetinhos por dia a R$ 8,00. O dono percebeu que, para cada R$ 1,00 de aumento no preço, vende 20 espetinhos a menos.

Qual preço maximiza a receita diária?`,
    alternativas: ['R$ 8,00', 'R$ 9,00', 'R$ 10,00', 'R$ 12,00', 'R$ 14,00'], correta: 1,
    resolucao: `Com x aumentos de R$ 1: preço (8 + x) e quantidade (200 − 20x). R(x) = (8 + x)(200 − 20x) = −20x² + 40x + 1600. x_{v} = −40 ÷ (−40) = 1. Preço ótimo: **R$ 9,00** (receita de R$ 1.620).`,
    porQue: ['Manter o preço dá R$ 1.600, menos que R$ 1.620.', 'Correta.', 'Com R$ 10, a receita é 10 × 160 = R$ 1.600.', 'Com R$ 12, a receita é 12 × 120 = R$ 1.440.', 'Com R$ 14, a receita é 14 × 80 = R$ 1.120.'] }),
  q({ id: 'mt-018', topico: 'mt-estatistica', aula: 'mt-estatistica', habilidade: 'MT-H27', dificuldade: 1,
    enunciado: `Os tempos, em minutos, que sete estudantes levam de casa até a escola são: 15, 40, 20, 10, 25, 20, 75.

A mediana desses tempos é`,
    alternativas: ['20 min', '25 min', '29,3 min', '40 min', '15 min'], correta: 0,
    resolucao: `Em ordem: 10, 15, 20, **20**, 25, 40, 75. O termo central (4º) é **20 min**.`,
    porQue: ['Correta.', '25 é o 5º termo.', '29,3 é a média (205 ÷ 7).', '40 é o 2º maior valor.', '15 é o 2º menor valor.'] }),
  q({ id: 'mt-019', topico: 'mt-estatistica', aula: 'mt-estatistica', habilidade: 'MT-H29', dificuldade: 2,
    enunciado: `Em um bairro, a renda mensal de 9 famílias é de R$ 1.800 cada, e a de uma família é de R$ 41.800. Uma reportagem afirmou que “a renda típica das famílias do bairro é de R$ 5.800”.

A afirmação é inadequada porque a reportagem usou`,
    alternativas: ['a moda, que não existe nesse caso.', 'a média, distorcida por um valor discrepante; a mediana (R$ 1.800) representaria melhor.', 'a mediana, que sempre supera a média.', 'a amplitude, que mede dispersão.', 'o desvio padrão, que mede a renda típica.'], correta: 1,
    resolucao: `Média: (9 × 1800 + 41800) ÷ 10 = (16200 + 41800) ÷ 10 = 5800. Ela foi puxada por uma única renda muito alta. A mediana é R$ 1.800, valor que de fato representa a maioria.`,
    porQue: ['A moda existe (R$ 1.800) e não foi a medida usada.', 'Correta.', 'A mediana não é sempre maior que a média; aqui é menor.', 'R$ 5.800 não é a amplitude (que seria R$ 40.000).', 'Desvio padrão mede dispersão, não valor típico.'] }),
  q({ id: 'mt-020', topico: 'mt-estatistica', aula: 'mt-estatistica', habilidade: 'MT-H28', dificuldade: 2,
    enunciado: `Um curso calcula a nota final pela média ponderada: prova (peso 3), trabalho (peso 2) e participação (peso 1). Uma estudante tirou 6,0 na prova, 8,5 no trabalho e 10,0 na participação.

Qual foi a nota final?`,
    alternativas: ['7,50', '8,17', '8,83', '15,00', '6,00'], correta: 0,
    resolucao: `(6 × 3 + 8,5 × 2 + 10 × 1) ÷ (3 + 2 + 1) = (18 + 17 + 10) ÷ 6 = 45 ÷ 6 = **7,5**.`,
    porQue: ['Correta.', 'É a média simples (24,5 ÷ 3), ignorando os pesos.', 'Inverteu os pesos da prova e da participação.', 'Dividiu 45 pelo número de notas (3), e não pela soma dos pesos (6).', 'Considerou apenas a nota da prova, que tem o maior peso.'] }),
  q({ id: 'mt-021', topico: 'mt-probabilidade', aula: 'mt-probabilidade', habilidade: 'MT-H28', dificuldade: 1,
    enunciado: `Em uma rifa beneficente, foram vendidos 400 bilhetes numerados. Uma pessoa comprou 12 bilhetes.

A probabilidade de ela ser sorteada é`,
    alternativas: ['1,2%', '3%', '12%', '0,3%', '33%'], correta: 1,
    resolucao: `P = 12 ÷ 400 = 0,03 = **3%**.`,
    porQue: ['Dividiu 12 por 1000.', 'Correta.', 'Confundiu o número de bilhetes com a porcentagem.', 'Dividiu 12 por 4000.', 'Dividiu 400 por 12 e tratou como porcentagem.'] }),
  q({ id: 'mt-022', topico: 'mt-probabilidade', aula: 'mt-probabilidade', habilidade: 'MT-H28', dificuldade: 2,
    enunciado: `Uma caixa tem 5 canetas azuis e 3 pretas. Duas canetas são retiradas ao acaso, uma após a outra, **sem reposição**.

Qual a probabilidade de as duas serem pretas?`,
    alternativas: ['[[9 | 64]]', '[[3 | 28]]', '[[3 | 8]]', '[[6 | 8]]', '[[1 | 4]]'], correta: 1,
    resolucao: `1ª preta: [[3 | 8]]. 2ª preta (sobraram 2 pretas em 7): [[2 | 7]]. P = [[3 | 8]] × [[2 | 7]] = [[6 | 56]] = **[[3 | 28]]**.`,
    porQue: ['Calculou com reposição: (3/8)².', 'Correta.', 'É só a probabilidade da primeira ser preta.', 'Somou as probabilidades em vez de multiplicar.', 'Não corresponde ao cálculo correto.'] }),
  q({ id: 'mt-023', topico: 'mt-probabilidade', aula: 'mt-probabilidade', habilidade: 'MT-H30', dificuldade: 3,
    enunciado: `Um teste rápido para uma doença acerta 90% das vezes em cada aplicação, de forma independente. Um posto de saúde aplica o teste três vezes em cada paciente.

A probabilidade de as três aplicações errarem, para um mesmo paciente, é`,
    alternativas: ['0,1%', '1%', '10%', '27%', '30%'], correta: 0,
    resolucao: `Cada aplicação erra com probabilidade 0,1. Três erros independentes: 0,1 × 0,1 × 0,1 = 0,001 = **0,1%**.`,
    porQue: ['Correta.', 'Multiplicou só dois erros (0,1²).', 'É a chance de um único erro.', 'Calculou 3 × 0,9 × 0,1, que não representa o evento pedido.', 'Somou os três erros (0,1 + 0,1 + 0,1).'] }),
  q({ id: 'mt-024', topico: 'mt-financeira', aula: 'mt-financeira', habilidade: 'MT-H3', dificuldade: 1,
    enunciado: `Uma pessoa pegou R$ 2.000 emprestados com um parente, combinando juros simples de 1,5% ao mês, por 10 meses.

Quanto ela devolverá ao final do prazo?`,
    alternativas: ['R$ 2.030', 'R$ 2.150', 'R$ 2.300', 'R$ 3.000', 'R$ 2.320'], correta: 2,
    resolucao: `J = 2000 × 0,015 × 10 = 300. M = 2000 + 300 = **R$ 2.300**.`,
    porQue: ['Aplicou a taxa só uma vez.', 'Calculou só 5 meses de juros.', 'Correta.', 'Usou taxa de 5% ao mês.', 'Aproximou um cálculo de juros compostos.'] }),
  q({ id: 'mt-025', topico: 'mt-financeira', aula: 'mt-financeira', habilidade: 'MT-H5', dificuldade: 2,
    enunciado: `Uma dívida de R$ 1.000 no rotativo do cartão cresce a juros compostos de 10% ao mês, sem pagamentos.

Use 1,1³ = 1,331. O valor da dívida após 3 meses será`,
    alternativas: ['R$ 1.030', 'R$ 1.300', 'R$ 1.331', 'R$ 1.100', 'R$ 3.310'], correta: 2,
    resolucao: `M = 1000 × 1,1³ = 1000 × 1,331 = **R$ 1.331**. No regime simples seria R$ 1.300 — a diferença são os juros sobre juros.`,
    porQue: ['Usou 1% ao mês.', 'Calculou juros simples.', 'Correta.', 'Aplicou só um mês de juros.', 'Multiplicou o capital por 3,31.'] }),
  q({ id: 'mt-026', topico: 'mt-financeira', aula: 'mt-financeira', habilidade: 'MT-H5', dificuldade: 3,
    enunciado: `Uma geladeira custa R$ 2.400 à vista ou em duas parcelas de R$ 1.300, sendo a primeira no ato da compra e a segunda 30 dias depois.

A taxa mensal de juros embutida no parcelamento é de, aproximadamente,`,
    alternativas: ['4,2%', '8,3%', '18,2%', '15,4%', '7,7%'], correta: 2,
    resolucao: `Pagando R$ 1.300 na hora, o saldo financiado é 2400 − 1300 = 1100. Depois de um mês, paga 1300: juros de 200 sobre 1100. Taxa = 200 ÷ 1100 ≈ **18,2%** ao mês.`,
    porQue: ['Calculou 100 ÷ 2400.', 'Calculou 200 ÷ 2400, sem descontar a entrada.', 'Correta.', 'Dividiu os juros pela parcela (200 ÷ 1300), e não pelo saldo financiado.', 'Dividiu os juros pelo total a prazo (200 ÷ 2600).'] }),
  q({ id: 'mt-027', topico: 'mt-geometria-plana', aula: 'mt-geometria-plana', habilidade: 'MT-H12', dificuldade: 1,
    enunciado: `Um quintal retangular de 9 m por 6 m será coberto com placas de grama de 0,5 m por 1 m.

Quantas placas serão necessárias, sem considerar perdas?`,
    alternativas: ['54', '108', '27', '30', '216'], correta: 1,
    resolucao: `Área do quintal: 54 m². Área de cada placa: 0,5 m². Placas: 54 ÷ 0,5 = **108**.`,
    porQue: ['Considerou placas de 1 m².', 'Correta.', 'Multiplicou por 0,5 em vez de dividir.', 'Usou o perímetro (30 m).', 'Considerou placas de 0,25 m².'] }),
  q({ id: 'mt-028', topico: 'mt-geometria-plana', aula: 'mt-geometria-plana', habilidade: 'MT-H8', dificuldade: 2,
    enunciado: `Uma praça circular de 20 m de raio terá um caminho em volta, formando uma coroa circular com 2 m de largura (raio externo de 22 m). Use π = 3.

A área do caminho é`,
    alternativas: ['12 m²', '84 m²', '252 m²', '264 m²', '1.452 m²'], correta: 2,
    resolucao: `Área da coroa = π(22² − 20²) = 3 × (484 − 400) = 3 × 84 = **252 m²**.`,
    porQue: ['Usou só a diferença dos raios ao quadrado multiplicada por 3: 3 × 2².', 'Esqueceu de multiplicar por π.', 'Correta.', 'Calculou o comprimento da circunferência externa (2 × 3 × 22 × 2).', 'É a área total do círculo de raio 22.'] }),
  q({ id: 'mt-029', topico: 'mt-geometria-plana', aula: 'mt-geometria-plana', habilidade: 'MT-H9', dificuldade: 2,
    enunciado: `Uma fotografia quadrada de 10 cm de lado foi ampliada para 30 cm de lado para uma exposição.

Em relação à original, a área da ampliação é`,
    alternativas: ['3 vezes maior', '6 vezes maior', '9 vezes maior', '20 vezes maior', '30 vezes maior'], correta: 2,
    resolucao: `Os lados foram multiplicados por 3, então a área é multiplicada por 3² = **9**. (100 cm² → 900 cm².)`,
    porQue: ['Confundiu o fator linear com o de área.', 'Dobrou o fator linear.', 'Correta.', 'Subtraiu os lados.', 'Confundiu com a medida do novo lado.'] }),
  q({ id: 'mt-030', topico: 'mt-escalas', aula: 'mt-escalas', habilidade: 'MT-H11', dificuldade: 1,
    enunciado: `Em um mapa com escala 1:250.000, a distância em linha reta entre duas cidades é de 8 cm.

A distância real entre elas é`,
    alternativas: ['2 km', '20 km', '200 km', '31,25 km', '2.000 km'], correta: 1,
    resolucao: `8 cm × 250.000 = 2.000.000 cm = 20.000 m = **20 km**.`,
    porQue: ['Errou a conversão de cm para km por um fator 10.', 'Correta.', 'Errou a conversão por um fator 10 para mais.', 'Dividiu 250.000 por 8.', 'Errou a conversão por um fator 100.'] }),
  q({ id: 'mt-031', topico: 'mt-escalas', aula: 'mt-escalas', habilidade: 'MT-H10', dificuldade: 2,
    enunciado: `Uma família consumiu 18 m³ de água em um mês. Uma campanha sugere reduzir o consumo para 120 litros por pessoa por dia. A família tem 4 pessoas e o mês tem 30 dias.

Em quantos litros a família precisa reduzir o consumo mensal para atingir a meta?`,
    alternativas: ['3.600 L', '14.400 L', '480 L', '1.440 L', '600 L'], correta: 0,
    resolucao: `Meta mensal: 120 × 4 × 30 = 14.400 L. Consumo atual: 18 m³ = 18.000 L. Redução: 18.000 − 14.400 = **3.600 L**.`,
    porQue: ['Correta.', '14.400 L é a meta, não a redução.', 'É o consumo diário da família pela meta (120 × 4).', 'Errou a conversão de m³ para litros (usou 1 m³ = 100 L).', 'É o consumo médio diário atual (18.000 ÷ 30), não a redução.'] })
];
