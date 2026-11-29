// Questões autorais de Física — inéditas, no estilo do Enem. RNCWEB
const q = (d) => ({ area: 'natureza', disciplina: 'fisica', autoral: true, ...d });

export default [
  q({ id: 'fi-001', topico: 'fi-cinematica', aula: 'fi-cinematica', habilidade: 'CN-H20', dificuldade: 1,
    enunciado: `Um aplicativo de navegação informou que um trajeto de 36 km, numa avenida com semáforos, foi percorrido em 45 minutos.

A velocidade média nesse trajeto foi de`,
    alternativas: ['36 km/h', '45 km/h', '48 km/h', '60 km/h', '80 km/h'], correta: 2,
    resolucao: `45 min = 0,75 h. v_{m} = 36 ÷ 0,75 = **48 km/h**.`,
    porQue: ['Supôs que o trajeto levou 1 hora.', 'Confundiu minutos com km/h.', 'Correta.', 'Usou 36 minutos (0,6 h) no lugar de 45 minutos.', 'Dividiu 36 por 0,45, convertendo minutos como se fossem decimais de hora.'] }),
  q({ id: 'fi-002', topico: 'fi-cinematica', aula: 'fi-cinematica', habilidade: 'CN-H20', dificuldade: 2,
    enunciado: `Em campanhas de trânsito, afirma-se que, ao dobrar a velocidade de um veículo, a distância necessária para pará-lo, mantida a mesma desaceleração dos freios, fica muito maior.

Considerando apenas a frenagem (sem tempo de reação), a distância de frenagem passa a ser`,
    alternativas: ['a mesma.', 'o dobro.', 'o triplo.', 'o quádruplo.', 'a metade.'], correta: 3,
    resolucao: `Por Torricelli, com velocidade final zero: Δs = [[v_{0}^{2} | 2a]]. A distância é proporcional ao **quadrado** da velocidade: dobrar v multiplica Δs por 4.`,
    porQue: ['A distância depende da velocidade inicial.', 'Seria verdade se a distância fosse proporcional a v, mas é a v².', 'Não há relação cúbica.', 'Correta: (2v)² = 4v².', 'Velocidade maior exige distância maior, não menor.'] }),
  q({ id: 'fi-003', topico: 'fi-cinematica', aula: 'fi-cinematica', habilidade: 'CN-H17', dificuldade: 2,
    enunciado: `Um gráfico de velocidade (v) em função do tempo (t) de um elevador mostra: de 0 a 2 s, v cresce uniformemente de 0 a 2 m/s; de 2 s a 8 s, v permanece em 2 m/s; de 8 s a 10 s, v cai uniformemente até 0.

Quanto o elevador se deslocou nesses 10 s?`,
    alternativas: ['10 m', '12 m', '16 m', '20 m', '8 m'], correta: 2,
    resolucao: `Deslocamento = área sob v × t. Trapézio: bases 10 s e 6 s, altura 2 m/s → (10 + 6) × 2 ÷ 2 = **16 m**. (Ou: 2 + 12 + 2.)`,
    porQue: ['Considerou velocidade média de 1 m/s.', 'Contou só o trecho de velocidade constante.', 'Correta.', 'Considerou 2 m/s durante os 10 s inteiros.', 'Não corresponde à área do gráfico.'] }),
  q({ id: 'fi-004', topico: 'fi-dinamica', aula: 'fi-dinamica', habilidade: 'CN-H20', dificuldade: 1,
    enunciado: `Em uma colisão frontal, passageiros sem cinto de segurança continuam se movendo para a frente mesmo depois que o carro para bruscamente.

Esse fenômeno é explicado pela`,
    alternativas: ['lei da ação e reação.', 'lei da gravitação universal.', 'inércia (1ª lei de Newton).', 'conservação da carga elétrica.', 'lei de Ohm.'], correta: 2,
    resolucao: `Sem uma força que os detenha, os corpos tendem a manter o movimento que tinham: é a **inércia**. O cinto aplica essa força.`,
    porQue: ['Ação e reação descreve pares de forças, não a tendência de manter o movimento.', 'Gravitação não explica o movimento horizontal dos passageiros.', 'Correta.', 'Não há relação com cargas elétricas.', 'Lei de Ohm trata de circuitos elétricos.'] }),
  q({ id: 'fi-005', topico: 'fi-dinamica', aula: 'fi-dinamica', habilidade: 'CN-H20', dificuldade: 2,
    enunciado: `Uma estudante empurra horizontalmente uma caixa de 20 kg com força de 100 N num piso onde a força de atrito sobre a caixa é de 60 N.

A aceleração da caixa é de`,
    alternativas: ['0,5 m/s²', '2,0 m/s²', '3,0 m/s²', '5,0 m/s²', '8,0 m/s²'], correta: 1,
    resolucao: `Força resultante: 100 − 60 = 40 N. a = 40 ÷ 20 = **2,0 m/s²**.`,
    porQue: ['Dividiu 10 por 20.', 'Correta.', 'Dividiu 60 por 20, usando só o atrito.', 'Ignorou o atrito (100 ÷ 20).', 'Somou as forças (160 ÷ 20).'] }),
  q({ id: 'fi-006', topico: 'fi-dinamica', aula: 'fi-dinamica', habilidade: 'CN-H20', dificuldade: 3,
    enunciado: `Um cavalo puxa uma carroça. Um estudante argumenta: “Pela 3ª lei de Newton, a carroça puxa o cavalo com força igual e oposta; então as forças se anulam e o conjunto nunca poderia sair do lugar”.

O erro do argumento está em`,
    alternativas: ['negar a validade da 3ª lei para animais.', 'somar forças que atuam em corpos diferentes, como se atuassem no mesmo corpo.', 'esquecer que a força do cavalo é maior que a da carroça.', 'ignorar a força peso do cavalo.', 'considerar que existe atrito.'], correta: 1,
    resolucao: `Ação (cavalo puxa carroça) e reação (carroça puxa cavalo) atuam em **corpos diferentes** e não se anulam. O conjunto se move porque o chão empurra o cavalo para a frente (atrito nos cascos) com força maior que o atrito que freia a carroça.`,
    porQue: ['A 3ª lei vale para qualquer interação.', 'Correta.', 'Pela 3ª lei, as forças do par têm mesmo módulo.', 'O peso é vertical e não explica o movimento horizontal.', 'O atrito é justamente o que permite o movimento.'] }),
  q({ id: 'fi-007', topico: 'fi-energia', aula: 'fi-energia', habilidade: 'CN-H20', dificuldade: 2,
    enunciado: `Um carrinho de montanha-russa parte do repouso no ponto mais alto, a 45 m do chão. Despreze atritos e use g = 10 m/s².

A velocidade do carrinho ao passar pelo ponto mais baixo, ao nível do chão, é`,
    alternativas: ['15 m/s', '30 m/s', '45 m/s', '90 m/s', '900 m/s'], correta: 1,
    resolucao: `m·g·h = [[m·v^{2} | 2]] → v² = 2 × 10 × 45 = 900 → **v = 30 m/s**. A massa não interfere.`,
    porQue: ['Dividiu 45 por 3.', 'Correta.', 'Confundiu altura com velocidade.', 'Esqueceu a raiz e dividiu 900 por 10.', 'Esqueceu de extrair a raiz quadrada.'] }),
  q({ id: 'fi-008', topico: 'fi-energia', aula: 'fi-energia', habilidade: 'CN-H23', dificuldade: 2,
    enunciado: `Um motor elétrico recebe 1.200 J de energia por segundo e ergue uma carga entregando 900 J de energia útil por segundo.

O rendimento do motor e a energia dissipada por segundo são, respectivamente,`,
    alternativas: ['75% e 300 J', '25% e 900 J', '133% e 300 J', '75% e 900 J', '90% e 120 J'], correta: 0,
    resolucao: `η = 900 ÷ 1200 = 0,75 = **75%**. Dissipada: 1200 − 900 = **300 J** por segundo (calor, ruído).`,
    porQue: ['Correta.', 'Inverteu útil e dissipada.', 'Rendimento nunca passa de 100%; inverteu a divisão.', 'Confundiu a energia útil com a dissipada.', 'Não corresponde aos dados.'] }),
  q({ id: 'fi-009', topico: 'fi-eletrodinamica', aula: 'fi-eletrodinamica', habilidade: 'CN-H5', dificuldade: 1,
    enunciado: `Um ventilador de 50 W fica ligado 8 horas por dia durante 30 dias. A tarifa é de R$ 0,90 por kWh.

O custo mensal desse uso é`,
    alternativas: ['R$ 1,08', 'R$ 10,80', 'R$ 12,00', 'R$ 108,00', 'R$ 360,00'], correta: 1,
    resolucao: `Energia: 0,05 kW × 8 h × 30 = 12 kWh. Custo: 12 × 0,90 = **R$ 10,80**.`,
    porQue: ['Errou a conversão de W para kW por um fator 10.', 'Correta.', 'É o consumo em kWh, não o custo.', 'Errou a conversão por um fator 10 para mais.', 'Multiplicou 50 × 8 × 0,9 sem converter.'] }),
  q({ id: 'fi-010', topico: 'fi-eletrodinamica', aula: 'fi-eletrodinamica', habilidade: 'CN-H5', dificuldade: 2,
    enunciado: `Um chuveiro elétrico de 220 V tem as posições “morno” (3.300 W) e “quente” (5.500 W). O fabricante recomenda um disjuntor que suporte a corrente máxima do aparelho com folga.

Qual a corrente na posição “quente”?`,
    alternativas: ['15 A', '40 A', '25 A', '43 A', '55 A'], correta: 2,
    resolucao: `i = P ÷ U = 5500 ÷ 220 = **25 A**. (Na posição “morno”: 15 A.) O disjuntor deve suportar mais que 25 A.`,
    porQue: ['É a corrente na posição morno.', 'Somou as potências das duas posições (8.800 W ÷ 220 V).', 'Correta.', 'Usou 127 V, mas o chuveiro é de 220 V.', 'Dividiu 5500 por 100.'] }),
  q({ id: 'fi-011', topico: 'fi-eletrodinamica', aula: 'fi-eletrodinamica', habilidade: 'CN-H6', dificuldade: 2,
    enunciado: `Em uma árvore de Natal antiga, as lâmpadas eram ligadas em série: quando uma queimava, todas apagavam. Nas instalações das casas, isso não acontece com as tomadas.

Isso ocorre porque as tomadas de uma casa são ligadas em`,
    alternativas: ['série, com a mesma corrente em todas.', 'paralelo, cada uma com o mesmo valor de tensão.', 'série, com tensões diferentes em cada tomada.', 'paralelo, com a mesma corrente em todas.', 'um circuito sem fio terra.'], correta: 1,
    resolucao: `Em **paralelo**, cada aparelho tem seu próprio caminho e recebe a mesma tensão da rede; desligar ou queimar um não interrompe os outros.`,
    porQue: ['Em série, a queima de um interromperia todos.', 'Correta.', 'Tomadas não são ligadas em série.', 'Em paralelo a tensão é a mesma; a corrente depende de cada aparelho.', 'O fio terra é segurança, não explica a independência dos aparelhos.'] }),
  q({ id: 'fi-012', topico: 'fi-ondulatoria', aula: 'fi-ondulatoria', habilidade: 'CN-H1', dificuldade: 1,
    enunciado: `Em filmes de ficção, explosões no espaço sideral costumam ser acompanhadas de grandes estrondos.

Do ponto de vista da física, essa cena é incorreta porque o som`,
    alternativas: ['é uma onda eletromagnética e precisa de luz.', 'é uma onda mecânica e precisa de um meio material para se propagar.', 'viaja mais rápido que a luz no vácuo.', 'só se propaga em líquidos.', 'tem frequência muito baixa no espaço.'], correta: 1,
    resolucao: `O som é uma **onda mecânica**: precisa de matéria (ar, água, sólidos) para se propagar. No vácuo, não há som.`,
    porQue: ['O som não é onda eletromagnética.', 'Correta.', 'O som é muito mais lento que a luz.', 'O som também se propaga em gases e sólidos.', 'O problema não é a frequência, é a ausência de meio.'] }),
  q({ id: 'fi-013', topico: 'fi-ondulatoria', aula: 'fi-ondulatoria', habilidade: 'CN-H1', dificuldade: 2,
    enunciado: `Um aparelho de ultrassom médico emite ondas de 2 MHz (2 × 10⁶ Hz). Nos tecidos moles, essas ondas se propagam a cerca de 1.500 m/s.

O comprimento de onda nesses tecidos é de`,
    alternativas: ['0,075 mm', '0,75 mm', '7,5 mm', '3 mm', '1.333 m'], correta: 1,
    resolucao: `λ = v ÷ f = 1500 ÷ (2 × 10⁶) = 7,5 × 10⁻⁴ m = **0,75 mm**.`,
    porQue: ['Errou a potência de 10 por um fator 10.', 'Correta.', 'Errou a potência de 10 por um fator 10 para mais.', 'Multiplicou 1,5 por 2.', 'Dividiu a frequência pela velocidade.'] }),
  q({ id: 'fi-014', topico: 'fi-ondulatoria', aula: 'fi-ondulatoria', habilidade: 'CN-H22', dificuldade: 2,
    enunciado: `Protetores solares são recomendados principalmente contra a radiação ultravioleta, e não contra a luz visível ou o infravermelho.

Isso se justifica porque a radiação ultravioleta`,
    alternativas: ['tem frequência menor e, por isso, aquece mais a pele.', 'tem maior frequência e maior energia por fóton, podendo danificar o DNA das células.', 'é uma onda mecânica que vibra os tecidos.', 'tem comprimento de onda maior que o das ondas de rádio.', 'não é absorvida pela pele.'], correta: 1,
    resolucao: `No espectro, o UV tem frequência maior que a luz visível e o infravermelho; cada fóton carrega **mais energia**, suficiente para provocar lesões no DNA e aumentar o risco de câncer de pele.`,
    porQue: ['O UV tem frequência maior, e aquecer não é o principal dano.', 'Correta.', 'É uma onda eletromagnética.', 'O UV tem comprimento de onda muito menor que o das ondas de rádio.', 'Justamente é absorvido e causa danos.'] })
];
