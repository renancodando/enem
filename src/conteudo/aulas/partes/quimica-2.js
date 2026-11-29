// Química: tópicos restantes da matriz. Linguagem de sala de aula, rigor de livro. RNCWEB
import { aula, escolha, numero, formula, REF } from './fabrica.js';

const refs = [REF.matrizCN, REF.atkins];

export default [
  aula('qu-materia', {
    titulo: 'Matéria, estados físicos e separação de misturas',
    duracaoMin: 35,
    resumoCurto: 'Substância pura × mistura, mudanças de estado, gráficos de aquecimento e os métodos de separação do dia a dia e da indústria.',
    secoes: [
      { titulo: 'Substâncias, misturas e mudanças de estado', texto: `
**Substância pura** tem composição fixa e temperaturas de fusão e ebulição constantes (água destilada ferve a 100 °C ao nível do mar). **Mistura** tem composição variável; no gráfico de aquecimento, ela não apresenta patamar bem definido.

- Mistura **homogênea** (solução): uma fase só — água com sal, ar filtrado, liga metálica.
- Mistura **heterogênea**: mais de uma fase — água e óleo, granito.

Mudanças: fusão (s→l), solidificação (l→s), vaporização (l→g), condensação/liquefação (g→l), sublimação (s→g direto, como o gelo-seco).
` },
      { titulo: 'Como separar', texto: `
| Mistura | Método | Exemplo |
|---|---|---|
| sólido + líquido (heterogênea) | filtração, decantação | coar café, ETA |
| líquidos imiscíveis | funil de decantação | água e óleo |
| sólido dissolvido em líquido | evaporação, destilação simples | salinas, dessalinização |
| líquidos miscíveis | destilação fracionada | petróleo, aguardente |
| gás + sólido | filtração (filtro de ar) | aspirador de pó |
| sólidos com tamanhos diferentes | peneiração | areia de construção |

:::enem
O tratamento de água de abastecimento é sequência de métodos: **coagulação/floculação** (sulfato de alumínio junta as partículas), **decantação**, **filtração**, **desinfecção** (cloro) e **fluoretação**.
:::
` }
    ],
    exercicios: [
      escolha('Para separar os componentes do petróleo usa-se:', ['filtração', 'decantação', 'destilação fracionada', 'peneiração'], 2, 'Líquidos miscíveis com pontos de ebulição diferentes: **destilação fracionada**.'),
      escolha('A passagem direta do estado sólido para o gasoso chama-se:', ['fusão', 'sublimação', 'condensação', 'evaporação'], 1, '**Sublimação**, como no gelo-seco (CO₂ sólido) e na naftalina.')
    ],
    resumo: ['Substância pura: patamares de fusão e ebulição constantes.', 'Homogênea: 1 fase; heterogênea: 2 ou mais.', 'Destilação fracionada separa líquidos miscíveis.', 'ETA: coagulação, decantação, filtração, cloração, fluoretação.'],
    flashcards: [['Método para separar água e óleo', 'Funil de decantação.'], ['O que indica uma substância pura no gráfico de aquecimento?', 'Patamares bem definidos de fusão e ebulição.'], ['Etapa da ETA que usa sulfato de alumínio', 'Coagulação/floculação.']],
    referencias: refs
  }),
  aula('qu-atomo', {
    titulo: 'Modelos atômicos e estrutura do átomo',
    duracaoMin: 35,
    resumoCurto: 'De Dalton a Bohr, partículas do átomo, número atômico e de massa, isótopos e íons.',
    secoes: [
      { titulo: 'A evolução dos modelos', texto: `
| Modelo | Ideia central | Evidência |
|---|---|---|
| Dalton (1808) | esfera maciça e indivisível | leis das proporções |
| Thomson (1897) | massa positiva com elétrons incrustados | raios catódicos (descoberta do elétron) |
| Rutherford (1911) | núcleo pequeno e denso, eletrosfera enorme e vazia | lâmina de ouro: a maioria das partículas α passou direto |
| Bohr (1913) | elétrons em níveis de energia definidos | espectros de linhas, fogos de artifício |

:::conexao
As cores dos fogos de artifício e do teste de chama vêm de elétrons que saltam para níveis mais altos e, ao voltar, emitem luz de energia (cor) característica de cada elemento.
:::
` },
      { titulo: 'Partículas e identidade química', texto: `
- **Número atômico (Z)** = prótons. Define o elemento.
- **Número de massa (A)** = prótons + nêutrons.
- Átomo neutro: elétrons = prótons. **Íons**: cátion perdeu elétrons (+); ânion ganhou (−).

**Isótopos** têm mesmo Z e massa diferente (C-12 e C-14). **Isóbaros** têm mesmo A. **Isótonos** têm o mesmo número de nêutrons.

:::exemplo Contando partículas
O íon ²³Na⁺ (Z = 11) tem quantas partículas?
>> Prótons: 11. Nêutrons: 23 − 11 = 12.
>> Elétrons: 11 − 1 = 10 (cátion perdeu um).
=> 11 p, 12 n e 10 e⁻.
:::
` }
    ],
    exercicios: [
      numero('Quantos nêutrons tem o átomo de ⁵⁶Fe (Z = 26)?', 30, 'n = A − Z = 56 − 26 = **30**.'),
      escolha('O experimento de Rutherford mostrou que:', ['o átomo é maciço', 'o átomo tem núcleo pequeno e denso', 'elétrons têm órbitas elípticas', 'nêutrons têm carga'], 1, 'Quase todas as partículas α atravessaram a lâmina: o átomo é quase vazio, com **núcleo pequeno e denso**.')
    ],
    resumo: ['Dalton → Thomson → Rutherford → Bohr.', 'Z = prótons; A = prótons + nêutrons.', 'Isótopos: mesmo Z, massas diferentes.', 'Cátion perdeu elétrons; ânion ganhou.'],
    flashcards: [['O que define o elemento químico?', 'O número atômico (prótons).'], ['Isótopos', 'Mesmo número atômico, número de massa diferente.'], ['Modelo que explica as cores do teste de chama', 'Bohr (níveis de energia).']],
    referencias: refs
  }),
  aula('qu-tabela-periodica', {
    titulo: 'Tabela periódica: lendo o mapa dos elementos',
    duracaoMin: 35,
    prerequisitos: ['qu-atomo'],
    resumoCurto: 'Grupos e períodos, famílias importantes, metais × ametais e as propriedades periódicas (raio, eletronegatividade, ionização).',
    secoes: [
      { titulo: 'Organização', texto: `
Os elementos estão em ordem crescente de **número atômico**. As linhas são **períodos** (número de camadas eletrônicas); as colunas são **grupos** ou famílias (mesmo número de elétrons na camada de valência, logo comportamento químico parecido).

| Grupo | Nome | Característica |
|---|---|---|
| 1 | metais alcalinos | muito reativos, formam íons +1 |
| 2 | alcalinoterrosos | formam íons +2 |
| 17 | halogênios | muito reativos, formam íons −1 |
| 18 | gases nobres | estáveis, pouco reativos |

Metais (maioria, à esquerda) conduzem bem e tendem a **perder** elétrons; ametais (à direita) tendem a **ganhar**.
` },
      { titulo: 'Propriedades periódicas', texto: `
- **Raio atômico**: aumenta para **baixo** (mais camadas) e para a **esquerda** (menos prótons puxando).
- **Eletronegatividade** (vontade de atrair elétrons numa ligação): aumenta para **cima** e para a **direita**. O flúor é o campeão (gases nobres ficam de fora).
- **Energia de ionização** (custo para arrancar um elétron): mesma tendência da eletronegatividade.

:::dica
Raio vai para um lado (canto inferior esquerdo); eletronegatividade e ionização vão para o outro (canto superior direito).
:::
` }
    ],
    exercicios: [
      escolha('Qual elemento tem maior raio atômico?', ['Li', 'Na', 'K', 'H'], 2, 'Mesmo grupo: o raio cresce para baixo. **K** está mais abaixo.'),
      escolha('Elementos de um mesmo grupo têm em comum:', ['o número de camadas', 'a massa atômica', 'o número de elétrons de valência', 'o número de nêutrons'], 2, 'Mesmo grupo = **mesma configuração de valência**, por isso propriedades semelhantes.')
    ],
    resumo: ['Períodos = camadas; grupos = elétrons de valência.', 'Alcalinos +1; halogênios −1; gases nobres estáveis.', 'Raio cresce para baixo e para a esquerda.', 'Eletronegatividade cresce para cima e para a direita.'],
    flashcards: [['Elemento mais eletronegativo', 'Flúor.'], ['Grupo dos halogênios', '17'], ['Tendência do raio atômico', 'Aumenta para baixo e para a esquerda.'], ['Por que gases nobres são pouco reativos?', 'Camada de valência completa.']],
    referencias: [REF.matrizCN, REF.iupac, REF.atkins]
  }),
  aula('qu-ligacoes', {
    titulo: 'Ligações químicas: iônica, covalente e metálica',
    duracaoMin: 40,
    prerequisitos: ['qu-tabela-periodica'],
    resumoCurto: 'Regra do octeto, como cada ligação se forma e que propriedades ela explica (condutividade, ponto de fusão).',
    secoes: [
      { titulo: 'Por que os átomos se ligam', texto: `
Átomos se ligam para ficar mais estáveis — muitas vezes com 8 elétrons na camada de valência (**regra do octeto**), como os gases nobres.

| Ligação | Entre | Como | Exemplo |
|---|---|---|---|
| Iônica | metal + ametal | transferência de elétrons | NaCl (sal de cozinha) |
| Covalente | ametal + ametal (ou H) | compartilhamento de pares | H₂O, CO₂, CH₄ |
| Metálica | metal + metal | “mar” de elétrons livres | fios de cobre, ligas |
` },
      { titulo: 'O que cada ligação explica', texto: `
- **Compostos iônicos**: sólidos com alto ponto de fusão; conduzem eletricidade **fundidos ou dissolvidos** (íons livres), não no estado sólido.
- **Compostos moleculares** (covalentes): em geral pontos de fusão mais baixos; não conduzem (exceto quando ionizam em água, como ácidos).
- **Metais**: conduzem eletricidade e calor no estado sólido, são maleáveis e dúcteis — os elétrons livres explicam tudo isso.

:::enem
“Por que o soro fisiológico conduz corrente e a água com açúcar não?” Sal dissocia em íons (Na⁺ e Cl⁻); açúcar se dissolve como moléculas inteiras.
:::
` }
    ],
    exercicios: [
      escolha('Qual substância conduz eletricidade quando dissolvida em água?', ['Glicose', 'Etanol', 'Cloreto de sódio', 'Sacarose'], 2, 'O **NaCl** é iônico e libera íons na água.'),
      escolha('A ligação entre os átomos de uma molécula de O₂ é:', ['iônica', 'covalente', 'metálica', 'de hidrogênio'], 1, 'Dois ametais compartilhando elétrons: **covalente** (dupla).')
    ],
    resumo: ['Iônica: metal + ametal, transferência.', 'Covalente: ametais, compartilhamento.', 'Metálica: mar de elétrons livres.', 'Iônicos conduzem fundidos/dissolvidos; metais conduzem sólidos.'],
    flashcards: [['Ligação entre Na e Cl', 'Iônica.'], ['Por que metais conduzem eletricidade?', 'Elétrons livres (deslocalizados).'], ['Regra do octeto', 'Tendência a ficar com 8 elétrons na valência.']],
    referencias: refs
  }),
  aula('qu-interacoes', {
    titulo: 'Polaridade e forças intermoleculares',
    duracaoMin: 35,
    prerequisitos: ['qu-ligacoes'],
    resumoCurto: 'Moléculas polares e apolares, “semelhante dissolve semelhante”, ligações de hidrogênio e pontos de ebulição.',
    secoes: [
      { titulo: 'Polar ou apolar?', texto: `
Uma ligação é **polar** quando os átomos têm eletronegatividades diferentes. A molécula é polar quando esses “puxões” **não se anulam** pela geometria.

- H₂O: angular, polar.
- CO₂: linear, as polaridades se anulam → **apolar**.
- Óleos e gorduras: cadeias longas de C e H → apolares.

:::formula Semelhante dissolve semelhante
Polar dissolve polar; apolar dissolve apolar.
:::

Por isso água não remove gordura sozinha: o **sabão** tem uma ponta polar (que fica na água) e uma cauda apolar (que entra na gordura), formando micelas.
` },
      { titulo: 'Forças entre moléculas', texto: `
Da mais fraca para a mais forte:

1. **Dipolo induzido** (London): entre moléculas apolares.
2. **Dipolo-dipolo**: entre moléculas polares.
3. **Ligação de hidrogênio**: H ligado a F, O ou N, atraído por outro F, O ou N.

Forças mais fortes → **maior ponto de ebulição**. A água ferve a 100 °C, enquanto o H₂S, molécula parecida e mais pesada, ferve abaixo de 0 °C: a diferença são as ligações de hidrogênio.

:::enem
Ligações de hidrogênio explicam a tensão superficial (insetos que andam na água), o gelo menos denso que a água líquida (lagos congelam por cima) e a estrutura dupla do DNA.
:::
` }
    ],
    exercicios: [
      escolha('O sabão remove gordura porque suas moléculas:', ['são totalmente apolares', 'são totalmente polares', 'têm uma parte polar e outra apolar', 'reagem com a gordura formando sal'], 2, 'Parte apolar interage com a gordura e parte polar com a água: **anfifílicas**.'),
      escolha('Entre as substâncias, qual tem maior ponto de ebulição?', ['CH₄', 'H₂O', 'CO₂', 'O₂'], 1, '**H₂O** forma ligações de hidrogênio, as interações mais fortes da lista.')
    ],
    resumo: ['Polaridade depende de eletronegatividade e geometria.', 'Semelhante dissolve semelhante.', 'London < dipolo-dipolo < ligação de hidrogênio.', 'Forças maiores, ponto de ebulição maior.'],
    flashcards: [['Por que CO₂ é apolar?', 'Geometria linear anula as polaridades.'], ['Condição para ligação de hidrogênio', 'H ligado a F, O ou N.'], ['Como o sabão age?', 'Forma micelas: cauda apolar na gordura, cabeça polar na água.']],
    referencias: refs
  }),
  aula('qu-inorganicas', {
    titulo: 'Funções inorgânicas: ácidos, bases, sais e óxidos',
    duracaoMin: 40,
    prerequisitos: ['qu-ligacoes'],
    resumoCurto: 'Como reconhecer cada função, neutralização, indicadores e os óxidos da chuva ácida.',
    secoes: [
      { titulo: 'Ácidos e bases (Arrhenius)', texto: `
- **Ácido**: em água, libera **H⁺** (H₃O⁺). Sabor azedo, reage com metais. Ex.: HCl (suco gástrico), H₂SO₄ (baterias), ácido cítrico (limão).
- **Base**: em água, libera **OH⁻**. Sabor adstringente, sensação escorregadia. Ex.: NaOH (soda cáustica), Mg(OH)₂ (leite de magnésia).

**Neutralização**: ácido + base → sal + água. HCl + NaOH → NaCl + H₂O.

:::conexao
O antiácido (base fraca, como hidróxido de magnésio ou bicarbonato) neutraliza parte do excesso de ácido no estômago.
:::

Indicadores mudam de cor com o pH: fenolftaleína fica rosa em meio básico; o repolho roxo vira um indicador caseiro (vermelho no ácido, verde-amarelado no básico).
` },
      { titulo: 'Sais e óxidos', texto: `
**Sais** são formados por um cátion diferente de H⁺ e um ânion diferente de OH⁻: NaCl, CaCO₃ (calcário), NaHCO₃ (bicarbonato).

**Óxidos** são compostos binários com oxigênio:
- **ácidos**: reagem com água formando ácido — CO₂, SO₂, SO₃, NO₂ (causam a chuva ácida);
- **básicos**: reagem com água formando base — CaO (cal virgem), usada para corrigir solos ácidos.

:::enem
Chuva ácida: SO₂ (queima de carvão e diesel) e NO₂ (motores) reagem na atmosfera formando H₂SO₄ e HNO₃. Corroem monumentos de mármore (CaCO₃), acidificam lagos e solos.
:::
` }
    ],
    exercicios: [
      escolha('A cal virgem (CaO) é usada na agricultura para:', ['acidificar o solo', 'reduzir a acidez do solo', 'adubar com nitrogênio', 'esterilizar sementes'], 1, 'CaO é óxido básico: neutraliza a acidez — **calagem**.'),
      escolha('Qual gás é o principal responsável pela chuva ácida ligada à queima de carvão?', ['O₂', 'N₂', 'SO₂', 'He'], 2, '**SO₂** forma ácido sulfuroso/sulfúrico com a água da atmosfera.')
    ],
    resumo: ['Ácido libera H⁺; base libera OH⁻.', 'Ácido + base → sal + água.', 'Óxidos ácidos (SO₂, NO₂) causam chuva ácida.', 'Óxidos básicos (CaO) corrigem acidez do solo.'],
    flashcards: [['Produtos de uma neutralização', 'Sal e água.'], ['Cor da fenolftaleína em meio básico', 'Rosa.'], ['Gases da chuva ácida', 'SO₂ e NOₓ.'], ['O que é calagem?', 'Aplicação de calcário/cal para reduzir a acidez do solo.']],
    referencias: refs
  }),
  aula('qu-reacoes', {
    titulo: 'Reações químicas: tipos, balanceamento e evidências',
    duracaoMin: 35,
    prerequisitos: ['qu-inorganicas'],
    resumoCurto: 'Como saber que houve reação, balancear pela conservação de massa (Lavoisier) e classificar as reações.',
    secoes: [
      { titulo: 'Evidências e Lavoisier', texto: `
Sinais de reação química: mudança de cor, liberação de gás, formação de precipitado, variação de temperatura, emissão de luz.

**Lei de Lavoisier**: num sistema fechado, a massa dos reagentes é igual à massa dos produtos. “Na natureza nada se cria, nada se perde, tudo se transforma.”

Balancear é garantir o mesmo número de cada átomo dos dois lados:

:::exemplo Combustão do metano
CH₄ + O₂ → CO₂ + H₂O
>> Carbono: 1 = 1. Hidrogênio: 4 à esquerda → 2 H₂O.
>> Oxigênio à direita: 2 + 2 = 4 → 2 O₂.
=> CH₄ + 2 O₂ → CO₂ + 2 H₂O.
:::

:::atencao
Uma vela “perde massa” ao queimar porque os produtos (CO₂ e vapor) escapam para o ar. Em sistema fechado, a massa total se conserva.
:::
` },
      { titulo: 'Tipos de reação', texto: `
| Tipo | Esquema | Exemplo |
|---|---|---|
| Síntese | A + B → AB | 2 H₂ + O₂ → 2 H₂O |
| Decomposição (análise) | AB → A + B | CaCO₃ → CaO + CO₂ |
| Simples troca | A + BC → AC + B | Zn + 2 HCl → ZnCl₂ + H₂ |
| Dupla troca | AB + CD → AD + CB | NaCl + AgNO₃ → AgCl↓ + NaNO₃ |
| Combustão | combustível + O₂ → CO₂ + H₂O | queima do etanol |

Combustão **incompleta** (pouco oxigênio) gera CO, gás tóxico — por isso aquecedores a gás exigem ventilação.
` }
    ],
    exercicios: [
      escolha('Na equação balanceada C₃H₈ + x O₂ → 3 CO₂ + 4 H₂O, x vale:', ['3', '4', '5', '7'], 2, 'Oxigênios à direita: 6 + 4 = 10 → **x = 5**.'),
      escolha('A reação CaCO₃ → CaO + CO₂ é de:', ['síntese', 'decomposição', 'simples troca', 'dupla troca'], 1, 'Um reagente gera dois produtos: **decomposição**.')
    ],
    resumo: ['Evidências: cor, gás, precipitado, calor, luz.', 'Lavoisier: massa se conserva em sistema fechado.', 'Balancear = igualar átomos dos dois lados.', 'Combustão incompleta gera CO.'],
    flashcards: [['Lei de Lavoisier', 'Massa total se conserva em sistema fechado.'], ['Gás tóxico da combustão incompleta', 'Monóxido de carbono (CO).'], ['A + B → AB é reação de…', 'Síntese.']],
    referencias: refs
  }),
  aula('qu-termoquimica', {
    titulo: 'Termoquímica: energia nas reações',
    duracaoMin: 35,
    prerequisitos: ['qu-reacoes'],
    resumoCurto: 'Reações exo e endotérmicas, entalpia, Lei de Hess e poder calorífico dos combustíveis.',
    secoes: [
      { titulo: 'Exo × endo', texto: `
- **Exotérmica**: libera calor; ΔH < 0. Combustões, respiração celular, cal virgem com água.
- **Endotérmica**: absorve calor; ΔH > 0. Fotossíntese, cozinhar alimentos, bolsa de gelo instantâneo.

:::analogia
Pense em ΔH como saldo bancário da reação: negativo significa que a reação “pagou” energia para o ambiente (esquenta); positivo, que “recebeu” (esfria o entorno).
:::

ΔH = H_{produtos} − H_{reagentes}.
` },
      { titulo: 'Lei de Hess e combustíveis', texto: `
**Lei de Hess**: o ΔH de uma reação só depende dos estados inicial e final. Dá para somar equações conhecidas (invertendo o sinal ao inverter a equação; multiplicando o ΔH junto com os coeficientes).

:::exemplo Comparando combustíveis
Etanol libera cerca de 30 kJ por grama na combustão; gasolina, cerca de 47 kJ/g.
=> Para a mesma energia, gasta-se mais massa (e volume) de etanol — por isso o carro roda menos km por litro com etanol.
:::

:::enem
Questões comparam combustíveis por energia liberada **e** por CO₂ emitido. O etanol de cana tem a vantagem de o CO₂ emitido ter sido absorvido antes pela fotossíntese da planta.
:::
` }
    ],
    exercicios: [
      escolha('A fotossíntese é uma reação:', ['exotérmica', 'endotérmica', 'sem troca de energia', 'nuclear'], 1, 'Absorve energia luminosa: **endotérmica** (ΔH > 0).'),
      numero('Se A → B tem ΔH = −80 kJ, qual o ΔH de 2B → 2A?', 160, 'Inverter troca o sinal (+80) e dobrar multiplica: **+160 kJ**.', { unidade: 'kJ' })
    ],
    resumo: ['Exotérmica: ΔH < 0; endotérmica: ΔH > 0.', 'ΔH = H(produtos) − H(reagentes).', 'Hess: inverter troca o sinal; multiplicar multiplica o ΔH.', 'Poder calorífico compara combustíveis.'],
    formulas: [formula('Variação de entalpia', 'ΔH = H_{p} − H_{r}')],
    flashcards: [['Sinal do ΔH numa reação exotérmica', 'Negativo.'], ['Lei de Hess', 'ΔH depende só dos estados inicial e final.'], ['Exemplo de processo endotérmico', 'Fotossíntese, derretimento do gelo.']],
    referencias: refs
  }),
  aula('qu-cinetica', {
    titulo: 'Cinética química: o que acelera uma reação',
    duracaoMin: 30,
    prerequisitos: ['qu-reacoes'],
    resumoCurto: 'Teoria das colisões, energia de ativação e os fatores: temperatura, concentração, superfície de contato e catalisadores.',
    secoes: [
      { titulo: 'Teoria das colisões', texto: `
Para reagir, as partículas precisam **colidir** com orientação adequada e energia mínima — a **energia de ativação**.

Fatores que aumentam a velocidade:

| Fator | Por quê | Exemplo |
|---|---|---|
| Temperatura ↑ | mais colisões e mais energéticas | geladeira conserva alimentos (baixa a temperatura) |
| Concentração ↑ | mais partículas por volume | soprar a brasa (mais O₂) |
| Superfície de contato ↑ | mais área exposta | comprimido efervescente em pó dissolve mais rápido |
| Catalisador | diminui a energia de ativação | enzimas, catalisador do escapamento |
` },
      { titulo: 'Catalisadores e enzimas', texto: `
O catalisador **não é consumido** e **não muda o ΔH**: ele oferece um caminho com energia de ativação menor.

:::enem
Enzimas são catalisadores biológicos e têm temperatura e pH ótimos. Acima de certa temperatura elas desnaturam — a febre muito alta é perigosa por isso. O catalisador automotivo converte CO, hidrocarbonetos e NOₓ em CO₂, H₂O e N₂.
:::
` }
    ],
    exercicios: [
      escolha('Mastigar bem os alimentos acelera a digestão porque aumenta:', ['a temperatura', 'a superfície de contato', 'a energia de ativação', 'o ΔH'], 1, 'Pedaços menores expõem mais área às enzimas: **superfície de contato**.'),
      escolha('Um catalisador:', ['aumenta a energia de ativação', 'é consumido na reação', 'diminui a energia de ativação', 'altera o ΔH'], 2, 'Ele cria um caminho de **menor energia de ativação**, sem ser consumido.')
    ],
    resumo: ['Reação exige colisão eficaz e energia de ativação.', 'Temperatura, concentração e superfície aumentam a velocidade.', 'Catalisador reduz a energia de ativação e não é consumido.', 'Enzimas têm temperatura e pH ótimos.'],
    flashcards: [['Por que a geladeira conserva alimentos?', 'A baixa temperatura desacelera as reações de decomposição.'], ['O catalisador altera o ΔH?', 'Não.'], ['Energia de ativação', 'Energia mínima para a colisão ser eficaz.']],
    referencias: refs
  }),
  aula('qu-coligativas', {
    titulo: 'Propriedades coligativas',
    duracaoMin: 30,
    prerequisitos: ['qu-solucoes'],
    resumoCurto: 'Por que água com sal ferve mais tarde, por que se joga sal no gelo e o que é osmose.',
    secoes: [
      { titulo: 'Depende de quantas partículas', texto: `
Propriedades **coligativas** dependem do **número de partículas** dissolvidas, não do tipo.

- **Ebulioscopia**: o soluto **aumenta** a temperatura de ebulição.
- **Crioscopia**: o soluto **diminui** a temperatura de congelamento (sal nas estradas com neve; aditivo no radiador).
- **Tonoscopia**: o soluto diminui a pressão de vapor.

:::atencao
1 mol de NaCl gera cerca de **2 mol** de partículas (Na⁺ e Cl⁻); 1 mol de açúcar gera 1 mol. Por isso o efeito do sal é maior que o do açúcar na mesma quantidade em mol.
:::
` },
      { titulo: 'Osmose', texto: `
**Osmose** é a passagem de **solvente** através de membrana semipermeável, do meio **menos** concentrado para o **mais** concentrado.

:::enem
- Salgar carne (charque) desidrata microrganismos por osmose — conservação.
- Hemácia em água pura incha e pode romper; em água muito salgada, murcha.
- Soro fisiológico (0,9% de NaCl) é isotônico ao sangue.
- Dessalinização por **osmose reversa** aplica pressão para forçar a água a sair do lado salgado.
:::
` }
    ],
    exercicios: [
      escolha('Jogar sal sobre o gelo nas estradas funciona porque o sal:', ['aumenta o ponto de fusão', 'diminui a temperatura de congelamento da água', 'reage com o gelo liberando calor', 'aumenta a pressão de vapor'], 1, '**Crioscopia**: a solução congela a temperatura mais baixa.'),
      escolha('Uma hemácia colocada em água destilada tende a:', ['murchar', 'inchar e romper', 'não mudar', 'virar cristal'], 1, 'A água entra por osmose (meio interno mais concentrado): **incha e pode romper**.')
    ],
    resumo: ['Coligativas dependem do número de partículas.', 'Soluto eleva a ebulição e baixa o congelamento.', 'Osmose: solvente vai do menos para o mais concentrado.', 'NaCl gera ~2 partículas por fórmula.'],
    flashcards: [['Osmose', 'Passagem de solvente pela membrana, do meio menos para o mais concentrado.'], ['Por que o charque não estraga fácil?', 'O sal desidrata microrganismos por osmose.'], ['O que é osmose reversa?', 'Pressão força o solvente a sair da solução concentrada (dessalinização).']],
    referencias: refs
  }),
  aula('qu-eletroquimica', {
    titulo: 'Eletroquímica: pilhas, baterias e eletrólise',
    duracaoMin: 40,
    nivel: 'intermediário',
    prerequisitos: ['qu-reacoes'],
    resumoCurto: 'Oxidação e redução, como uma pilha gera corrente, corrosão e eletrólise na indústria.',
    secoes: [
      { titulo: 'Oxirredução e pilhas', texto: `
**Oxidação** = perda de elétrons (o número de oxidação aumenta). **Redução** = ganho de elétrons. Uma não acontece sem a outra.

Numa **pilha**, a reação espontânea gera corrente:
- **ânodo** (polo −): ocorre oxidação; o metal se desgasta;
- **cátodo** (polo +): ocorre redução.

:::exemplo Pilha de Daniell
Zn + Cu²⁺ → Zn²⁺ + Cu
>> O zinco perde elétrons (oxida): ânodo.
>> O Cu²⁺ ganha elétrons (reduz) e deposita cobre: cátodo.
=> Os elétrons vão do zinco para o cobre pelo fio.
:::

:::dica
Ânodo e oxidação começam com vogal; cátodo e redução, com consoante.
:::
` },
      { titulo: 'Corrosão, proteção e eletrólise', texto: `
Ferro enferruja por oxidação na presença de água e oxigênio. Formas de proteger: pintura, galvanização (camada de zinco) e **metal de sacrifício** (magnésio ou zinco presos ao casco do navio oxidam no lugar do ferro).

**Eletrólise** é o contrário da pilha: usa corrente para forçar uma reação **não espontânea**. Produz alumínio a partir da bauxita, cloro e soda a partir de salmoura, e faz cromagem e douração.

:::enem
Pilhas e baterias contêm metais pesados (mercúrio, cádmio, chumbo): devem ir para pontos de coleta, não para o lixo comum.
:::
` }
    ],
    exercicios: [
      escolha('Na pilha, o eletrodo que sofre oxidação é o:', ['cátodo, polo positivo', 'ânodo, polo negativo', 'cátodo, polo negativo', 'ânodo, polo positivo'], 1, 'Oxidação ocorre no **ânodo**, que na pilha é o polo negativo.'),
      escolha('Placas de zinco no casco de navios servem para:', ['aumentar a velocidade', 'sofrer oxidação no lugar do ferro', 'conduzir eletricidade para os motores', 'reduzir o peso'], 1, 'O zinco é mais facilmente oxidado: **metal de sacrifício**.')
    ],
    resumo: ['Oxidação: perde elétrons; redução: ganha.', 'Pilha: ânodo (−) oxida; cátodo (+) reduz.', 'Metal de sacrifício protege o ferro.', 'Eletrólise força reação não espontânea.'],
    flashcards: [['Oxidação', 'Perda de elétrons.'], ['Na pilha, os elétrons vão de onde para onde?', 'Do ânodo para o cátodo.'], ['Galvanização', 'Revestimento do ferro com zinco.'], ['Diferença entre pilha e eletrólise', 'Pilha: reação espontânea gera corrente; eletrólise: corrente força reação.']],
    referencias: refs
  }),
  aula('qu-radioatividade', {
    titulo: 'Radioatividade: emissões, meia-vida e energia nuclear',
    duracaoMin: 35,
    prerequisitos: ['qu-atomo'],
    resumoCurto: 'Partículas α, β e radiação γ, meia-vida, datação por carbono-14, fissão e fusão, usos e riscos.',
    secoes: [
      { titulo: 'Emissões e meia-vida', texto: `
| Emissão | O que é | Efeito no núcleo | Poder de penetração |
|---|---|---|---|
| α | 2 prótons + 2 nêutrons | Z − 2, A − 4 | baixo (barrado por papel) |
| β | elétron emitido do núcleo | Z + 1, A igual | médio (alumínio) |
| γ | onda eletromagnética | não muda Z nem A | alto (chumbo, concreto) |

**Meia-vida** é o tempo para metade dos núcleos de uma amostra decair. Após n meias-vidas, resta [[m_{0} | 2^{n}]].

:::exemplo Datação por carbono-14
O C-14 tem meia-vida de ~5.730 anos. Um osso com 1/4 do C-14 original tem idade de…
>> 1/4 = (1/2)² → 2 meias-vidas.
=> cerca de 11.460 anos.
:::
` },
      { titulo: 'Fissão, fusão e usos', texto: `
- **Fissão**: núcleo pesado (urânio-235) se divide, liberando muita energia e nêutrons que causam reação em cadeia. Usinas nucleares (Angra) e bombas atômicas.
- **Fusão**: núcleos leves se unem (hidrogênio → hélio). É o que acontece no Sol.

Usos benéficos: radioterapia e medicina nuclear (iodo-131, tecnécio-99m), esterilização de alimentos e materiais, datação arqueológica.

:::enem
O acidente com césio-137 em Goiânia (1987), um dos mais graves do mundo fora de usinas, aconteceu com um equipamento de radioterapia abandonado. Questões relacionam descarte, blindagem e meia-vida.
:::
` }
    ],
    exercicios: [
      numero('Um isótopo tem meia-vida de 6 h. Que fração (em %) resta após 18 h?', 12.5, '18 ÷ 6 = 3 meias-vidas: (1/2)³ = 1/8 = **12,5%**.', { unidade: '%' }),
      escolha('Qual emissão tem maior poder de penetração?', ['α', 'β', 'γ', 'todas iguais'], 2, '**γ** é radiação eletromagnética de alta energia; exige chumbo ou concreto.')
    ],
    resumo: ['α: Z − 2, A − 4; β: Z + 1; γ: sem mudança de Z e A.', 'Meia-vida: metade decai a cada período.', 'Fissão: núcleo pesado se divide (usinas); fusão: leves se unem (Sol).', 'Usos médicos, esterilização, datação.'],
    formulas: [formula('Decaimento', 'm = [[m_{0} | 2^{n}]]', 'n = número de meias-vidas decorridas.')],
    flashcards: [['Emissão α', 'Núcleo de hélio: Z diminui 2, A diminui 4.'], ['Meia-vida do carbono-14', '≈ 5.730 anos.'], ['Processo de energia do Sol', 'Fusão nuclear.'], ['Acidente radiológico de 1987 no Brasil', 'Césio-137 em Goiânia.']],
    referencias: refs
  }),
  aula('qu-organica-reacoes', {
    titulo: 'Funções orgânicas e reações: do álcool ao plástico',
    duracaoMin: 40,
    nivel: 'intermediário',
    prerequisitos: ['qu-organica-base'],
    resumoCurto: 'Grupos funcionais mais cobrados, isomeria, esterificação, saponificação, polímeros e biocombustíveis.',
    secoes: [
      { titulo: 'Grupos funcionais', texto: `
| Função | Grupo | Exemplo do cotidiano |
|---|---|---|
| Álcool | —OH em carbono saturado | etanol |
| Fenol | —OH no anel aromático | desinfetantes |
| Aldeído | —CHO | formol (metanal) |
| Cetona | C=O entre carbonos | acetona (removedor) |
| Ácido carboxílico | —COOH | ácido acético (vinagre) |
| Éster | —COO— | aromas de frutas, gorduras |
| Amina | —NH₂ | cheiro de peixe |
| Amida | —CONH₂ | ureia, náilon |

**Isômeros** têm a mesma fórmula molecular e estruturas diferentes. Etanol e éter dimetílico são C₂H₆O, mas um é líquido combustível e o outro é gás.
` },
      { titulo: 'Reações que o Enem adora', texto: `
- **Esterificação**: ácido + álcool → éster + água (aromatizantes).
- **Saponificação**: gordura (éster) + base forte → sabão + glicerol.
- **Transesterificação**: óleo vegetal + álcool → **biodiesel** + glicerina.
- **Polimerização**: muitos monômeros formam um polímero. Etileno → polietileno (sacolas); PET (garrafas) é um poliéster.

:::enem
Plásticos comuns demoram séculos para se degradar. Questões cobram reciclagem (código do triângulo), bioplásticos e microplásticos nos oceanos.
:::
` }
    ],
    exercicios: [
      escolha('A reação de gordura com soda cáustica formando sabão chama-se:', ['esterificação', 'saponificação', 'polimerização', 'hidrogenação'], 1, 'Hidrólise básica de éster: **saponificação**.'),
      escolha('O vinagre tem como principal componente um(a):', ['álcool', 'cetona', 'ácido carboxílico', 'éster'], 2, 'Ácido acético (etanoico): **ácido carboxílico**.')
    ],
    resumo: ['Reconheça os grupos: OH, CHO, C=O, COOH, COO, NH₂.', 'Isômeros: mesma fórmula molecular, estruturas diferentes.', 'Ácido + álcool → éster + água.', 'Transesterificação produz biodiesel.'],
    flashcards: [['Grupo funcional do ácido carboxílico', '—COOH'], ['Produtos da saponificação', 'Sabão e glicerol.'], ['Reação que produz biodiesel', 'Transesterificação.'], ['Monômero do polietileno', 'Eteno (etileno).']],
    referencias: refs
  }),
  aula('qu-ambiental', {
    titulo: 'Química ambiental: atmosfera, água e resíduos',
    duracaoMin: 35,
    resumoCurto: 'Efeito estufa × camada de ozônio, chuva ácida, eutrofização, metais pesados e tratamento de resíduos.',
    secoes: [
      { titulo: 'Atmosfera: não confunda os problemas', texto: `
| Problema | Causa principal | Consequência |
|---|---|---|
| Intensificação do efeito estufa | CO₂ (combustíveis fósseis, desmatamento), CH₄ (gado, aterros), N₂O | aquecimento global |
| Destruição da camada de ozônio | CFCs (antigos aerossóis e geladeiras) | mais UV chegando à superfície |
| Chuva ácida | SO₂ e NOₓ | corrosão, acidificação de lagos e solos |
| Smog fotoquímico | NOₓ + hidrocarbonetos + luz | ozônio no nível do solo, problemas respiratórios |

:::atencao
O efeito estufa **natural** é bom: sem ele a Terra seria cerca de 33 °C mais fria. O problema é a sua **intensificação**. E o buraco na camada de ozônio **não** é a causa do aquecimento global.
:::
` },
      { titulo: 'Água e resíduos', texto: `
**Eutrofização**: excesso de nutrientes (esgoto, fertilizantes com N e P) → explosão de algas → elas morrem e bactérias aeróbias consomem o oxigênio → peixes morrem.

**Metais pesados** (mercúrio do garimpo, chumbo, cádmio) se acumulam ao longo da cadeia alimentar (**biomagnificação**): os predadores do topo têm as maiores concentrações.

:::enem
Resíduos sólidos: aterro sanitário (com impermeabilização e tratamento de chorume) é diferente de lixão. Compostagem trata a parte orgânica; reciclagem reduz extração de matéria-prima.
:::
` }
    ],
    exercicios: [
      escolha('A mortandade de peixes após despejo de esgoto num lago é causada principalmente pela:', ['falta de luz', 'redução do oxigênio dissolvido', 'chuva ácida', 'radiação UV'], 1, 'Eutrofização: a decomposição consome o **oxigênio dissolvido**.'),
      escolha('Os CFCs estão associados a:', ['chuva ácida', 'destruição da camada de ozônio', 'eutrofização', 'inversão térmica'], 1, 'CFCs liberam cloro na estratosfera, que destrói o **ozônio**.')
    ],
    resumo: ['Estufa (CO₂, CH₄) ≠ ozônio (CFCs).', 'Chuva ácida: SO₂ e NOₓ.', 'Eutrofização: nutrientes → algas → falta de O₂.', 'Biomagnificação: metais pesados se concentram no topo da cadeia.'],
    flashcards: [['Gás que destrói a camada de ozônio', 'CFC (clorofluorcarbono).'], ['Eutrofização', 'Excesso de nutrientes leva à proliferação de algas e queda do oxigênio.'], ['Biomagnificação', 'Acúmulo crescente de poluentes ao longo da cadeia alimentar.']],
    referencias: refs
  })
];
