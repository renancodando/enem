// Física: tópicos restantes da matriz, do básico ao moderno.
import { aula, escolha, numero, formula, REF } from './fabrica.js';

const refs = [REF.matrizCN, REF.halliday];

export default [
  aula('fi-grandezas', {
    titulo: 'Grandezas físicas, unidades do SI e ordens de grandeza',
    duracaoMin: 30,
    resumoCurto: 'Grandezas escalares e vetoriais, unidades do SI, análise dimensional e estimativas rápidas.',
    secoes: [
      { titulo: 'Escalar ou vetorial?', texto: `
Uma grandeza **escalar** fica completa com número e unidade: massa (5 kg), tempo (3 s), temperatura (25 °C), energia (100 J).

Uma grandeza **vetorial** precisa também de **direção e sentido**: velocidade, aceleração, força, deslocamento. “60 km/h” não diz para onde o carro vai; “60 km/h para o norte” diz.

| Grandeza | Unidade no SI |
|---|---|
| comprimento | metro (m) |
| massa | quilograma (kg) |
| tempo | segundo (s) |
| corrente elétrica | ampère (A) |
| temperatura | kelvin (K) |
| força | newton (N) = kg·m/s² |
| energia | joule (J) = N·m |
| potência | watt (W) = J/s |
` },
      { titulo: 'Análise dimensional e estimativa', texto: `
Se uma fórmula está certa, as unidades dos dois lados batem. Isso ajuda a eliminar alternativas sem fazer conta.

:::exemplo Conferindo a fórmula
A energia cinética é [[m v^{2} | 2]]. Unidades: kg × (m/s)² = kg·m²/s² = (kg·m/s²)·m = N·m = J.
=> A fórmula é dimensionalmente coerente.
:::

**Ordem de grandeza** é a potência de 10 mais próxima: a população do Brasil (≈ 2 × 10⁸) tem ordem de grandeza 10⁸.

:::enem
Questões de estimativa (“quantas gotas cabem numa piscina?”) premiam quem raciocina com potências de 10 em vez de buscar precisão.
:::
` }
    ],
    exercicios: [
      escolha('Qual destas grandezas é vetorial?', ['Massa', 'Energia', 'Força', 'Temperatura'], 2, '**Força** tem direção e sentido; as demais ficam definidas só com valor e unidade.'),
      escolha('A unidade J/s corresponde a:', ['newton', 'watt', 'pascal', 'ampère'], 1, 'Energia por tempo é potência: **watt**.')
    ],
    resumo: ['Escalar: valor + unidade; vetorial: também direção e sentido.', 'SI: m, kg, s, A, K…', 'Fórmulas certas têm unidades coerentes.', 'Ordem de grandeza: potência de 10 mais próxima.'],
    flashcards: [['1 N em unidades de base', 'kg·m/s²'], ['1 W', '1 J/s'], ['Velocidade é escalar ou vetorial?', 'Vetorial.'], ['Unidade de temperatura no SI', 'kelvin (K)']],
    referencias: refs
  }),
  aula('fi-quantidade-movimento', {
    titulo: 'Impulso, quantidade de movimento e colisões',
    duracaoMin: 40,
    prerequisitos: ['fi-dinamica'],
    resumoCurto: 'Por que airbags e capacetes salvam vidas, conservação do momento linear e tipos de colisão.',
    secoes: [
      { titulo: 'Impulso e o airbag', texto: `
**Quantidade de movimento**: Q = m · v (vetorial, em kg·m/s). **Impulso**: I = F · Δt. O teorema do impulso diz que I = ΔQ.

:::analogia
Pegar um ovo no ar: se você recua a mão acompanhando o ovo, aumenta o tempo de parada e diminui a força — o ovo não quebra. O airbag faz o mesmo com a cabeça do motorista.
:::

Para a mesma variação de Q, **mais tempo de contato = menos força**. Por isso existem airbags, zonas de deformação nos carros, colchões de salto em altura e o “dobrar os joelhos” ao pular.
` },
      { titulo: 'Conservação e colisões', texto: `
Num sistema isolado (sem forças externas relevantes), a quantidade de movimento total se **conserva**: Q_{antes} = Q_{depois}.

:::exemplo Engate de vagões
Um vagão de 2.000 kg a 3 m/s engata em outro de 1.000 kg parado. Qual a velocidade do conjunto?
>> Q antes = 2.000 × 3 = 6.000 kg·m/s.
>> Depois: (2.000 + 1.000) · v = 6.000.
=> v = 2 m/s.
:::

| Colisão | Energia cinética | Corpos depois |
|---|---|---|
| Elástica | conserva | separam-se |
| Parcialmente elástica | perde parte | separam-se |
| Perfeitamente inelástica | maior perda | seguem juntos |

O momento **sempre** se conserva na colisão; a energia cinética, não necessariamente.
` }
    ],
    exercicios: [
      numero('Uma bola de 0,4 kg a 10 m/s é parada em 0,02 s. Qual a força média (em N)?', 200, 'ΔQ = 0,4 × 10 = 4 kg·m/s. F = 4 ÷ 0,02 = **200 N**.', { unidade: 'N' }),
      numero('Um patinador de 60 kg, parado, empurra outro de 40 kg, que sai a 3 m/s. Com que velocidade (em módulo) o primeiro recua?', 2, '0 = 60v + 40 × 3 → v = −2 m/s: **2 m/s** no sentido oposto.', { unidade: 'm/s' })
    ],
    resumo: ['Q = m·v; I = F·Δt = ΔQ.', 'Mais tempo de impacto → menos força.', 'Sistema isolado: Q total se conserva.', 'Na colisão perfeitamente inelástica os corpos seguem juntos.'],
    formulas: [formula('Quantidade de movimento', 'Q = m · v'), formula('Teorema do impulso', 'F · Δt = ΔQ')],
    flashcards: [['Por que o airbag reduz lesões?', 'Aumenta o tempo de parada, reduzindo a força média.'], ['O que sempre se conserva numa colisão isolada?', 'A quantidade de movimento total.'], ['Colisão em que os corpos seguem grudados', 'Perfeitamente inelástica.']],
    referencias: refs
  }),
  aula('fi-estatica', {
    titulo: 'Estática: equilíbrio, torque e alavancas',
    duracaoMin: 35,
    prerequisitos: ['fi-dinamica'],
    resumoCurto: 'Condições de equilíbrio, momento de uma força e os três tipos de alavanca do corpo e das ferramentas.',
    secoes: [
      { titulo: 'Duas condições de equilíbrio', texto: `
Um corpo está em equilíbrio quando:

1. a **soma das forças** é zero (não acelera);
2. a **soma dos momentos (torques)** é zero (não gira).

O **momento** de uma força é M = F · d, em que d é a distância do ponto de apoio à linha de ação da força. Mesma força, braço maior → mais efeito de giro.

:::analogia
É por isso que a maçaneta fica longe da dobradiça: empurrar perto da dobradiça exige muito mais força para abrir a porta.
:::
` },
      { titulo: 'Alavancas e gangorras', laboratorio: 'plano-inclinado', texto: `
:::exemplo Gangorra
Uma criança de 30 kg senta a 2 m do apoio. Onde deve sentar um adulto de 60 kg para equilibrar?
>> 30 × 2 = 60 × d.
=> d = 1 m do apoio.
:::

| Tipo | O que fica no meio | Exemplos |
|---|---|---|
| Interfixa | o apoio | tesoura, gangorra, alicate |
| Inter-resistente | a resistência | carrinho de mão, quebra-nozes |
| Interpotente | a força aplicada | pinça, vassoura, antebraço |

:::enem
O corpo humano é um sistema de alavancas: o antebraço é interpotente (o bíceps se insere entre o cotovelo e a mão). Por isso o músculo faz força bem maior que o peso que a mão segura.
:::
` }
    ],
    exercicios: [
      numero('Numa chave de roda de 40 cm, aplica-se 50 N na ponta. Qual o torque em N·m?', 20, 'M = 50 × 0,4 = **20 N·m**.', { unidade: 'N·m' }),
      escolha('O carrinho de mão é uma alavanca:', ['interfixa', 'inter-resistente', 'interpotente', 'que não é alavanca'], 1, 'A carga fica entre a roda (apoio) e as mãos (força): **inter-resistente**.')
    ],
    resumo: ['Equilíbrio: ΣF = 0 e ΣM = 0.', 'Momento: M = F · d.', 'Braço maior, menos força necessária.', 'Alavancas: interfixa, inter-resistente, interpotente.'],
    formulas: [formula('Momento (torque)', 'M = F · d')],
    flashcards: [['Condições de equilíbrio de um corpo extenso', 'Soma das forças nula e soma dos momentos nula.'], ['Tesoura é alavanca do tipo…', 'Interfixa.'], ['Por que a maçaneta fica longe da dobradiça?', 'Para aumentar o braço e reduzir a força necessária.']],
    referencias: refs
  }),
  aula('fi-gravitacao', {
    titulo: 'Gravitação: de Kepler aos satélites',
    duracaoMin: 35,
    prerequisitos: ['fi-dinamica'],
    resumoCurto: 'Leis de Kepler, lei da gravitação universal, satélites em órbita e por que astronautas “flutuam”.',
    secoes: [
      { titulo: 'Kepler e Newton', texto: `
**Leis de Kepler**:
1. As órbitas são **elipses**, com o Sol em um dos focos.
2. A reta Sol–planeta varre **áreas iguais em tempos iguais**: o planeta anda mais rápido perto do Sol (periélio).
3. T² é proporcional a R³: planetas mais distantes têm “ano” mais longo.

Newton explicou tudo com uma lei: F = [[G · M · m | d^{2}]]. A força cai com o **quadrado** da distância: dobrar a distância divide a força por 4.
` },
      { titulo: 'Satélites e imponderabilidade', texto: `
Um satélite está em **queda livre contínua**: ele cai em direção à Terra, mas anda tão rápido para o lado que a superfície “foge” por baixo dele. A gravidade é a força centrípeta.

:::atencao
Na Estação Espacial, a cerca de 400 km de altitude, a gravidade ainda é ≈ 90% da da superfície. Os astronautas flutuam porque **caem junto** com a estação, não porque “não há gravidade”.
:::

Satélites **geoestacionários** ficam a ~36.000 km, sobre o Equador, com período de 24 h: parecem parados no céu, por isso servem para TV e meteorologia.

:::enem
Marés, estações do ano e fases da Lua aparecem com frequência. Estações do ano vêm da **inclinação do eixo** da Terra, não da distância ao Sol.
:::
` }
    ],
    exercicios: [
      escolha('Se a distância entre dois corpos triplicar, a força gravitacional fica:', ['3 vezes maior', '3 vezes menor', '9 vezes menor', '9 vezes maior'], 2, 'F ∝ 1/d²: (1/3)² = **1/9**.'),
      escolha('Pela 2ª lei de Kepler, um planeta se move mais rápido:', ['no afélio', 'no periélio', 'sempre igual', 'só no equinócio'], 1, 'Áreas iguais em tempos iguais: perto do Sol (**periélio**) ele precisa andar mais rápido.')
    ],
    resumo: ['Órbitas elípticas; áreas iguais em tempos iguais; T² ∝ R³.', 'F = GMm/d²: inverso do quadrado da distância.', 'Satélite = queda livre contínua.', 'Estações do ano vêm da inclinação do eixo terrestre.'],
    formulas: [formula('Gravitação universal', 'F = [[G M m | d^{2}]]')],
    flashcards: [['Causa das estações do ano', 'Inclinação do eixo de rotação da Terra.'], ['Por que astronautas flutuam na ISS?', 'Estão em queda livre junto com a estação.'], ['Período de um satélite geoestacionário', '24 horas.']],
    referencias: refs
  }),
  aula('fi-hidrostatica', {
    titulo: 'Hidrostática: pressão, Stevin, Pascal e Arquimedes',
    duracaoMin: 40,
    prerequisitos: ['fi-dinamica'],
    resumoCurto: 'Pressão em líquidos, vasos comunicantes, prensa hidráulica e empuxo — por que navios de aço flutuam.',
    secoes: [
      { titulo: 'Pressão e profundidade', texto: `
**Pressão** é força distribuída na área: p = [[F | A]] (em Pa = N/m²). Faca afiada corta porque concentra a força numa área minúscula.

Num líquido, a pressão cresce com a profundidade (**Lei de Stevin**): p = p_{0} + d · g · h. Na água, cada 10 m de profundidade somam cerca de 1 atm.

:::conexao
Caixas-d’água ficam no alto para dar pressão às torneiras; barragens são mais grossas embaixo porque a pressão é maior no fundo.
:::

**Pascal**: um acréscimo de pressão se transmite a todo o líquido. Na prensa hidráulica, [[F_{1} | A_{1}]] = [[F_{2} | A_{2}]]: uma força pequena num pistão estreito ergue um carro num pistão largo.
` },
      { titulo: 'Empuxo', texto: `
Todo corpo imerso recebe uma força para cima igual ao **peso do líquido deslocado** (Arquimedes): E = d_{líq} · V_{sub} · g.

- Se a densidade média do corpo é **menor** que a do líquido, ele flutua.
- Se é **maior**, afunda.

:::exemplo Navio de aço
O aço é ~8 vezes mais denso que a água, mas o casco é oco: a densidade **média** (aço + ar) fica menor que a da água.
=> O navio flutua deslocando um volume de água cujo peso iguala o seu.
:::
` }
    ],
    exercicios: [
      numero('Numa prensa, pistões têm áreas de 10 cm² e 500 cm². Que força no menor ergue 10.000 N no maior?', 200, 'F₁ = 10.000 × 10/500 = **200 N**.', { unidade: 'N' }),
      numero('Qual a pressão da água (sem a atmosfera) a 15 m de profundidade, em kPa? (d = 1.000 kg/m³; g = 10 m/s²)', 150, '1.000 × 10 × 15 = 150.000 Pa = **150 kPa**.', { unidade: 'kPa' })
    ],
    resumo: ['p = F/A.', 'Stevin: p = p₀ + dgh.', 'Pascal: prensa hidráulica multiplica força.', 'Empuxo = peso do líquido deslocado.'],
    formulas: [formula('Lei de Stevin', 'p = p_{0} + d g h'), formula('Prensa hidráulica', '[[F_{1} | A_{1}]] = [[F_{2} | A_{2}]]'), formula('Empuxo', 'E = d_{líq} V_{sub} g')],
    flashcards: [['Por que a faca afiada corta melhor?', 'Concentra a força em área menor: maior pressão.'], ['Princípio de Arquimedes', 'Empuxo = peso do líquido deslocado.'], ['Cada 10 m de água acrescentam aproximadamente…', '1 atm.']],
    referencias: refs
  }),
  aula('fi-hidrodinamica', {
    titulo: 'Hidrodinâmica: vazão, continuidade e Bernoulli',
    duracaoMin: 30,
    prerequisitos: ['fi-hidrostatica'],
    resumoCurto: 'Por que apertar a mangueira faz a água sair mais rápido e como a sustentação de um avião se relaciona com pressão.',
    secoes: [
      { titulo: 'Vazão e continuidade', texto: `
**Vazão** é volume por tempo: Q = [[V | Δt]] = A · v (área da seção × velocidade).

Num cano sem vazamentos, a vazão é a mesma em todos os trechos: A_{1} v_{1} = A_{2} v_{2}. Onde o cano afina, a água acelera.

:::analogia
Apertar a ponta da mangueira reduz a área de saída: a mesma vazão precisa sair mais rápido, e o jato vai mais longe.
:::
` },
      { titulo: 'Bernoulli: mais velocidade, menos pressão', texto: `
Num fluido em movimento, onde a velocidade é maior a pressão é menor (efeito Bernoulli, para escoamentos ideais).

:::enem
Telhados arrancados por ventanias: o vento rápido por cima reduz a pressão externa, e a pressão interna (maior) empurra o telhado para cima. Também explica a cortina do chuveiro que “gruda” na pessoa.
:::

:::atencao
A sustentação de asas envolve Bernoulli **e** a deflexão do ar para baixo (3ª lei de Newton). Explicações que usam só “o ar de cima precisa chegar junto com o de baixo” estão erradas.
:::
` }
    ],
    exercicios: [
      numero('Uma torneira enche um balde de 12 L em 2 min. Qual a vazão em L/s?', 0.1, '12 L ÷ 120 s = **0,1 L/s**.', { unidade: 'L/s', tolerancia: 0.001 }),
      numero('A água passa a 2 m/s num cano de 6 cm² que se estreita para 2 cm². Qual a nova velocidade?', 6, '6 × 2 = 2 × v → **v = 6 m/s**.', { unidade: 'm/s' })
    ],
    resumo: ['Vazão Q = V/Δt = A·v.', 'Continuidade: A₁v₁ = A₂v₂.', 'Bernoulli: velocidade maior, pressão menor.', 'Ventania sobre telhados reduz a pressão externa.'],
    formulas: [formula('Vazão', 'Q = A · v'), formula('Continuidade', 'A_{1} v_{1} = A_{2} v_{2}')],
    flashcards: [['Por que apertar a mangueira aumenta o alcance do jato?', 'Menor área, mesma vazão → maior velocidade.'], ['Efeito Bernoulli', 'Onde o fluido é mais rápido, a pressão é menor.']],
    referencias: refs
  }),
  aula('fi-termologia', {
    titulo: 'Termologia: temperatura, calor e mudanças de estado',
    duracaoMin: 40,
    resumoCurto: 'Escalas termométricas, calor sensível e latente, trocas de calor e as três formas de propagação.',
    secoes: [
      { titulo: 'Temperatura não é calor', texto: `
**Temperatura** mede a agitação média das partículas. **Calor** é energia em trânsito, que flui do mais quente para o mais frio.

| Escalas | Fusão do gelo | Ebulição da água (1 atm) |
|---|---|---|
| Celsius | 0 °C | 100 °C |
| Fahrenheit | 32 °F | 212 °F |
| Kelvin | 273 K | 373 K |

Conversões: [[T_{C} | 5]] = [[T_{F} − 32 | 9]] e T_{K} = T_{C} + 273.

**Calor sensível** muda a temperatura: Q = m · c · Δθ. **Calor latente** muda o estado sem mudar a temperatura: Q = m · L.

:::exemplo Por que a panela de pressão cozinha mais rápido?
=> A pressão maior eleva a temperatura de ebulição da água para cerca de 120 °C.
:::
` },
      { titulo: 'Como o calor se propaga', texto: `
- **Condução**: de partícula em partícula, principalmente em sólidos (cabo de colher esquentando).
- **Convecção**: correntes em fluidos — o ar quente sobe, o frio desce (por isso o ar-condicionado fica no alto e o aquecedor embaixo).
- **Irradiação**: ondas eletromagnéticas, inclusive no vácuo (o calor do Sol chega assim).

:::enem
A garrafa térmica combate as três: vácuo entre paredes (condução e convecção) e superfícies espelhadas (irradiação). Brisas marítimas e inversão térmica são convecção.
:::

:::atencao
Num dia frio, o metal “parece” mais frio que a madeira à mesma temperatura porque conduz calor mais rápido para longe da sua mão.
:::
` }
    ],
    exercicios: [
      numero('Converta 86 °F para Celsius.', 30, '(86 − 32) × 5/9 = **30 °C**.', { unidade: '°C' }),
      numero('Quantas calorias são necessárias para derreter 200 g de gelo a 0 °C? (L = 80 cal/g)', 16000, 'Q = 200 × 80 = **16.000 cal**.', { unidade: 'cal' }),
      escolha('O calor do Sol chega à Terra por:', ['condução', 'convecção', 'irradiação', 'todas as anteriores'], 2, 'No vácuo do espaço só há **irradiação**.')
    ],
    resumo: ['Temperatura ≠ calor.', 'Q = mcΔθ (sensível); Q = mL (latente).', 'Durante a mudança de estado a temperatura fica constante.', 'Condução, convecção e irradiação.'],
    formulas: [formula('Calor sensível', 'Q = m c Δθ'), formula('Calor latente', 'Q = m L'), formula('Conversão Celsius–Fahrenheit', '[[T_{C} | 5]] = [[T_{F} − 32 | 9]]')],
    flashcards: [['Diferença entre calor e temperatura', 'Temperatura mede agitação; calor é energia transferida.'], ['Única forma de propagação no vácuo', 'Irradiação.'], ['0 °C em kelvin', '273 K'], ['Por que a panela de pressão cozinha mais rápido?', 'Eleva a temperatura de ebulição.']],
    referencias: refs
  }),
  aula('fi-termodinamica', {
    titulo: 'Termodinâmica: gases, máquinas térmicas e rendimento',
    duracaoMin: 40,
    nivel: 'intermediário',
    prerequisitos: ['fi-termologia', 'fi-energia'],
    resumoCurto: 'Gases ideais, 1ª e 2ª leis, motores e geladeiras, e por que nenhum motor tem rendimento de 100%.',
    secoes: [
      { titulo: 'Gases e a 1ª lei', laboratorio: 'gases', texto: `
Para um gás ideal: [[p V | T]] = constante (T em kelvin). Aquecer um gás em recipiente fechado aumenta a pressão — por isso não se joga aerossol no fogo.

**1ª lei**: Q = τ + ΔU. O calor recebido vira trabalho (τ) e/ou aumenta a energia interna (ΔU). É a conservação de energia aplicada ao calor.

:::exemplo Bomba de bicicleta
Comprimir o ar rapidamente (sem tempo de trocar calor) aumenta sua energia interna.
=> A bomba esquenta: o trabalho feito sobre o gás virou ΔU.
:::
` },
      { titulo: '2ª lei e máquinas térmicas', texto: `
**2ª lei**: o calor flui espontaneamente do quente para o frio, e nenhuma máquina transforma **todo** o calor em trabalho.

Uma máquina térmica recebe Q_{q} da fonte quente, faz trabalho τ e rejeita Q_{f} para a fonte fria. Rendimento: η = [[τ | Q_{q}]] = 1 − [[Q_{f} | Q_{q}]].

O máximo teórico (Carnot) é η = 1 − [[T_{f} | T_{q}]], com temperaturas em kelvin.

:::enem
Motores a combustão de carros convertem algo como 20–35% da energia do combustível em movimento; o resto sai como calor. Geladeiras são máquinas térmicas ao contrário: gastam trabalho (eletricidade) para tirar calor de dentro.
:::
` }
    ],
    exercicios: [
      numero('Um motor recebe 1.000 J e rejeita 700 J por ciclo. Qual o rendimento em %?', 30, 'τ = 300 J; η = 300/1.000 = **30%**.', { unidade: '%' }),
      numero('Qual o rendimento máximo (em %) de uma máquina entre 527 °C e 127 °C?', 50, 'T_q = 800 K; T_f = 400 K; η = 1 − 400/800 = **50%**.', { unidade: '%' })
    ],
    resumo: ['pV/T constante para gás ideal (T em K).', '1ª lei: Q = τ + ΔU.', '2ª lei: nenhum motor tem 100% de rendimento.', 'Carnot: η = 1 − T_f/T_q.'],
    formulas: [formula('Gás ideal', '[[p_{1} V_{1} | T_{1}]] = [[p_{2} V_{2} | T_{2}]]'), formula('1ª lei', 'Q = τ + ΔU'), formula('Carnot', 'η = 1 − [[T_{f} | T_{q}]]')],
    flashcards: [['Enunciado prático da 2ª lei', 'Nenhuma máquina térmica converte todo o calor em trabalho.'], ['Por que a bomba de bicicleta esquenta?', 'O trabalho de compressão aumenta a energia interna do ar.'], ['Rendimento de Carnot', '1 − T_f/T_q (em kelvin).']],
    referencias: refs
  }),
  aula('fi-acustica', {
    titulo: 'Acústica: o som, a audição e a música',
    duracaoMin: 30,
    prerequisitos: ['fi-ondulatoria'],
    resumoCurto: 'Altura, intensidade e timbre, decibéis, eco, efeito Doppler e ressonância.',
    secoes: [
      { titulo: 'O que diferencia um som de outro', laboratorio: 'ondas', texto: `
Som é uma onda **mecânica** e **longitudinal**: precisa de um meio (não se propaga no vácuo). No ar, viaja a cerca de 340 m/s.

| Qualidade | Depende de | Diferencia |
|---|---|---|
| Altura | frequência | grave (baixa f) × agudo (alta f) |
| Intensidade | amplitude/energia | fraco × forte (“volume”) |
| Timbre | forma da onda (harmônicos) | violão × piano na mesma nota |

O ouvido humano percebe cerca de 20 Hz a 20.000 Hz. Abaixo é infrassom; acima, ultrassom (usado em exames e por morcegos).

:::atencao
No dia a dia, “som alto” é usado para volume. Em Física, **alto = agudo** (frequência alta).
:::
` },
      { titulo: 'Decibéis, eco e Doppler', texto: `
O nível sonoro é medido em **decibéis**, escala logarítmica: +10 dB = intensidade 10 vezes maior. Exposição prolongada acima de ~85 dB pode lesar a audição.

**Eco**: o som reflete e volta. Distância = v · t ÷ 2 (ida e volta). Sonares funcionam assim.

**Efeito Doppler**: fonte se aproximando → som mais agudo; afastando → mais grave (a sirene da ambulância muda de tom ao passar).

**Ressonância**: um corpo vibra com amplitude máxima quando excitado na sua frequência natural — a taça que quebra com a voz de um cantor.
` }
    ],
    exercicios: [
      numero('Um grito volta como eco após 2 s. A que distância está o paredão? (v = 340 m/s)', 340, 'd = 340 × 2 ÷ 2 = **340 m**.', { unidade: 'm' }),
      escolha('Violão e flauta tocando a mesma nota, no mesmo volume, se distinguem pelo:', ['período', 'timbre', 'comprimento de onda', 'decibel'], 1, 'Mesma frequência e intensidade; o que muda é a forma da onda: **timbre**.')
    ],
    resumo: ['Som: onda mecânica longitudinal; não se propaga no vácuo.', 'Altura ↔ frequência; intensidade ↔ amplitude; timbre ↔ forma.', '+10 dB = intensidade ×10.', 'Doppler: aproximação → mais agudo.'],
    flashcards: [['Som agudo tem frequência…', 'Alta.'], ['Faixa audível humana', '≈ 20 Hz a 20 kHz.'], ['O que é efeito Doppler?', 'Mudança da frequência percebida por movimento relativo entre fonte e observador.'], ['+20 dB significa intensidade…', '100 vezes maior.']],
    referencias: refs
  }),
  aula('fi-optica', {
    titulo: 'Óptica: reflexão, refração, lentes e visão',
    duracaoMin: 45,
    resumoCurto: 'Propagação retilínea, espelhos, refração, lentes e correção dos defeitos da visão.',
    secoes: [
      { titulo: 'Reflexão e refração', texto: `
A luz se propaga em linha reta em meios homogêneos — por isso existem sombras e eclipses.

**Reflexão**: o ângulo de incidência é igual ao de reflexão. Espelhos planos formam imagens virtuais, do mesmo tamanho e “invertidas” lateralmente (por isso AMBULÂNCIA vem escrito ao contrário no capô).

**Refração**: ao mudar de meio, a luz muda de velocidade e pode desviar. O índice de refração é n = [[c | v]]. O lápis “quebrado” no copo d’água e a piscina que parece mais rasa são refração.

:::conexao
O arco-íris combina refração e dispersão: cada cor desvia um pouco diferente nas gotas de chuva.
:::
` },
      { titulo: 'Lentes e defeitos da visão', laboratorio: 'lentes', texto: `
Lentes **convergentes** (bordas finas) concentram a luz — lupa, câmera, olho. Lentes **divergentes** (bordas grossas) espalham a luz.

:::formula Equação de Gauss
[[1 | f]] = [[1 | p]] + [[1 | p']]
:::

| Defeito | O que acontece | Correção |
|---|---|---|
| Miopia | imagem antes da retina; vê mal de longe | lente divergente |
| Hipermetropia | imagem depois da retina; vê mal de perto | lente convergente |
| Presbiopia | perda de acomodação com a idade | convergente (leitura) |
| Astigmatismo | córnea irregular | lente cilíndrica |

A **vergência** (em dioptrias, “graus”) é V = 1/f, com f em metros. Óculos de −2 graus têm lente divergente de f = −0,5 m.
` }
    ],
    exercicios: [
      escolha('Uma pessoa míope deve usar lentes:', ['convergentes', 'divergentes', 'cilíndricas apenas', 'planas'], 1, 'Na miopia a imagem se forma antes da retina; a lente **divergente** afasta o foco.'),
      numero('Uma lente convergente tem f = 20 cm. Qual sua vergência, em dioptrias?', 5, 'V = 1/0,2 = **5 di**.', { unidade: 'di' })
    ],
    resumo: ['Propagação retilínea explica sombras e eclipses.', 'Reflexão: ângulos iguais. Refração: mudança de velocidade.', 'Gauss: 1/f = 1/p + 1/p′.', 'Miopia: divergente; hipermetropia: convergente.'],
    formulas: [formula('Índice de refração', 'n = [[c | v]]'), formula('Equação de Gauss', '[[1 | f]] = [[1 | p]] + [[1 | p\']]'), formula('Vergência', 'V = [[1 | f]]')],
    flashcards: [['Lente para corrigir hipermetropia', 'Convergente.'], ['Por que a piscina parece mais rasa?', 'Refração da luz ao passar da água para o ar.'], ['1 dioptria', 'Vergência de uma lente com f = 1 m.'], ['Imagem em espelho plano', 'Virtual, direita, mesmo tamanho, simétrica.']],
    referencias: refs
  }),
  aula('fi-eletrostatica', {
    titulo: 'Eletrostática: cargas, eletrização e campo elétrico',
    duracaoMin: 35,
    resumoCurto: 'Carga elementar, processos de eletrização, Lei de Coulomb, para-raios e gaiola de Faraday.',
    secoes: [
      { titulo: 'Cargas e eletrização', texto: `
Cargas de mesmo sinal se repelem; de sinais opostos se atraem. Um corpo fica eletrizado quando **ganha ou perde elétrons** (prótons não saem do núcleo em processos comuns).

- **Atrito**: dois materiais diferentes trocam elétrons (pente no cabelo).
- **Contato**: um condutor carregado divide carga com outro.
- **Indução**: um corpo carregado separa cargas de outro sem tocá-lo.

:::formula Lei de Coulomb
F = [[k · |Q_{1}| · |Q_{2}| | d^{2}]]
:::

Assim como na gravitação, a força cai com o **quadrado** da distância.
` },
      { titulo: 'Campo, pontas e blindagem', texto: `
Em condutores, a carga se acumula nas **pontas** — por isso o para-raios é pontiagudo: ele oferece um caminho preferencial para a descarga até o chão.

Dentro de um condutor fechado em equilíbrio, o campo elétrico é **nulo**: é a **gaiola de Faraday**. Carros e aviões protegem os ocupantes de raios por isso (e não pelos pneus de borracha).

:::enem
O choque ao sair do carro em dia seco e o “arrepio” perto da TV antiga são eletrização por atrito/indução. Ambientes úmidos descarregam os corpos mais rápido.
:::
` }
    ],
    exercicios: [
      escolha('Um corpo neutro que perde elétrons fica:', ['negativo', 'positivo', 'neutro', 'magnetizado'], 1, 'Perdeu cargas negativas: sobra excesso de prótons → **positivo**.'),
      escolha('Se a distância entre duas cargas cai pela metade, a força elétrica:', ['cai pela metade', 'dobra', 'quadruplica', 'não muda'], 2, 'F ∝ 1/d²: (1/2)² → força **4 vezes maior**.')
    ],
    resumo: ['Eletrizar = ganhar ou perder elétrons.', 'Atrito, contato e indução.', 'Coulomb: F ∝ Q₁Q₂/d².', 'Gaiola de Faraday: campo nulo dentro do condutor.'],
    formulas: [formula('Lei de Coulomb', 'F = [[k |Q_{1}| |Q_{2}| | d^{2}]]')],
    flashcards: [['Por que o carro protege contra raios?', 'Funciona como gaiola de Faraday.'], ['Onde as cargas se acumulam num condutor?', 'Nas pontas.'], ['O que se transfere na eletrização?', 'Elétrons.']],
    referencias: refs
  }),
  aula('fi-eletromagnetismo', {
    titulo: 'Eletromagnetismo: ímãs, indução e geração de energia',
    duracaoMin: 40,
    nivel: 'intermediário',
    prerequisitos: ['fi-eletrodinamica'],
    resumoCurto: 'Campo magnético, Oersted, força magnética, indução de Faraday, geradores e transformadores.',
    secoes: [
      { titulo: 'Corrente gera campo magnético', texto: `
Ímãs têm polos norte e sul que não se separam: cortar um ímã gera dois ímãs menores. A Terra é um grande ímã — a bússola aponta o norte geográfico porque ali está um **polo sul magnético**.

**Oersted** (1820) mostrou que corrente elétrica cria campo magnético. Enrolando o fio em bobina, o campo se concentra: é o **eletroímã** (guindastes de sucata, campainhas, motores).

Um fio com corrente dentro de um campo magnético sofre força — é o princípio do **motor elétrico**: energia elétrica → energia mecânica.
` },
      { titulo: 'Indução: movimento gera corrente', texto: `
**Faraday**: variar o campo magnético através de uma espira **induz** corrente. Sem variação, não há corrente induzida.

- **Gerador** (usinas hidrelétricas, eólicas, dínamo de bicicleta): energia mecânica → elétrica, girando bobinas perto de ímãs.
- **Transformador**: muda a tensão de corrente **alternada**. [[U_{1} | U_{2}]] = [[N_{1} | N_{2}]].

:::enem
Por que a transmissão é feita em alta tensão? Para a mesma potência (P = U·i), tensão alta significa corrente baixa, e a perda por aquecimento nos fios (R·i²) cai muito.
:::

:::atencao
Transformador não funciona com corrente contínua (pilha), porque precisa de campo magnético **variável**.
:::
` }
    ],
    exercicios: [
      numero('Um transformador tem 1.000 espiras no primário e 50 no secundário. Ligado a 220 V, qual a tensão de saída?', 11, '220 × 50/1.000 = **11 V**.', { unidade: 'V' }),
      escolha('Numa usina hidrelétrica, a transformação de energia no gerador é:', ['química → elétrica', 'mecânica → elétrica', 'térmica → química', 'elétrica → mecânica'], 1, 'A turbina gira o gerador: **mecânica → elétrica**, por indução.')
    ],
    resumo: ['Corrente elétrica cria campo magnético (Oersted).', 'Motor: elétrica → mecânica.', 'Indução: campo variável gera corrente (Faraday).', 'Transformador: U₁/U₂ = N₁/N₂, só em corrente alternada.'],
    formulas: [formula('Transformador', '[[U_{1} | U_{2}]] = [[N_{1} | N_{2}]]')],
    flashcards: [['Por que transmitir energia em alta tensão?', 'Reduz a corrente e as perdas por efeito Joule.'], ['Princípio do gerador', 'Indução eletromagnética.'], ['Transformador funciona com pilha?', 'Não: precisa de corrente alternada.']],
    referencias: refs
  }),
  aula('fi-moderna', {
    titulo: 'Física moderna: fótons, efeito fotoelétrico e radiação',
    duracaoMin: 35,
    nivel: 'intermediário',
    prerequisitos: ['fi-ondulatoria'],
    resumoCurto: 'Espectro eletromagnético, energia do fóton, efeito fotoelétrico, painéis solares e noções de relatividade.',
    secoes: [
      { titulo: 'Luz em pacotes', texto: `
O espectro eletromagnético vai de ondas de rádio (baixa frequência) a raios gama (altíssima): rádio, micro-ondas, infravermelho, **visível**, ultravioleta, raios X, gama. Todas viajam a c ≈ 3 × 10⁸ m/s no vácuo.

Planck e Einstein mostraram que a luz troca energia em pacotes, os **fótons**: E = h · f. Quanto maior a frequência, mais energia por fóton — por isso o ultravioleta queima a pele e o infravermelho só aquece.

:::exemplo Efeito fotoelétrico
Luz vermelha intensa não arranca elétrons de certo metal, mas luz ultravioleta fraca arranca.
=> O que importa é a energia de **cada** fóton (frequência), não a quantidade de luz.
:::

Painéis fotovoltaicos e sensores de câmeras usam efeitos desse tipo para transformar luz em sinal elétrico.
` },
      { titulo: 'Relatividade e aplicações', texto: `
A relatividade de Einstein trouxe duas ideias que aparecem no Enem:

- nada com massa atinge a velocidade da luz, e tempo e espaço dependem do referencial (o GPS precisa corrigir os relógios dos satélites);
- massa e energia são equivalentes: E = m c², base da energia nuclear.

:::enem
Radiação **ionizante** (UV de alta energia, raios X, gama) pode danificar DNA; micro-ondas e ondas de celular são **não ionizantes**. Questões costumam cobrar essa diferença.
:::
` }
    ],
    exercicios: [
      escolha('Qual destas radiações tem fótons de maior energia?', ['Infravermelho', 'Luz verde', 'Ultravioleta', 'Micro-ondas'], 2, 'E = h·f: entre as opções, o **ultravioleta** tem a maior frequência.'),
      escolha('No efeito fotoelétrico, a emissão de elétrons depende principalmente:', ['da intensidade da luz', 'da frequência da luz', 'da cor do metal', 'do tempo de exposição'], 1, 'Cada fóton precisa ter energia suficiente: depende da **frequência**.')
    ],
    resumo: ['Espectro: rádio → micro-ondas → IV → visível → UV → X → gama.', 'Fóton: E = h·f.', 'Fotoelétrico depende da frequência, não da intensidade.', 'E = mc²; ionizante × não ionizante.'],
    formulas: [formula('Energia do fóton', 'E = h · f'), formula('Equivalência massa-energia', 'E = m c^{2}')],
    flashcards: [['Energia de um fóton', 'E = h·f'], ['Radiações ionizantes', 'UV de alta energia, raios X e gama.'], ['Quem explicou o efeito fotoelétrico (1905)?', 'Albert Einstein.']],
    referencias: refs
  })
];
// RNCWEB
