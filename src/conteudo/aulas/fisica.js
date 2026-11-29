// Aulas de Física — texto autoral. RNCWEB
import novas from './partes/fisica-2.js';
const base = { area: 'natureza', disciplina: 'fisica', revisao: { status: 'pendente' } };
const matriz = { texto: 'Inep — Matriz de Referência do Enem: Ciências da Natureza e suas Tecnologias', url: 'https://download.inep.gov.br/download/enem/matriz_referencia.pdf' };
const halliday = { texto: 'HALLIDAY, D.; RESNICK, R.; WALKER, J. Fundamentos de Física. Rio de Janeiro: LTC.' };

export default [
  {
    ...base, id: 'fi-cinematica', titulo: 'Movimento: velocidade, aceleração, MU e MUV', tituloCurto: 'Cinemática', topico: 'fi-cinematica', ordem: 2,
    duracaoMin: 50, nivel: 'básico', habilidades: ['CN-H20', 'CN-H17'], prerequisitos: ['mt-funcao-afim'],
    resumoCurto: 'Como descrever movimentos: posição, velocidade média, aceleração, gráficos e o lançamento de objetos.',
    secoes: [
      { titulo: 'Descrever antes de explicar', texto: `
A cinemática descreve **como** algo se move, sem perguntar **por quê** (isso é dinâmica). Três ideias bastam para começar:

- **Posição (s):** onde o corpo está em relação a uma referência.
- **Deslocamento (Δs):** quanto a posição mudou.
- **Intervalo de tempo (Δt):** quanto tempo passou.

:::formula Velocidade média
v_{m} = [[Δs | Δt]]
:::

:::atencao Converter km/h e m/s
Para passar de km/h para m/s, **divida por 3,6**; de m/s para km/h, multiplique. 108 km/h = 30 m/s.
:::

:::analogia
O velocímetro mostra a velocidade **instantânea**. A velocidade **média** é o que o aplicativo de mapas calcula: distância total ÷ tempo total, incluindo paradas no semáforo.
:::
` },
      { titulo: 'MU: velocidade constante', texto: `
No **movimento uniforme (MU)**, a velocidade não muda: o corpo percorre distâncias iguais em tempos iguais.

:::formula
s = s_{0} + v·t
:::

É uma função afim do tempo! O gráfico s × t é uma reta cuja inclinação é a velocidade.

:::exemplo Encontro de dois ônibus
Dois ônibus partem ao mesmo tempo de cidades a 300 km uma da outra, um em direção ao outro, com 70 km/h e 80 km/h. Quando se encontram?
>> Eles se aproximam a 70 + 80 = 150 km/h (velocidade relativa).
>> t = 300 ÷ 150.
=> Encontram-se após 2 h.
:::
` },
      { titulo: 'MUV: quando a velocidade muda', texto: `
**Aceleração** é a taxa de variação da velocidade: a = [[Δv | Δt]] (m/s²). Aceleração de 2 m/s² significa que a velocidade aumenta 2 m/s a cada segundo.

:::formula Movimento uniformemente variado
v = v_{0} + a·t
s = s_{0} + v_{0}·t + [[a·t^{2} | 2]]
v^{2} = v_{0}^{2} + 2·a·Δs (Torricelli)
:::

:::dica Quando usar Torricelli
Se o problema **não fala de tempo**, Torricelli costuma ser o caminho mais curto.
:::

:::exemplo Frenagem
Um carro a 20 m/s freia com desaceleração de 5 m/s² até parar. Qual a distância de frenagem?
>> v = 0, v_{0} = 20, a = −5.
>> 0 = 400 + 2(−5)Δs → 10Δs = 400.
=> Δs = 40 m. Se a velocidade dobrar (40 m/s), a distância **quadruplica** (160 m) — por isso velocidade alta é tão perigosa.
:::
` },
      { titulo: 'Queda livre e lançamentos', texto: `
Perto da superfície, sem resistência do ar, todos os corpos caem com a mesma aceleração **g ≈ 10 m/s²**, independentemente da massa. (Galileu derrubou a ideia antiga de que corpos mais pesados caem mais rápido.)

No **lançamento oblíquo**, o movimento horizontal é uniforme e o vertical é uniformemente variado. Teste no laboratório: para a mesma velocidade, 45° dá o maior alcance, e ângulos complementares (30° e 60°) dão o mesmo alcance.

:::enem
O Enem gosta de gráficos s × t e v × t (a área sob o gráfico v × t é o deslocamento!), distância de frenagem, velocidade média em viagens com trechos diferentes e conversão de unidades.
:::
`, laboratorio: 'lancamento' }
    ],
    exercicios: [
      { pergunta: 'Uma viagem de 240 km levou 3 h. Qual a velocidade média em km/h?', tipo: 'numero', resposta: 80, unidade: 'km/h', dicas: ['vm = Δs / Δt.'], explicacao: '240 ÷ 3 = **80 km/h**.' },
      { pergunta: 'Um ciclista parte do repouso com aceleração de 0,5 m/s². Qual a velocidade após 12 s?', tipo: 'numero', resposta: 6, unidade: 'm/s', dicas: ['v = v₀ + a·t, com v₀ = 0.'], explicacao: 'v = 0,5 × 12 = **6 m/s** (21,6 km/h).' },
      { pergunta: 'Uma pessoa percorre 10 km a 5 km/h e depois mais 10 km a 10 km/h. Qual a velocidade média no percurso todo?', tipo: 'escolha', opcoes: ['7,5 km/h', '6,67 km/h', '8 km/h'], resposta: 1, dicas: ['Calcule o tempo de cada trecho.', 'Tempo total = 2 h + 1 h.'], explicacao: 'Distância total 20 km em 3 h → **≈ 6,67 km/h**. Não é a média das velocidades!' }
    ],
    resumo: ['Velocidade média = deslocamento ÷ tempo; km/h ÷ 3,6 = m/s.', 'MU: s = s₀ + vt (gráfico s × t é reta).', 'MUV: v = v₀ + at e s = s₀ + v₀t + at²/2.', 'Torricelli quando não há tempo: v² = v₀² + 2aΔs.', 'Sem ar, todos os corpos caem com a mesma aceleração g.', 'Área sob v × t = deslocamento.'],
    formulas: [{ nome: 'Velocidade média', expressao: 'v_{m} = [[Δs | Δt]]' }, { nome: 'Função horária do MUV', expressao: 's = s_{0} + v_{0}t + [[at^{2} | 2]]' }, { nome: 'Torricelli', expressao: 'v^{2} = v_{0}^{2} + 2aΔs' }],
    flashcards: [
      { frente: 'Como converter km/h em m/s?', verso: 'Divida por 3,6.' },
      { frente: 'O que é aceleração de 3 m/s²?', verso: 'A velocidade aumenta 3 m/s a cada segundo.' },
      { frente: 'Velocidade dobra: a distância de frenagem…', verso: 'Quadruplica (depende de v²).' },
      { frente: 'O que a área sob o gráfico v × t representa?', verso: 'O deslocamento.' },
      { frente: 'Sem resistência do ar, uma bola de ferro e uma de borracha caem…', verso: 'Com a mesma aceleração (chegam juntas).' }
    ],
    referencias: [matriz, halliday]
  },
  {
    ...base, id: 'fi-dinamica', titulo: 'As leis de Newton no dia a dia', tituloCurto: 'Leis de Newton', topico: 'fi-dinamica', ordem: 3,
    duracaoMin: 50, nivel: 'intermediário', habilidades: ['CN-H20'], prerequisitos: ['fi-cinematica'],
    resumoCurto: 'Inércia, força resultante, ação e reação, peso, normal e atrito — explicando cinto de segurança, foguetes e rampas.',
    secoes: [
      { titulo: '1ª lei: inércia', texto: `
Um corpo tende a manter seu estado: parado continua parado; em movimento retilíneo uniforme continua assim — **a menos que uma força resultante atue**.

:::analogia
No ônibus que freia de repente, você “é jogado para a frente”. Na verdade, ninguém te empurrou: seu corpo só continuou indo para a frente (inércia) enquanto o ônibus parou. O cinto de segurança existe para aplicar em você a força que o freio aplicou no carro.
:::

:::atencao
Movimento **não** exige força. Um disco no gelo continua deslizando quase sem força nenhuma. Força é necessária para **mudar** o movimento.
:::
` },
      { titulo: '2ª lei: F = m · a', texto: `
:::formula
F_{R} = m · a
:::

A força resultante (soma vetorial de todas as forças) é proporcional à aceleração. Mesma força em massa maior → aceleração menor. Unidade: newton (N) = kg·m/s².

### Peso
O peso é a força com que a Terra atrai um corpo: **P = m · g**. Uma pessoa de 60 kg tem peso de 600 N (com g = 10 m/s²). Na Lua, a massa continua 60 kg, mas o peso cai para cerca de 1/6.

### Normal e atrito
- **Normal (N):** força de contato perpendicular à superfície.
- **Atrito (F_{at} = μ·N):** opõe-se ao deslizamento. Sem atrito, ninguém andaria — o pé empurra o chão para trás e o atrito empurra você para a frente.

Explore a decomposição do peso e o atrito no plano inclinado.
`, laboratorio: 'plano-inclinado' },
      { titulo: '3ª lei: ação e reação', texto: `
Se A aplica uma força em B, B aplica em A uma força de **mesmo módulo, mesma direção e sentido oposto**.

:::exemplo Foguete
Como um foguete acelera no espaço, onde não há ar para “empurrar”?
>> O foguete expele gases para trás com grande força (ação).
>> Os gases empurram o foguete para a frente (reação).
=> Não precisa de ar: a interação é entre foguete e gases.
:::

:::atencao O erro mais comum
Ação e reação **não se anulam** porque atuam em corpos **diferentes**. Peso e normal de um livro sobre a mesa **não** são par ação-reação (atuam no mesmo corpo e têm naturezas diferentes).
:::

:::enem
Cinto de segurança e airbag (inércia e tempo de impacto), elevadores (peso aparente), propulsão, atrito em pneus e frenagem ABS. Questões costumam ser conceituais: identifique as forças antes de fazer qualquer conta.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Uma força resultante de 120 N atua num carrinho de 40 kg. Qual a aceleração?', tipo: 'numero', resposta: 3, unidade: 'm/s²', dicas: ['a = F / m.'], explicacao: '120 ÷ 40 = **3 m/s²**.' },
      { pergunta: 'Peso e normal de um livro em repouso sobre a mesa formam um par ação-reação?', tipo: 'escolha', opcoes: ['Sim', 'Não'], resposta: 1, dicas: ['Pares ação-reação atuam em corpos diferentes.'], explicacao: '**Não**: ambas atuam no livro. A reação ao peso do livro é a força que o livro faz na Terra.' }
    ],
    resumo: ['1ª lei: sem força resultante, o estado de movimento não muda (inércia).', '2ª lei: F = m·a.', '3ª lei: ação e reação em corpos diferentes, mesmo módulo, sentidos opostos.', 'Peso: P = m·g; massa não muda de planeta para planeta.', 'Atrito: F = μN, opõe-se ao deslizamento.'],
    formulas: [{ nome: '2ª lei de Newton', expressao: 'F_{R} = m · a' }, { nome: 'Peso', expressao: 'P = m · g' }, { nome: 'Atrito', expressao: 'F_{at} = μ · N' }],
    flashcards: [
      { frente: 'Por que somos “jogados para a frente” numa freada?', verso: 'Inércia: o corpo tende a manter o movimento.' },
      { frente: 'Unidade de força no SI', verso: 'Newton: 1 N = 1 kg·m/s².' },
      { frente: 'Por que ação e reação não se anulam?', verso: 'Atuam em corpos diferentes.' },
      { frente: 'Peso de 50 kg na Terra (g = 10)', verso: '500 N.' }
    ],
    referencias: [matriz, halliday]
  },
  {
    ...base, id: 'fi-energia', titulo: 'Energia, trabalho e potência', tituloCurto: 'Energia', topico: 'fi-energia', ordem: 6,
    duracaoMin: 50, nivel: 'intermediário', habilidades: ['CN-H20', 'CN-H23'], prerequisitos: ['fi-dinamica'],
    resumoCurto: 'Energia cinética e potencial, conservação, rendimento e potência — de montanha-russa a usina hidrelétrica.',
    secoes: [
      { titulo: 'Energia se transforma, não some', texto: `
Energia é a capacidade de realizar transformações. Ela muda de forma (química → térmica → mecânica → elétrica…), mas a quantidade total se **conserva**.

:::formula Formas mecânicas
E_{c} = [[m·v^{2} | 2]] (cinética, do movimento)
E_{p} = m·g·h (potencial gravitacional, da altura)
:::

Sem atrito, a **energia mecânica** (E_{c} + E_{p}) é constante. Veja no pêndulo do laboratório: a energia passa de potencial para cinética e volta.
`, laboratorio: 'pendulo' },
      { titulo: 'Conservação na prática', texto: `
:::exemplo Montanha-russa
Um carrinho parte do repouso a 20 m de altura. Com que velocidade chega ao ponto mais baixo (sem atrito, g = 10 m/s²)?
>> m·g·h = [[m·v^{2} | 2]] → a massa cancela!
>> v^{2} = 2·g·h = 2 × 10 × 20 = 400.
=> v = 20 m/s (72 km/h), independentemente da massa.
:::

:::conexao Hidrelétrica
A água represada tem energia potencial; ao cair, vira cinética; gira turbinas (mecânica) e o gerador a transforma em elétrica. Cada etapa tem perdas: nenhuma transformação real tem rendimento de 100%.
:::
` },
      { titulo: 'Trabalho, potência e rendimento', texto: `
**Trabalho** é energia transferida por uma força ao longo de um deslocamento: τ = F·d·cos θ. **Potência** é a rapidez dessa transferência:

:::formula
P = [[energia | tempo]]   (1 W = 1 J/s)
η = [[energia útil | energia total]]
:::

:::exemplo
Um motor de 2.000 W ergue uma carga e realiza 1.500 J de trabalho útil por segundo. Qual o rendimento?
>> Útil: 1.500 W; total: 2.000 W.
=> η = 0,75 = 75%. Os outros 25% viram calor e ruído.
:::

:::enem
O Enem cobra comparação entre fontes de energia (rendimento, impactos ambientais), conversões de energia em usinas e aparelhos, e cálculo de potência e consumo. Desconfie de alternativas que prometem “energia de graça” ou rendimento acima de 100%.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Qual a energia cinética de uma bola de 0,4 kg a 10 m/s?', tipo: 'numero', resposta: 20, unidade: 'J', dicas: ['Ec = m·v²/2.'], explicacao: '0,4 × 100 ÷ 2 = **20 J**.' },
      { pergunta: 'De que altura um objeto deve cair (sem atrito) para atingir 10 m/s? (g = 10 m/s²)', tipo: 'numero', resposta: 5, unidade: 'm', dicas: ['m·g·h = m·v²/2 → h = v²/(2g).'], explicacao: 'h = 100 ÷ 20 = **5 m**.' }
    ],
    resumo: ['Energia se conserva: só muda de forma.', 'Ec = mv²/2; Ep = mgh.', 'Sem atrito, energia mecânica é constante; a velocidade de queda não depende da massa.', 'Potência = energia ÷ tempo (watt).', 'Rendimento = útil ÷ total, sempre menor que 100%.'],
    formulas: [{ nome: 'Energia cinética', expressao: 'E_{c} = [[m v^{2} | 2]]' }, { nome: 'Energia potencial', expressao: 'E_{p} = m g h' }, { nome: 'Rendimento', expressao: 'η = [[E_{útil} | E_{total}]]' }],
    flashcards: [
      { frente: 'O que significa conservação da energia?', verso: 'A energia total não é criada nem destruída; só muda de forma.' },
      { frente: 'Velocidade dobra: energia cinética…', verso: 'Quadruplica.' },
      { frente: 'Sequência de energias numa hidrelétrica', verso: 'Potencial gravitacional → cinética → mecânica (turbina) → elétrica.' },
      { frente: '1 watt equivale a…', verso: '1 joule por segundo.' }
    ],
    referencias: [matriz, halliday]
  },
  {
    ...base, id: 'fi-eletrodinamica', titulo: 'Eletricidade em casa: corrente, potência e conta de luz', tituloCurto: 'Eletricidade', topico: 'fi-eletrodinamica', ordem: 16,
    duracaoMin: 55, nivel: 'intermediário', habilidades: ['CN-H5', 'CN-H6', 'CN-H21'], prerequisitos: ['fi-energia'],
    resumoCurto: 'Lei de Ohm, potência de aparelhos, consumo em kWh, circuitos série e paralelo e segurança elétrica.',
    secoes: [
      { titulo: 'Tensão, corrente e resistência', texto: `
- **Tensão (U, volts):** a “pressão” que empurra as cargas — 127 V ou 220 V nas tomadas brasileiras.
- **Corrente (i, ampères):** quantidade de carga que passa por segundo.
- **Resistência (R, ohms):** dificuldade que o material oferece à passagem da corrente.

:::analogia Mangueira
Tensão é a pressão da caixa-d’água; corrente é a vazão; resistência é o aperto da mangueira. Mais pressão, mais vazão; mangueira mais fina, menos vazão.
:::

:::formula Lei de Ohm
U = R · i
:::
` },
      { titulo: 'Potência e consumo: lendo a conta de luz', texto: `
:::formula
P = U · i = R · i^{2} = [[U^{2} | R]]
E = P · Δt
:::

A distribuidora cobra a energia em **quilowatt-hora (kWh)**: 1 kWh é a energia de um aparelho de 1.000 W ligado por 1 hora.

:::exemplo Quanto custa o banho?
Chuveiro de 5.500 W, banhos de 15 min por dia, durante 30 dias, tarifa de R$ 0,80/kWh.
>> Tempo: 0,25 h × 30 = 7,5 h.
>> Energia: 5,5 kW × 7,5 h = 41,25 kWh.
=> Custo ≈ 41,25 × 0,80 = R$ 33,00 por mês.
:::

:::dica
Na hora de comparar aparelhos, multiplique potência × tempo de uso. Um aparelho de baixa potência ligado o dia todo (geladeira) pode gastar mais que um de alta potência usado poucos minutos (secador).
:::
` },
      { titulo: 'Série, paralelo e segurança', texto: `
- **Série:** um único caminho; mesma corrente; se um elemento queima, todos apagam; R_{eq} = R₁ + R₂.
- **Paralelo:** caminhos independentes; mesma tensão; as tomadas de casa são em paralelo (cada aparelho recebe 127 V ou 220 V).

Monte e compare no laboratório de circuitos.

:::atencao Disjuntor e benjamim
Cada aparelho em paralelo **soma** corrente no circuito. Muitos aparelhos num benjamim podem ultrapassar a corrente suportada pelos fios e aquecer a instalação. O disjuntor desarma justamente para evitar isso.
:::

:::enem
É um dos assuntos de Física mais frequentes: consumo em kWh, escolha de disjuntor/fio, chuveiro (posição “verão/inverno” muda a resistência), associação de lâmpadas e leitura de manuais (habilidades H5 e H6).
:::
`, laboratorio: 'circuito' }
    ],
    exercicios: [
      { pergunta: 'Uma lâmpada de 220 V tem corrente de 0,5 A. Qual a potência?', tipo: 'numero', resposta: 110, unidade: 'W', dicas: ['P = U · i.'], explicacao: '220 × 0,5 = **110 W**.' },
      { pergunta: 'Uma TV de 100 W fica ligada 5 h por dia durante 30 dias. Quantos kWh consome?', tipo: 'numero', resposta: 15, unidade: 'kWh', dicas: ['Converta para kW: 0,1 kW.', 'Horas totais: 150 h.'], explicacao: '0,1 × 150 = **15 kWh**.' },
      { pergunta: 'No chuveiro elétrico, a posição “inverno” (mais quente) corresponde a uma resistência…', tipo: 'escolha', opcoes: ['maior', 'menor'], resposta: 1, dicas: ['Com U fixa, P = U²/R.'], explicacao: 'Com tensão fixa, potência maior exige resistência **menor** (P = U²/R).' }
    ],
    resumo: ['U = R·i (Lei de Ohm).', 'P = U·i; com tensão fixa, menor resistência → maior potência.', 'Energia = potência × tempo; a conta é em kWh.', 'Casas usam ligação em paralelo; correntes se somam no circuito.', 'Disjuntor protege a fiação contra sobrecorrente.'],
    formulas: [{ nome: 'Lei de Ohm', expressao: 'U = R · i' }, { nome: 'Potência elétrica', expressao: 'P = U · i = [[U^{2} | R]]' }, { nome: 'Energia', expressao: 'E = P · Δt' }],
    flashcards: [
      { frente: 'O que é 1 kWh?', verso: 'Energia de um aparelho de 1.000 W funcionando por 1 hora (3,6 × 10⁶ J).' },
      { frente: 'Por que as tomadas de casa são ligadas em paralelo?', verso: 'Para cada aparelho receber a mesma tensão e funcionar de forma independente.' },
      { frente: 'Chuveiro no modo inverno: resistência maior ou menor?', verso: 'Menor (maior potência com a mesma tensão).' },
      { frente: 'Função do disjuntor', verso: 'Desligar o circuito quando a corrente passa do limite seguro.' }
    ],
    referencias: [matriz, halliday, { texto: 'Aneel — informações sobre tarifas e consumo de energia elétrica', url: 'https://www.gov.br/aneel' }]
  },
  {
    ...base, id: 'fi-ondulatoria', titulo: 'Ondas: som, luz e comunicação', tituloCurto: 'Ondas', topico: 'fi-ondulatoria', ordem: 13,
    duracaoMin: 45, nivel: 'intermediário', habilidades: ['CN-H1', 'CN-H22'], prerequisitos: ['fi-cinematica'],
    resumoCurto: 'O que é uma onda, v = λf, ondas mecânicas e eletromagnéticas, fenômenos ondulatórios e usos na tecnologia.',
    secoes: [
      { titulo: 'Onda transporta energia, não matéria', texto: `
Numa “ola” no estádio, a onda dá a volta, mas cada torcedor continua no seu lugar. Assim são as ondas: transportam **energia** sem transportar matéria.

- **Mecânicas:** precisam de um meio material (som, ondas no mar). Não existem no vácuo.
- **Eletromagnéticas:** não precisam de meio (luz, rádio, micro-ondas, raios X). Viajam no vácuo a cerca de 300.000 km/s.

:::formula
v = λ · f    f = [[1 | T]]
:::

λ (comprimento de onda) é a distância entre duas cristas; f (frequência, em Hz) é o número de oscilações por segundo.
`, laboratorio: 'ondas' },
      { titulo: 'O espectro eletromagnético', texto: `
Em ordem de frequência crescente: **rádio → micro-ondas → infravermelho → luz visível → ultravioleta → raios X → raios gama**. Quanto maior a frequência, maior a energia de cada fóton — por isso UV queima a pele e raios X atravessam tecidos, enquanto ondas de rádio são inofensivas nas doses usuais.

:::conexao
Câncer de pele (Biologia) e radiação ultravioleta; raios X e radioterapia; aquecimento global e radiação infravermelha (Química e Geografia).
:::
` },
      { titulo: 'Fenômenos e aplicações', texto: `
- **Reflexão:** eco, espelhos, ultrassonografia.
- **Refração:** mudança de velocidade ao trocar de meio — o lápis “quebrado” no copo d’água, lentes.
- **Difração:** contornar obstáculos — ouvimos alguém atrás do muro.
- **Interferência:** superposição de ondas — fones com cancelamento de ruído.
- **Ressonância:** um sistema oscila com grande amplitude quando excitado na sua frequência natural — micro-ondas aquecendo moléculas de água.

### Som
- **Altura:** grave × agudo → frequência.
- **Intensidade:** fraco × forte → amplitude (medida em decibéis).
- **Timbre:** forma da onda; diferencia um violão de um piano tocando a mesma nota.

:::enem
Muito cobrado: identificar o fenômeno ondulatório numa situação cotidiana, relacionar frequência e energia no espectro, e usar v = λf em sonar, rádio e ultrassom.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Uma rádio FM opera em 100 MHz (10⁸ Hz). Com v = 3 × 10⁸ m/s, qual o comprimento de onda?', tipo: 'numero', resposta: 3, unidade: 'm', dicas: ['λ = v / f.'], explicacao: '3 × 10⁸ ÷ 10⁸ = **3 m**.' },
      { pergunta: 'Ouvir alguém falando do outro lado de um muro é exemplo de…', tipo: 'escolha', opcoes: ['Refração', 'Difração', 'Polarização', 'Ressonância'], resposta: 1, dicas: ['A onda contorna o obstáculo.'], explicacao: '**Difração**: o som contorna obstáculos de tamanho comparável ao seu comprimento de onda.' }
    ],
    resumo: ['Ondas transportam energia, não matéria.', 'Mecânicas precisam de meio; eletromagnéticas não.', 'v = λf.', 'Mais frequência no espectro = mais energia por fóton.', 'Altura ↔ frequência; intensidade ↔ amplitude; timbre ↔ forma da onda.'],
    formulas: [{ nome: 'Equação fundamental', expressao: 'v = λ · f' }, { nome: 'Período', expressao: 'T = [[1 | f]]' }],
    flashcards: [
      { frente: 'O som se propaga no vácuo?', verso: 'Não: é onda mecânica, precisa de meio.' },
      { frente: 'Característica do som ligada à frequência', verso: 'Altura (grave ou agudo).' },
      { frente: 'Ordem do espectro (menor → maior frequência)', verso: 'Rádio, micro-ondas, infravermelho, visível, UV, raios X, gama.' },
      { frente: 'Lápis “quebrado” no copo d’água', verso: 'Refração da luz.' }
    ],
    referencias: [matriz, halliday]
  },
  ...novas
];
