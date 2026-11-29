// Biologia: tópicos restantes da matriz. Sempre ligando estrutura a função.
import { aula, escolha, numero, REF } from './fabrica.js';

const refs = [REF.matrizCN, REF.amabis, REF.campbell];

export default [
  aula('bi-bioquimica', {
    titulo: 'Bioquímica: do que os seres vivos são feitos',
    duracaoMin: 40,
    resumoCurto: 'Água, sais minerais, carboidratos, lipídios, proteínas e vitaminas: função de cada um e onde aparecem na alimentação.',
    secoes: [
      { titulo: 'Água e sais minerais', texto: `
A **água** é a substância mais abundante nas células (cerca de 70% da massa humana). Ela é solvente das reações, transporta substâncias e regula a temperatura (alto calor específico — o suor resfria ao evaporar).

| Sal mineral | Função | Carência |
|---|---|---|
| Cálcio | ossos, dentes, contração muscular, coagulação | osteoporose |
| Ferro | hemoglobina (transporte de O₂) | anemia ferropriva |
| Iodo | hormônios da tireoide | bócio |
| Sódio e potássio | impulso nervoso, equilíbrio hídrico | cãibras, arritmias |
` },
      { titulo: 'Moléculas orgânicas', texto: `
| Molécula | Unidade | Função principal | Exemplos |
|---|---|---|---|
| Carboidratos | monossacarídeos (glicose) | energia imediata, estrutura | amido (reserva vegetal), glicogênio (reserva animal), celulose (parede vegetal) |
| Lipídios | ácidos graxos + glicerol | reserva de energia, membranas, hormônios | gorduras, fosfolipídios, colesterol |
| Proteínas | aminoácidos | estrutura, enzimas, anticorpos, transporte | colágeno, hemoglobina, insulina |
| Ácidos nucleicos | nucleotídeos | informação genética | DNA, RNA |

:::atencao
Proteínas **desnaturam** com calor, pH extremo ou sal: perdem a forma e a função. Cozinhar o ovo é desnaturação; a sequência de aminoácidos continua lá.
:::

**Vitaminas** são necessárias em pequenas quantidades: falta de C causa escorbuto; de D, raquitismo; de A, problemas de visão noturna.
` }
    ],
    exercicios: [
      escolha('A reserva energética típica dos animais, armazenada no fígado e nos músculos, é o:', ['amido', 'glicogênio', 'celulose', 'colesterol'], 1, 'Animais armazenam glicose como **glicogênio**; plantas, como amido.'),
      escolha('A carência de iodo na dieta está associada ao:', ['escorbuto', 'raquitismo', 'bócio', 'beribéri'], 2, 'Sem iodo, a tireoide aumenta de tamanho: **bócio**. Por isso o sal de cozinha é iodado no Brasil.')
    ],
    resumo: ['Água: solvente, transporte e regulação térmica.', 'Carboidratos: energia; lipídios: reserva e membranas.', 'Proteínas: estrutura, enzimas, defesa; desnaturam.', 'Vitaminas e sais: pequenas quantidades, funções essenciais.'],
    flashcards: [['Unidade formadora das proteínas', 'Aminoácidos.'], ['Polissacarídeo da parede celular vegetal', 'Celulose.'], ['Carência de vitamina C', 'Escorbuto.'], ['Mineral da hemoglobina', 'Ferro.']],
    referencias: refs
  }),
  aula('bi-metabolismo', {
    titulo: 'Metabolismo energético: respiração, fermentação e fotossíntese',
    duracaoMin: 40,
    prerequisitos: ['bi-citologia', 'bi-bioquimica'],
    resumoCurto: 'Como a célula transforma glicose em ATP, quando fermenta, e como a fotossíntese fecha o ciclo da energia.',
    secoes: [
      { titulo: 'Respiração celular e fermentação', texto: `
**Respiração aeróbia** (citoplasma + mitocôndrias):

C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energia (ATP)

Etapas: glicólise (citoplasma), ciclo de Krebs e cadeia respiratória (mitocôndria). Rende muito ATP por glicose.

**Fermentação** acontece sem oxigênio e rende pouco ATP:
- **alcoólica** (leveduras): glicose → etanol + CO₂. Pão cresce pelo CO₂; cerveja e etanol combustível.
- **lática** (bactérias e músculos em esforço intenso): glicose → ácido lático. Iogurte, coalhada.

:::atencao
A dor muscular tardia após exercício **não** é explicada simplesmente por “acúmulo de ácido lático” — ele é removido em poucas horas. Mas a fermentação lática no músculo em esforço é real.
:::
` },
      { titulo: 'Fotossíntese', texto: `
6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ + 6 O₂ (nos cloroplastos)

- **Fase clara** (tilacoides): a luz quebra a água (**fotólise**), libera O₂ e produz ATP e NADPH.
- **Fase escura** ou ciclo de Calvin (estroma): o CO₂ é fixado em glicose usando esse ATP e NADPH.

:::exemplo De onde vem o oxigênio liberado?
Experimentos com oxigênio marcado mostraram a resposta.
=> O O₂ liberado vem da **água**, não do CO₂.
:::

:::enem
Fatores que limitam a fotossíntese: intensidade luminosa, concentração de CO₂ e temperatura. No **ponto de compensação**, a planta faz tanta fotossíntese quanto respiração (saldo zero de O₂).
:::
` }
    ],
    exercicios: [
      escolha('O fermento biológico faz a massa do pão crescer porque as leveduras liberam:', ['oxigênio', 'gás carbônico', 'ácido lático', 'nitrogênio'], 1, 'Na fermentação alcoólica, as leveduras liberam **CO₂**, que forma as bolhas.'),
      escolha('O oxigênio liberado na fotossíntese vem da:', ['glicose', 'molécula de CO₂', 'molécula de água', 'clorofila'], 2, 'A fotólise da **água** libera o O₂.')
    ],
    resumo: ['Respiração aeróbia: glicose + O₂ → CO₂ + H₂O + ATP, na mitocôndria.', 'Fermentação: sem O₂, pouco ATP; alcoólica ou lática.', 'Fotossíntese: CO₂ + H₂O + luz → glicose + O₂, no cloroplasto.', 'O O₂ da fotossíntese vem da água.'],
    flashcards: [['Organela da respiração celular', 'Mitocôndria.'], ['Produtos da fermentação alcoólica', 'Etanol e CO₂.'], ['Ponto de compensação fótico', 'Fotossíntese = respiração.'], ['Onde ocorre o ciclo de Calvin?', 'No estroma do cloroplasto.']],
    referencias: refs
  }),
  aula('bi-acidos-nucleicos', {
    titulo: 'DNA, RNA e síntese de proteínas',
    duracaoMin: 40,
    prerequisitos: ['bi-bioquimica'],
    resumoCurto: 'Estrutura do DNA, replicação, transcrição, tradução, código genético e mutações.',
    secoes: [
      { titulo: 'O DNA e sua cópia', texto: `
O DNA é uma dupla hélice de nucleotídeos. Bases: **A** pareia com **T**; **C** pareia com **G** (ligações de hidrogênio). No RNA, a timina é trocada por **uracila (U)**.

**Replicação** (antes da divisão celular) é **semiconservativa**: cada nova molécula tem uma fita antiga e uma nova.

:::exemplo Fita complementar
Fita de DNA: A T G C C A
=> Complementar: T A C G G T.
:::
` },
      { titulo: 'Do gene à proteína', texto: `
1. **Transcrição** (núcleo): o DNA serve de molde para um **RNA mensageiro**.
2. **Tradução** (ribossomos): cada **códon** (trinca de bases do RNAm) indica um aminoácido, trazido pelo RNA transportador.

O código genético é **universal** (quase todos os seres usam o mesmo) e **degenerado** (vários códons para o mesmo aminoácido). Há códons de início (AUG) e de parada.

:::enem
Mutação é alteração na sequência de DNA. Uma troca de uma única base no gene da hemoglobina causa a **anemia falciforme**. Vacinas de RNAm entregam um RNA mensageiro para as células produzirem uma proteína do vírus — elas **não** alteram o DNA de quem as recebe.
:::
` }
    ],
    exercicios: [
      escolha('Qual seria o RNAm transcrito do DNA molde 3′ TAC GGA 5′?', ['ATG CCT', 'AUG CCU', 'UAC GGA', 'TUC CCA'], 1, 'Complementar com U no lugar de T: **AUG CCU**.'),
      numero('Uma proteína tem 150 aminoácidos. Quantas bases, no mínimo, tem o trecho de RNAm que a codifica (sem contar o códon de parada)?', 450, 'Cada aminoácido = 1 códon de 3 bases: 150 × 3 = **450**.')
    ],
    resumo: ['DNA: A–T e C–G; RNA tem U no lugar de T.', 'Replicação semiconservativa.', 'Transcrição (núcleo) → tradução (ribossomo).', 'Códon = 3 bases; código universal e degenerado.'],
    flashcards: [['Base exclusiva do RNA', 'Uracila.'], ['Onde ocorre a tradução?', 'Nos ribossomos.'], ['O que é um códon?', 'Trinca de bases do RNAm que codifica um aminoácido.'], ['Replicação semiconservativa', 'Cada DNA novo tem uma fita antiga e uma recém-sintetizada.']],
    referencias: refs
  }),
  aula('bi-divisao', {
    titulo: 'Divisão celular: mitose e meiose',
    duracaoMin: 35,
    prerequisitos: ['bi-acidos-nucleicos'],
    resumoCurto: 'Para que serve cada divisão, número de cromossomos, fases e a relação com câncer e variabilidade genética.',
    secoes: [
      { titulo: 'Mitose: cópias idênticas', texto: `
A **mitose** gera **2 células idênticas** à original, com o mesmo número de cromossomos (2n → 2n). Serve para crescimento, regeneração e reprodução assexuada.

Fases: prófase (cromossomos condensam), metáfase (alinham no meio), anáfase (cromátides se separam), telófase (núcleos se refazem), seguida da citocinese.

:::enem
O **câncer** é divisão mitótica descontrolada, causada por mutações em genes que regulam o ciclo celular. Quimioterápicos atacam células que se dividem rápido — por isso afetam também cabelo e mucosas.
:::
` },
      { titulo: 'Meiose: gametas e variabilidade', texto: `
A **meiose** gera **4 células** com **metade** dos cromossomos (2n → n). Produz gametas (animais) ou esporos (plantas).

Duas fontes de variabilidade:
- **crossing-over** (permutação): troca de pedaços entre cromossomos homólogos;
- **segregação independente**: cada par de homólogos se separa de forma aleatória.

| | Mitose | Meiose |
|---|---|---|
| Células filhas | 2 | 4 |
| Cromossomos | iguais (2n) | metade (n) |
| Genética | idênticas | diferentes |
| Função | crescimento, reparo | gametas |

Humanos: 2n = 46; gametas têm n = 23.
` }
    ],
    exercicios: [
      numero('Uma célula com 2n = 8 sofre meiose. Quantos cromossomos terá cada célula-filha?', 4, 'A meiose reduz à metade: **n = 4**.'),
      escolha('A cicatrização de um corte na pele depende principalmente de:', ['meiose', 'mitose', 'fecundação', 'crossing-over'], 1, 'Reparo de tecidos é feito por **mitose**.')
    ],
    resumo: ['Mitose: 2 células idênticas (2n → 2n).', 'Meiose: 4 células com metade dos cromossomos.', 'Crossing-over e segregação geram variabilidade.', 'Câncer: mitose descontrolada.'],
    flashcards: [['Número de cromossomos de um gameta humano', '23'], ['Fase em que os cromossomos se alinham no centro', 'Metáfase.'], ['Processo de troca de segmentos entre homólogos', 'Crossing-over.']],
    referencias: refs
  }),
  aula('bi-biotecnologia', {
    titulo: 'Biotecnologia: transgênicos, clonagem, células-tronco e CRISPR',
    duracaoMin: 35,
    prerequisitos: ['bi-acidos-nucleicos'],
    resumoCurto: 'DNA recombinante, insulina produzida por bactérias, teste de DNA, terapia gênica e os debates éticos.',
    secoes: [
      { titulo: 'Ferramentas', texto: `
- **DNA recombinante**: enzimas de restrição “cortam” o DNA em pontos específicos e a ligase “cola” o gene em outro organismo. Bactérias passaram a produzir **insulina humana** assim.
- **Transgênico**: organismo que recebeu gene de outra espécie (milho resistente a insetos com gene de bactéria).
- **PCR**: multiplica trechos de DNA milhões de vezes — base de testes de paternidade, perícia criminal e diagnóstico (como o teste para covid-19).
- **CRISPR-Cas9**: edita genes com precisão, como uma “tesoura” guiada por RNA.
` },
      { titulo: 'Clonagem, células-tronco e ética', texto: `
**Clonagem reprodutiva**: o núcleo de uma célula adulta é colocado num óvulo sem núcleo (ovelha Dolly, 1996). O clone é geneticamente igual ao doador do núcleo.

**Células-tronco** podem se diferenciar em vários tipos celulares. As embrionárias são mais versáteis; as adultas e as de pluripotência induzida (iPS) evitam parte do debate ético.

:::enem
Questões pedem prós e contras, com argumentos de ambos os lados: aumento de produtividade e redução de agrotóxicos × riscos ecológicos, dependência de sementes patenteadas e rotulagem. Não marque alternativas que tratam a biotecnologia como solução milagrosa ou como sempre perigosa.
:::
` }
    ],
    exercicios: [
      escolha('A produção de insulina humana por bactérias foi possível graças à:', ['clonagem reprodutiva', 'técnica do DNA recombinante', 'mitose', 'seleção artificial'], 1, 'O gene humano foi inserido no DNA bacteriano: **DNA recombinante**.'),
      escolha('Um clone obtido por transferência nuclear é geneticamente idêntico:', ['à mãe de aluguel', 'à doadora do óvulo', 'ao doador do núcleo', 'aos dois pais'], 2, 'O DNA nuclear vem do **doador do núcleo**.')
    ],
    resumo: ['Enzimas de restrição cortam; ligase cola.', 'Transgênico: recebeu gene de outra espécie.', 'PCR multiplica DNA (testes e perícia).', 'Clone = DNA do doador do núcleo.'],
    flashcards: [['O que faz a PCR?', 'Amplifica (copia) trechos de DNA.'], ['Transgênico', 'Organismo com gene de outra espécie.'], ['Primeiro mamífero clonado de célula adulta', 'Ovelha Dolly (1996).']],
    referencias: refs
  }),
  aula('bi-evolucao', {
    titulo: 'Evolução: seleção natural e origem das espécies',
    duracaoMin: 40,
    prerequisitos: ['bi-genetica'],
    resumoCurto: 'Lamarck × Darwin, teoria sintética, evidências, especiação e resistência a antibióticos.',
    secoes: [
      { titulo: 'Lamarck, Darwin e a teoria sintética', texto: `
**Lamarck** propôs uso e desuso e herança de características adquiridas (a girafa esticaria o pescoço e passaria isso aos filhos) — ideia que não se sustentou.

**Darwin e Wallace**: há **variação** entre indivíduos; nascem mais do que sobrevivem; os mais adaptados ao ambiente deixam **mais descendentes**. Isso é **seleção natural**.

A **teoria sintética** junta Darwin à genética: a variação surge por **mutação** e **recombinação**; a seleção, a deriva genética e a migração mudam as frequências dos alelos.

:::atencao
O ambiente **não cria** a característica; ele **seleciona** variações que já existiam. Bactérias não “aprendem” a resistir ao antibiótico: as resistentes sobrevivem e se multiplicam.
:::
` },
      { titulo: 'Evidências e especiação', texto: `
Evidências: fósseis, órgãos **homólogos** (mesma origem, como braço humano e asa de morcego), órgãos vestigiais, semelhanças embrionárias e comparação de DNA.

Órgãos **análogos** têm a mesma função e origens diferentes (asa de inseto e de ave) — indicam convergência, não parentesco próximo.

**Especiação**: populações isoladas geograficamente acumulam diferenças até não se cruzarem mais (**isolamento reprodutivo**).

:::enem
Uso indiscriminado de antibióticos e de agrotóxicos seleciona organismos resistentes. É por isso que se deve completar o tratamento e não usar antibiótico para virose.
:::
` }
    ],
    exercicios: [
      escolha('O surgimento de bactérias resistentes a um antibiótico é explicado por:', ['as bactérias se adaptarem por vontade', 'seleção de variantes resistentes já existentes', 'herança de caracteres adquiridos', 'o antibiótico criar mutações dirigidas'], 1, 'O antibiótico elimina as sensíveis e **seleciona** as resistentes, que já existiam por mutação.'),
      escolha('Braço humano e nadadeira de baleia são órgãos:', ['análogos', 'homólogos', 'vestigiais', 'sem relação evolutiva'], 1, 'Mesma origem embrionária e estrutura óssea: **homólogos**.')
    ],
    resumo: ['Lamarck: uso e desuso (refutado).', 'Darwin: variação + seleção natural.', 'Teoria sintética: mutação, recombinação, seleção, deriva.', 'Especiação depende de isolamento reprodutivo.'],
    flashcards: [['Órgãos homólogos', 'Mesma origem embrionária, funções podem diferir.'], ['Fontes de variabilidade genética', 'Mutação e recombinação.'], ['O ambiente cria ou seleciona características?', 'Seleciona.']],
    referencias: refs
  }),
  aula('bi-ciclos', {
    titulo: 'Ciclos biogeoquímicos: carbono, nitrogênio e água',
    duracaoMin: 30,
    prerequisitos: ['bi-ecologia'],
    resumoCurto: 'Como os elementos circulam entre seres vivos e ambiente e onde a ação humana desequilibra cada ciclo.',
    secoes: [
      { titulo: 'Carbono e água', texto: `
**Carbono**: a fotossíntese retira CO₂ do ar; respiração, decomposição e queimadas devolvem. Combustíveis fósseis liberam carbono que estava guardado havia milhões de anos — por isso aumentam o CO₂ atmosférico.

**Água**: evaporação, transpiração das plantas (evapotranspiração), condensação, precipitação, infiltração e escoamento. A Floresta Amazônica lança tanto vapor que forma os “**rios voadores**”, que levam chuva ao Centro-Sul.
` },
      { titulo: 'Nitrogênio', texto: `
O N₂ é 78% do ar, mas quase nenhum ser vivo o aproveita diretamente. Etapas:

1. **Fixação**: bactérias (como as de nódulos de raízes de leguminosas — feijão, soja) transformam N₂ em amônia. Raios também fixam um pouco.
2. **Nitrificação**: bactérias transformam amônia em nitrito e nitrato, absorvidos pelas plantas.
3. **Desnitrificação**: outras bactérias devolvem N₂ ao ar.

:::enem
**Adubação verde** e **rotação de culturas** com leguminosas enriquecem o solo em nitrogênio e reduzem a necessidade de fertilizantes industriais — tema recorrente de sustentabilidade.
:::
` }
    ],
    exercicios: [
      escolha('Plantar feijão entre safras de milho melhora o solo porque o feijão:', ['libera oxigênio pelas raízes', 'associa-se a bactérias fixadoras de nitrogênio', 'retira o excesso de nitrato', 'aumenta o pH sempre'], 1, 'Leguminosas abrigam **bactérias fixadoras de N₂** em nódulos nas raízes.'),
      escolha('Qual processo devolve carbono à atmosfera?', ['Fotossíntese', 'Respiração', 'Fixação de nitrogênio', 'Condensação'], 1, 'A **respiração** (e combustão, decomposição) libera CO₂.')
    ],
    resumo: ['Carbono: fotossíntese retira; respiração e combustão devolvem.', 'Água: evapotranspiração e rios voadores.', 'Nitrogênio: fixação, nitrificação, desnitrificação.', 'Leguminosas enriquecem o solo em N.'],
    flashcards: [['O que fazem as bactérias fixadoras?', 'Transformam N₂ em amônia.'], ['Rios voadores', 'Fluxos de vapor da Amazônia que levam chuva ao Centro-Sul.'], ['Desnitrificação', 'Devolve N₂ à atmosfera.']],
    referencias: refs
  }),
  aula('bi-biomas', {
    titulo: 'Biomas brasileiros e conservação',
    duracaoMin: 35,
    resumoCurto: 'Amazônia, Cerrado, Caatinga, Mata Atlântica, Pampa e Pantanal: clima, vegetação, ameaças e unidades de conservação.',
    secoes: [
      { titulo: 'Os seis biomas', texto: `
| Bioma | Características | Principais ameaças |
|---|---|---|
| Amazônia | floresta densa, chuvas abundantes, maior biodiversidade | desmatamento, garimpo, queimadas |
| Cerrado | savana, árvores de troncos tortos e casca grossa, raízes profundas; “berço das águas” | expansão agropecuária |
| Caatinga | semiárido, plantas caducifólias e suculentas; exclusiva do Brasil | desertificação, lenha |
| Mata Atlântica | floresta úmida costeira, muito endemismo | ocupação urbana; resta pequena fração da área original |
| Pampa | campos no RS | pecuária e monoculturas |
| Pantanal | maior planície alagável do mundo, ciclo de cheias | queimadas, assoreamento |

:::conexao
As adaptações do Cerrado (casca grossa, raízes profundas) estão ligadas ao fogo natural e à seca; as da Caatinga (folhas que caem, espinhos, caules que armazenam água) à escassez hídrica.
:::
` },
      { titulo: 'Conservação', texto: `
O **SNUC** (Sistema Nacional de Unidades de Conservação) divide as áreas em **proteção integral** (parques nacionais, reservas biológicas: uso indireto) e **uso sustentável** (reservas extrativistas, APAs: uso com manejo).

Fragmentação de habitat isola populações e reduz a variabilidade genética; **corredores ecológicos** reconectam fragmentos.

:::enem
Questões sobre biomas costumam pedir a relação entre adaptação da vegetação e clima, ou entre uma atividade econômica e o impacto num bioma específico.
:::
` }
    ],
    exercicios: [
      escolha('O bioma exclusivamente brasileiro, de clima semiárido, é:', ['Cerrado', 'Pampa', 'Caatinga', 'Pantanal'], 2, 'A **Caatinga** só existe no Brasil.'),
      escolha('Corredores ecológicos servem principalmente para:', ['facilitar o turismo', 'reconectar fragmentos de habitat', 'aumentar a área agrícola', 'evitar chuvas'], 1, 'Permitem fluxo de animais e genes entre **fragmentos isolados**.')
    ],
    resumo: ['Amazônia: maior biodiversidade; Cerrado: berço das águas.', 'Caatinga: semiárido, exclusiva do Brasil.', 'Mata Atlântica: a mais devastada.', 'SNUC: proteção integral × uso sustentável.'],
    flashcards: [['Bioma chamado “berço das águas”', 'Cerrado.'], ['Maior planície alagável do mundo', 'Pantanal.'], ['Adaptações da vegetação do Cerrado', 'Casca grossa, troncos tortuosos, raízes profundas.']],
    referencias: refs
  }),
  aula('bi-botanica', {
    titulo: 'Botânica: grupos vegetais e fisiologia das plantas',
    duracaoMin: 40,
    resumoCurto: 'Briófitas, pteridófitas, gimnospermas e angiospermas; transporte de seiva, hormônios vegetais e polinização.',
    secoes: [
      { titulo: 'Os quatro grupos', texto: `
| Grupo | Vasos condutores | Sementes | Flores e frutos | Exemplo |
|---|---|---|---|---|
| Briófitas | não | não | não | musgos |
| Pteridófitas | sim | não | não | samambaias |
| Gimnospermas | sim | sim (nuas) | não (estróbilos) | pinheiro, araucária |
| Angiospermas | sim | sim | sim | feijão, laranjeira, gramíneas |

Briófitas são pequenas e vivem em lugares úmidos porque não têm vasos e dependem da água para a fecundação.
` },
      { titulo: 'Como a planta funciona', texto: `
- **Xilema**: leva água e sais (seiva bruta) da raiz às folhas, puxada principalmente pela **transpiração**.
- **Floema**: leva açúcares (seiva elaborada) das folhas para o resto da planta. O anel de Malpighi (retirar um anel de casca) mata a planta porque interrompe o floema.
- **Estômatos**: poros das folhas que controlam trocas gasosas e perda de água.

Hormônios: **auxina** (crescimento, fototropismo), **giberelina** (alongamento, frutos sem semente), **etileno** (amadurecimento — por isso frutas maduras aceleram o amadurecimento das vizinhas), **citocinina** (divisão celular), **ácido abscísico** (fechamento dos estômatos na seca).

:::enem
Polinização por abelhas, aves e morcegos é serviço ecossistêmico essencial para a produção de alimentos. O declínio de polinizadores aparece em questões de impacto ambiental.
:::
` }
    ],
    exercicios: [
      escolha('Embrulhar bananas verdes com uma madura acelera o amadurecimento por causa do:', ['oxigênio', 'etileno', 'gás carbônico', 'ácido abscísico'], 1, 'A fruta madura libera **etileno**, hormônio do amadurecimento.'),
      escolha('O primeiro grupo vegetal a apresentar sementes foi o das:', ['briófitas', 'pteridófitas', 'gimnospermas', 'angiospermas'], 2, '**Gimnospermas** têm sementes, mas sem fruto.')
    ],
    resumo: ['Briófitas: sem vasos; pteridófitas: vasos sem sementes.', 'Gimnospermas: sementes nuas; angiospermas: flores e frutos.', 'Xilema: seiva bruta; floema: seiva elaborada.', 'Etileno amadurece frutos; auxina orienta crescimento.'],
    flashcards: [['Função do xilema', 'Transportar água e sais minerais (seiva bruta).'], ['Hormônio do amadurecimento', 'Etileno.'], ['Grupo vegetal com flores e frutos', 'Angiospermas.'], ['O que o anel de Malpighi interrompe?', 'O floema.']],
    referencias: refs
  }),
  aula('bi-zoologia', {
    titulo: 'Zoologia: grupos animais e adaptações',
    duracaoMin: 40,
    resumoCurto: 'Dos poríferos aos mamíferos: características-chave, respiração, excreção e adaptações aos ambientes.',
    secoes: [
      { titulo: 'Invertebrados', texto: `
| Filo | Características | Exemplos |
|---|---|---|
| Poríferos | sem tecidos verdadeiros, filtradores | esponjas |
| Cnidários | células urticantes | águas-vivas, corais |
| Platelmintos | corpo achatado | planária, tênia, esquistossomo |
| Nematelmintos | corpo cilíndrico | lombriga, ancilóstomo |
| Anelídeos | corpo segmentado | minhoca, sanguessuga |
| Moluscos | corpo mole, muitos com concha | caramujo, polvo |
| Artrópodes | exoesqueleto e patas articuladas | insetos, aranhas, crustáceos |
| Equinodermos | exclusivamente marinhos | estrela-do-mar, ouriço |

Os **artrópodes** são o maior filo; insetos têm 3 pares de patas, aracnídeos têm 4. A minhoca areja e fertiliza o solo.
` },
      { titulo: 'Vertebrados', texto: `
| Classe | Respiração | Temperatura | Destaques |
|---|---|---|---|
| Peixes | brânquias | variável (ectotérmicos) | escamas, linha lateral |
| Anfíbios | brânquias (larva), pulmões e pele (adulto) | ectotérmicos | dependem de água para reproduzir |
| Répteis | pulmões | ectotérmicos | ovo com casca, pele seca |
| Aves | pulmões com sacos aéreos | endotérmicas | penas, ossos pneumáticos |
| Mamíferos | pulmões | endotérmicos | pelos, glândulas mamárias |

:::enem
O **ovo amniótico** (répteis, aves e mamíferos ovíparos) permitiu a conquista do ambiente terrestre. Anfíbios, com pele fina e permeável, são **bioindicadores**: somem primeiro quando a água é poluída.
:::
` }
    ],
    exercicios: [
      escolha('A aquisição que permitiu aos répteis reproduzir longe da água foi:', ['a pele com muco', 'o ovo amniótico com casca', 'as brânquias', 'a endotermia'], 1, 'O **ovo amniótico** protege o embrião da desidratação.'),
      escolha('Animais com exoesqueleto de quitina e patas articuladas pertencem ao filo:', ['anelídeos', 'moluscos', 'artrópodes', 'equinodermos'], 2, 'Definição de **artrópodes**.')
    ],
    resumo: ['Artrópodes: maior filo, exoesqueleto.', 'Anfíbios dependem da água e são bioindicadores.', 'Ovo amniótico: conquista do meio terrestre.', 'Aves e mamíferos são endotérmicos.'],
    flashcards: [['Quantos pares de patas tem um inseto?', 'Três.'], ['Por que anfíbios são bioindicadores?', 'Pele permeável e ciclo de vida aquático-terrestre os tornam sensíveis à poluição.'], ['Classe com sacos aéreos e ossos pneumáticos', 'Aves.']],
    referencias: refs
  }),
  aula('bi-microbiologia', {
    titulo: 'Microbiologia: vírus, bactérias, protozoários e fungos',
    duracaoMin: 40,
    resumoCurto: 'Estrutura de cada grupo, doenças que causam, papel ecológico e por que antibiótico não trata virose.',
    secoes: [
      { titulo: 'Vírus e bactérias', texto: `
**Vírus** não têm célula: são material genético (DNA ou RNA) envolto em proteína. Só se reproduzem **dentro** de células (parasitas intracelulares obrigatórios). Ex.: gripe, covid-19, dengue, HIV, sarampo.

**Bactérias** são procariontes (sem núcleo organizado). Algumas causam doenças (tuberculose, cólera, leptospirose, tétano); muitas são essenciais: decompositoras, fixadoras de nitrogênio, flora intestinal, produção de iogurte.

:::atencao
**Antibióticos agem em estruturas bacterianas** (parede, ribossomos) e não têm efeito sobre vírus. Usá-los numa gripe não ajuda e favorece bactérias resistentes.
:::
` },
      { titulo: 'Protozoários e fungos', texto: `
**Protozoários**: eucariontes unicelulares heterótrofos. Causam malária (*Plasmodium*, transmitido pelo mosquito *Anopheles*), doença de Chagas (*Trypanosoma cruzi*, barbeiro), leishmaniose, amebíase e giardíase.

**Fungos**: eucariontes heterótrofos que absorvem alimento; parede celular de **quitina**. São decompositores fundamentais, fazem pão e queijos, produzem antibióticos (penicilina, do *Penicillium*) e causam micoses.

:::enem
Saneamento básico (água tratada, esgoto coletado) previne cólera, hepatite A, amebíase, giardíase e verminoses — a relação entre infraestrutura e saúde é cobrada com frequência.
:::
` }
    ],
    exercicios: [
      escolha('Antibióticos não curam gripe porque:', ['a gripe é causada por fungo', 'vírus não possuem as estruturas que o antibiótico ataca', 'o vírus é resistente a todos os remédios', 'antibióticos só agem em adultos'], 1, 'Antibióticos atuam em estruturas **bacterianas**, ausentes nos vírus.'),
      escolha('A doença de Chagas é causada por:', ['vírus', 'bactéria', 'protozoário', 'fungo'], 2, '*Trypanosoma cruzi* é um **protozoário**, transmitido pelo barbeiro.')
    ],
    resumo: ['Vírus: acelulares, parasitas intracelulares obrigatórios.', 'Bactérias: procariontes; muitas são benéficas.', 'Protozoários: malária, Chagas, amebíase.', 'Fungos: decompositores, parede de quitina, penicilina.'],
    flashcards: [['Por que vírus são parasitas intracelulares obrigatórios?', 'Só se reproduzem usando a maquinaria de uma célula.'], ['Agente da malária', 'Protozoário Plasmodium (vetor: mosquito Anopheles).'], ['Polissacarídeo da parede dos fungos', 'Quitina.'], ['Fungo que deu origem à penicilina', 'Penicillium.']],
    referencias: refs
  }),
  aula('bi-parasitologia', {
    titulo: 'Parasitoses e saúde pública',
    duracaoMin: 35,
    prerequisitos: ['bi-microbiologia'],
    resumoCurto: 'Verminoses, arboviroses e doenças negligenciadas: ciclo, transmissão e, principalmente, prevenção.',
    secoes: [
      { titulo: 'As doenças que mais caem', texto: `
| Doença | Agente | Transmissão | Prevenção |
|---|---|---|---|
| Dengue, zika, chikungunya | vírus | mosquito *Aedes aegypti* | eliminar água parada, repelente |
| Esquistossomose | verme *Schistosoma mansoni* | larvas na água com caramujos | saneamento, não entrar em água contaminada |
| Ascaridíase | lombriga | ovos em água/alimentos | lavar mãos e alimentos, saneamento |
| Teníase | tênia | carne crua com cisticercos | cozinhar bem a carne, inspeção |
| Cisticercose | tênia (ovos) | ingestão de ovos | higiene, saneamento |
| Ancilostomose (amarelão) | ancilóstomo | larva penetra pela pele | calçados, saneamento |
| Leptospirose | bactéria | urina de rato em enchentes | evitar contato com água de enchente |
` },
      { titulo: 'Pensando como saúde pública', texto: `
Quase todas as medidas eficazes são **coletivas**: saneamento, vigilância epidemiológica, controle de vetores, vacinação e educação em saúde.

:::atencao
Teníase (verme adulto no intestino) vem de comer carne com **cisticercos**; cisticercose (larvas nos tecidos, até no cérebro) vem de ingerir **ovos** da tênia. É a pegadinha clássica.
:::

:::enem
O mosquito *Aedes aegypti* põe ovos em água parada e limpa; os ovos resistem meses no seco. Por isso a prevenção é eliminar recipientes, não só “aplicar fumacê”.
:::
` }
    ],
    exercicios: [
      escolha('A esquistossomose é prevenida principalmente com:', ['vacina', 'saneamento básico e controle dos caramujos', 'uso de repelente', 'cozimento de carne'], 1, 'O ciclo passa por caramujos de água doce contaminada por fezes: **saneamento**.'),
      escolha('A cisticercose humana ocorre pela:', ['ingestão de carne com cisticercos', 'ingestão de ovos de tênia', 'picada de mosquito', 'penetração de larvas pela pele'], 1, 'Ovos ingeridos liberam larvas que se alojam nos tecidos: **cisticercose**.')
    ],
    resumo: ['Aedes aegypti: dengue, zika, chikungunya.', 'Esquistossomose: caramujo e água contaminada.', 'Teníase (carne crua) ≠ cisticercose (ovos).', 'Saneamento é a principal prevenção.'],
    flashcards: [['Vetor da dengue', 'Mosquito Aedes aegypti.'], ['Hospedeiro intermediário da esquistossomose', 'Caramujo Biomphalaria.'], ['Como se pega amarelão?', 'Larvas penetram pela pele (andar descalço em solo contaminado).']],
    referencias: refs
  }),
  aula('bi-fisiologia', {
    titulo: 'Fisiologia humana: como os sistemas trabalham juntos',
    duracaoMin: 45,
    resumoCurto: 'Digestório, respiratório, circulatório, excretor, nervoso e endócrino, com foco nas integrações cobradas.',
    secoes: [
      { titulo: 'Digestão, respiração e circulação', texto: `
- **Digestório**: boca (amilase salivar), estômago (pepsina, ácido), intestino delgado (bile, suco pancreático; **absorção** pelas vilosidades), intestino grosso (absorção de água).
- **Respiratório**: trocas gasosas nos **alvéolos** por difusão: O₂ entra no sangue, CO₂ sai.
- **Circulatório**: o coração tem 4 cavidades; a circulação é **dupla** (pulmonar e sistêmica) e **completa** (sangue arterial não se mistura com venoso). Hemácias levam O₂ (hemoglobina); leucócitos defendem; plaquetas coagulam.

:::conexao
No exercício, respiração e batimentos aceleram juntos: mais CO₂ no sangue baixa o pH, e o bulbo (sistema nervoso) responde aumentando a frequência respiratória.
:::
` },
      { titulo: 'Excreção, nervos e hormônios', texto: `
**Rins** filtram o sangue nos **néfrons**, eliminando ureia e controlando água e sais. O hormônio **ADH** aumenta a reabsorção de água (o álcool inibe o ADH — por isso desidrata).

**Sistema nervoso**: neurônios transmitem impulsos elétricos; sinapses usam neurotransmissores. O **arco reflexo** (tirar a mão do fogo) passa pela medula, sem esperar o cérebro.

| Hormônio | Glândula | Função |
|---|---|---|
| Insulina | pâncreas | baixa a glicose no sangue |
| Glucagon | pâncreas | eleva a glicose |
| Adrenalina | suprarrenais | reação de “luta ou fuga” |
| Tiroxina | tireoide | metabolismo |

:::enem
Diabetes tipo 1: o pâncreas não produz insulina. Tipo 2: as células respondem mal a ela, muito associada a sedentarismo e alimentação. Questões ligam hábitos de vida a doenças crônicas.
:::
` }
    ],
    exercicios: [
      escolha('A maior parte da absorção de nutrientes ocorre no:', ['estômago', 'intestino delgado', 'intestino grosso', 'esôfago'], 1, 'As vilosidades do **intestino delgado** ampliam muito a área de absorção.'),
      escolha('O hormônio que reduz a taxa de glicose no sangue é a:', ['adrenalina', 'insulina', 'glucagon', 'tiroxina'], 1, 'A **insulina** facilita a entrada de glicose nas células.')
    ],
    resumo: ['Absorção: intestino delgado; água: intestino grosso.', 'Trocas gasosas nos alvéolos, por difusão.', 'Circulação humana: dupla e completa.', 'Insulina baixa a glicemia; ADH retém água.'],
    flashcards: [['Unidade funcional do rim', 'Néfron.'], ['Por que o álcool desidrata?', 'Inibe o hormônio antidiurético (ADH).'], ['Onde ocorrem as trocas gasosas?', 'Nos alvéolos pulmonares.'], ['Caminho do arco reflexo', 'Receptor → neurônio sensitivo → medula → neurônio motor → músculo.']],
    referencias: refs
  }),
  aula('bi-reproducao', {
    titulo: 'Reprodução, embriologia e métodos contraceptivos',
    duracaoMin: 35,
    prerequisitos: ['bi-divisao'],
    resumoCurto: 'Sexuada × assexuada, ciclo menstrual, fecundação, anexos embrionários, contracepção e ISTs.',
    secoes: [
      { titulo: 'Reprodução e ciclo menstrual', texto: `
Reprodução **assexuada** gera clones (rapidez, sem variabilidade); a **sexuada** combina genes de dois indivíduos (variabilidade).

O ciclo menstrual (média de 28 dias) é controlado por hormônios: **FSH** amadurece o folículo; o pico de **LH** provoca a **ovulação** (por volta do 14º dia num ciclo regular); **estrogênio** e **progesterona** preparam o endométrio. Sem fecundação, a progesterona cai e ocorre a menstruação.

A fecundação acontece normalmente na **tuba uterina**; o embrião se implanta no útero.
` },
      { titulo: 'Contracepção e prevenção', texto: `
| Método | Como age | Protege de ISTs? |
|---|---|---|
| Preservativo (masculino/feminino) | barreira | **sim** |
| Pílula hormonal | impede a ovulação | não |
| DIU | dificulta a fecundação e a implantação | não |
| Vasectomia / laqueadura | interrompe ductos/tubas | não |
| Tabelinha | evita dias férteis | não (e é pouco eficaz) |

Anexos embrionários: âmnio (bolsa d’água, proteção), placenta (trocas mãe–feto), cordão umbilical.

:::enem
Só os **preservativos** previnem ISTs (HIV, sífilis, HPV, gonorreia). A vacina contra o HPV, oferecida no SUS, previne a maioria dos casos de câncer de colo de útero.
:::
` }
    ],
    exercicios: [
      escolha('Qual método contraceptivo também protege contra ISTs?', ['Pílula', 'DIU', 'Preservativo', 'Tabelinha'], 2, 'Só a barreira do **preservativo** impede o contato com secreções.'),
      escolha('O hormônio cujo pico desencadeia a ovulação é o:', ['FSH', 'LH', 'progesterona', 'ocitocina'], 1, 'O pico de **LH** provoca a liberação do ovócito.')
    ],
    resumo: ['Assexuada: clones; sexuada: variabilidade.', 'FSH amadurece; pico de LH ovula.', 'Fecundação na tuba uterina.', 'Preservativo é o único que previne ISTs.'],
    flashcards: [['Local habitual da fecundação', 'Tuba uterina.'], ['Função da placenta', 'Trocas de nutrientes, gases e excretas entre mãe e feto.'], ['Vacina que previne câncer de colo do útero', 'HPV.']],
    referencias: refs
  }),
  aula('bi-ambiente', {
    titulo: 'Impactos ambientais e sustentabilidade',
    duracaoMin: 35,
    prerequisitos: ['bi-ecologia'],
    resumoCurto: 'Desmatamento, perda de biodiversidade, espécies invasoras, poluição e soluções que aparecem no Enem.',
    secoes: [
      { titulo: 'Os grandes impactos', texto: `
- **Desmatamento e fragmentação**: perda de habitat é a principal causa de extinções.
- **Espécies exóticas invasoras**: sem predadores, se espalham (mexilhão-dourado em rios, javali, caramujo-africano).
- **Poluição**: esgoto (eutrofização), agrotóxicos, plásticos e microplásticos, metais pesados (biomagnificação).
- **Mudanças climáticas**: alteram distribuição de espécies, branqueiam corais, mudam regimes de chuva.
` },
      { titulo: 'Soluções e conceitos', texto: `
- **Desenvolvimento sustentável**: atender às necessidades atuais sem comprometer as gerações futuras.
- **Controle biológico**: usar inimigos naturais no lugar de agrotóxicos (vespas contra pragas da cana).
- **Sistemas agroflorestais** e recuperação de **áreas de preservação permanente** (matas ciliares protegem rios do assoreamento).
- **Política Nacional de Resíduos Sólidos**: logística reversa, fim dos lixões, coleta seletiva.

:::enem
Boa alternativa de sustentabilidade costuma ser **específica e viável** (recompor mata ciliar, tratar esgoto) e não genérica (“conscientizar a população”) nem radical (“proibir toda atividade agrícola”).
:::
` }
    ],
    exercicios: [
      escolha('A principal causa atual de perda de biodiversidade é:', ['o vulcanismo', 'a destruição e fragmentação de habitats', 'a migração natural', 'a fotossíntese excessiva'], 1, 'Perda de **habitat** é o fator número 1.'),
      escolha('A mata ciliar é importante porque:', ['aumenta a erosão', 'protege rios contra assoreamento', 'impede a infiltração da água', 'elimina peixes invasores'], 1, 'Raízes seguram o solo das margens: evita **assoreamento**.')
    ],
    resumo: ['Perda de habitat: principal causa de extinção.', 'Invasoras não têm predadores e se espalham.', 'Mata ciliar evita assoreamento.', 'Controle biológico reduz agrotóxicos.'],
    flashcards: [['Espécie exótica invasora', 'Espécie introduzida que se espalha sem controle natural.'], ['Controle biológico', 'Uso de inimigos naturais contra pragas.'], ['Logística reversa', 'Retorno de produtos/embalagens ao fabricante após o uso.']],
    referencias: refs
  })
];
// RNCWEB
