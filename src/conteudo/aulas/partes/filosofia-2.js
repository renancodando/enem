// Filosofia: do mito ao século XX. Cada aula liga o autor a uma pergunta, não a um rótulo. RNCWEB
import { aula, escolha, REF } from './fabrica.js';

const refs = [REF.matrizCH, REF.chaui, REF.marcondes];

export default [
  aula('fl-introducao', {
    titulo: 'O que é filosofia e o nascimento do pensamento racional',
    duracaoMin: 30,
    resumoCurto: 'Mito × logos, a atitude filosófica e por que a filosofia nasceu nas colônias gregas.',
    secoes: [
      { titulo: 'Do mito ao logos', texto: `
O **mito** explica o mundo por narrativas sagradas, transmitidas pela tradição e aceitas pela autoridade de quem conta (poetas como Homero e Hesíodo). O **logos** busca explicações **racionais**, que podem ser discutidas, criticadas e demonstradas.

A filosofia nasceu no século VI a.C., nas colônias gregas da Jônia (como Mileto), favorecida por comércio, contato com outros povos, escrita alfabética, moeda e vida na pólis, que estimulava o debate público.

:::atencao
A passagem do mito à razão não foi uma ruptura total e instantânea: os primeiros filósofos ainda usavam imagens míticas. E o mito não é “mentira”: é outra forma de dar sentido ao mundo.
:::
` },
      { titulo: 'A atitude filosófica', texto: `
Filosofar é **perguntar pelo fundamento** do que parece óbvio: o que é justiça? O que é conhecer? O que é uma vida boa? Envolve **espanto** (admiração diante do mundo), **dúvida** e **rigor argumentativo**.

Grandes áreas: metafísica/ontologia (o ser), epistemologia (o conhecimento), ética (a ação), política (o poder), estética (o belo e a arte), lógica (o raciocínio).

:::enem
Muitas questões de filosofia são de **interpretação de texto**: o trecho do filósofo já traz a resposta. Leia identificando a tese do autor antes de olhar as alternativas.
:::
` }
    ],
    exercicios: [
      escolha('O que distingue o logos do mito, segundo a tradição filosófica?', ['O logos depende da autoridade religiosa', 'O logos busca explicações racionais e criticáveis', 'O mito usa demonstrações matemáticas', 'Não há diferença'], 1, 'O **logos** oferece explicações racionais que podem ser debatidas.')
    ],
    resumo: ['Mito: narrativa sagrada; logos: explicação racional.', 'Filosofia nasce na Jônia, século VI a.C.', 'Atitude filosófica: espanto, dúvida, rigor.', 'Áreas: ontologia, epistemologia, ética, política, estética, lógica.'],
    flashcards: [['Onde nasceu a filosofia?', 'Nas colônias gregas da Jônia (Mileto), século VI a.C.'], ['Epistemologia', 'Estudo do conhecimento.'], ['Logos', 'Razão, discurso racional.']],
    referencias: refs
  }),
  aula('fl-antiga', {
    titulo: 'Filosofia antiga: pré-socráticos, Sócrates, Platão e Aristóteles',
    duracaoMin: 45,
    prerequisitos: ['fl-introducao'],
    resumoCurto: 'A busca da arché, o método socrático, o mundo das ideias e a filosofia do “meio-termo” de Aristóteles.',
    secoes: [
      { titulo: 'Pré-socráticos e Sócrates', texto: `
Os **pré-socráticos** buscavam a **arché**, o princípio de todas as coisas: água (Tales), ar (Anaxímenes), números (Pitágoras), átomos (Demócrito). **Heráclito** via o mundo em perpétua mudança (“ninguém se banha duas vezes no mesmo rio”); **Parmênides** dizia que o ser é imutável e a mudança é ilusão dos sentidos.

Os **sofistas** ensinavam retórica e defendiam o relativismo (“o homem é a medida de todas as coisas”, Protágoras).

**Sócrates** voltou a filosofia para o ser humano: “conhece-te a ti mesmo”. Seu método: **ironia** (mostrar que o interlocutor não sabe o que pensa saber) e **maiêutica** (“parto das ideias”). “Só sei que nada sei”. Foi condenado à morte em Atenas.
` },
      { titulo: 'Platão e Aristóteles', texto: `
**Platão** dividiu a realidade em **mundo sensível** (cópias imperfeitas, mutáveis) e **mundo inteligível** das **Ideias** (perfeitas e eternas). Conhecer é recordar as Ideias. A **Alegoria da Caverna** mostra prisioneiros que tomam sombras por realidade; o filósofo é quem sai e vê o sol (o Bem). Na política, defendeu que governassem os sábios (rei-filósofo).

**Aristóteles**, discípulo de Platão, trouxe as formas para dentro das coisas: valorizou a **observação** e a experiência. Criou a lógica formal (silogismo), a ética da **virtude como meio-termo** (coragem entre covardia e temeridade) e a busca da **felicidade (eudaimonia)**. “O ser humano é um animal político.”

:::enem
A Alegoria da Caverna é das passagens mais cobradas: relacione-a a educação, ignorância, manipulação (inclusive pela mídia) e conhecimento verdadeiro.
:::
` }
    ],
    exercicios: [
      escolha('Na Alegoria da Caverna, as sombras representam:', ['as Ideias perfeitas', 'as aparências do mundo sensível tomadas como verdade', 'o conhecimento científico', 'o Bem supremo'], 1, 'Os prisioneiros confundem **aparências** com a realidade.'),
      escolha('Para Aristóteles, a virtude consiste em:', ['seguir as paixões', 'o meio-termo entre dois extremos', 'obedecer cegamente às leis', 'renunciar ao mundo'], 1, 'Virtude é o **justo meio** entre excesso e falta.')
    ],
    resumo: ['Pré-socráticos: arché; Heráclito × Parmênides.', 'Sócrates: ironia e maiêutica.', 'Platão: mundo das Ideias, caverna, rei-filósofo.', 'Aristóteles: experiência, lógica, meio-termo, animal político.'],
    flashcards: [['Maiêutica', 'Método socrático de “dar à luz” as ideias por perguntas.'], ['Arché', 'Princípio originário de todas as coisas.'], ['Eudaimonia', 'Felicidade como realização plena, em Aristóteles.'], ['“Tudo flui”', 'Heráclito.']],
    referencias: refs
  }),
  aula('fl-medieval', {
    titulo: 'Filosofia medieval: fé e razão',
    duracaoMin: 30,
    prerequisitos: ['fl-antiga'],
    resumoCurto: 'Patrística e Agostinho, Escolástica e Tomás de Aquino, e o problema da conciliação entre fé e razão.',
    secoes: [
      { titulo: 'Agostinho e Tomás', texto: `
A filosofia medieval tentou conciliar a **fé cristã** com a **razão** herdada dos gregos.

- **Patrística** — **Santo Agostinho** (séculos IV–V): inspirado em Platão. A verdade está em Deus e se alcança pela **iluminação divina**; o mal é ausência de bem; o livre-arbítrio explica o pecado. “Creio para compreender.”
- **Escolástica** — **São Tomás de Aquino** (século XIII): inspirado em Aristóteles. Fé e razão não se contradizem; a razão pode demonstrar a existência de Deus (as **cinco vias**). “Compreendo para crer.”

:::conexao
A recuperação de Aristóteles na Europa passou por filósofos árabes e judeus, como **Averróis** e **Maimônides**.
:::
` },
      { titulo: 'O que estava em jogo', texto: `
O debate sobre os **universais** (conceitos gerais como “humanidade” existem de verdade ou são só nomes?) opôs realistas e nominalistas — Guilherme de Ockham, com a famosa “navalha” (não multiplicar entidades sem necessidade), preparou terreno para o pensamento moderno.

:::enem
Questões pedem a relação entre fé e razão em cada autor. Agostinho: fé ilumina a razão. Tomás: razão e fé são caminhos complementares.
:::
` }
    ],
    exercicios: [
      escolha('Tomás de Aquino buscou conciliar o cristianismo com a filosofia de:', ['Platão', 'Aristóteles', 'Descartes', 'Nietzsche'], 1, 'A Escolástica tomista se baseia em **Aristóteles**.')
    ],
    resumo: ['Patrística: Agostinho, Platão, iluminação.', 'Escolástica: Tomás, Aristóteles, cinco vias.', 'Fé e razão: complementares para Tomás.', 'Árabes e judeus transmitiram Aristóteles.'],
    flashcards: [['Mal, para Agostinho', 'Ausência de bem.'], ['Cinco vias', 'Argumentos de Tomás de Aquino para provar a existência de Deus.'], ['Navalha de Ockham', 'Não multiplicar entidades sem necessidade.']],
    referencias: refs
  }),
  aula('fl-moderna', {
    titulo: 'Filosofia moderna: racionalismo, empirismo e Kant',
    duracaoMin: 40,
    prerequisitos: ['fl-medieval'],
    resumoCurto: 'Descartes e a dúvida metódica, Locke e Hume e a experiência, e a síntese crítica de Kant.',
    secoes: [
      { titulo: 'Razão × experiência', texto: `
A revolução científica (Galileu, Newton) levou à pergunta: **como conhecemos?**

- **Racionalismo** — **Descartes**: duvidar de tudo (**dúvida metódica**) até achar algo indubitável: “**Penso, logo existo**” (cogito). Há **ideias inatas**; a razão é a fonte segura do conhecimento.
- **Empirismo** — **Locke**: a mente nasce como uma **tábula rasa**; todo conhecimento vem da experiência. **Hume** foi além: a causalidade é **hábito** (vemos um fato seguir outro e esperamos que se repita), não algo que a razão prove.

**Bacon** defendeu o método indutivo e o conhecimento como poder sobre a natureza.
` },
      { titulo: 'Kant: a síntese', texto: `
**Kant** concordou que o conhecimento **começa** com a experiência, mas disse que nem tudo **vem** dela: a mente organiza os dados com estruturas próprias (espaço, tempo, categorias como causalidade). Conhecemos os **fenômenos** (como as coisas nos aparecem), não as coisas em si.

Esse giro é a “**revolução copernicana**” na filosofia: o sujeito não é passivo; ele estrutura a experiência.

:::enem
“Esclarecimento é a saída do homem de sua menoridade”, escreveu Kant: ter coragem de usar o próprio entendimento (*Sapere aude!*). Trecho muito usado em questões sobre autonomia.
:::
` }
    ],
    exercicios: [
      escolha('A frase “penso, logo existo” é de:', ['Locke', 'Hume', 'Descartes', 'Kant'], 2, 'É o **cogito** de Descartes, ponto de partida indubitável.'),
      escolha('Para os empiristas, a mente ao nascer é:', ['repleta de ideias inatas', 'uma tábula rasa', 'idêntica à de Deus', 'incapaz de conhecer'], 1, 'Locke: **tábula rasa**, preenchida pela experiência.')
    ],
    resumo: ['Descartes: dúvida metódica, cogito, ideias inatas.', 'Locke: tábula rasa; Hume: causalidade como hábito.', 'Kant: fenômeno × coisa em si.', 'Esclarecimento: saída da menoridade.'],
    flashcards: [['Dúvida metódica', 'Duvidar de tudo para encontrar uma certeza indubitável (Descartes).'], ['Para Hume, a causalidade é…', 'Hábito, costume.'], ['Sapere aude!', '“Ouse saber” — lema do Esclarecimento em Kant.']],
    referencias: refs
  }),
  aula('fl-etica', {
    titulo: 'Ética e moral: Aristóteles, Kant e utilitarismo',
    duracaoMin: 40,
    prerequisitos: ['fl-antiga'],
    resumoCurto: 'Três grandes respostas para “o que devo fazer?”: virtude, dever e consequências, com dilemas do cotidiano.',
    secoes: [
      { titulo: 'Moral e ética; virtude e dever', texto: `
**Moral** é o conjunto de normas e costumes de um grupo; **ética** é a reflexão filosófica sobre essas normas.

- **Ética das virtudes (Aristóteles)**: agir bem é desenvolver hábitos virtuosos (meio-termo) que levam à felicidade.
- **Ética do dever (Kant)**: a ação moral é feita **por dever**, seguindo o **imperativo categórico**: “age de tal modo que a máxima da tua ação possa valer como lei universal” e “trate a humanidade sempre como fim, nunca apenas como meio”. Mentir é errado mesmo que traga benefício.
` },
      { titulo: 'Utilitarismo e dilemas', texto: `
**Utilitarismo** (Bentham, Stuart Mill): a ação certa é a que produz **a maior felicidade para o maior número de pessoas**. Avalia-se pelas **consequências**.

:::exemplo Dilema do bonde
Um bonde vai atingir cinco pessoas; você pode desviá-lo para um trilho onde está uma pessoa.
>> Utilitarista: desviar (salvar cinco a custo de uma).
>> Kantiano: há forte objeção a usar alguém apenas como meio.
=> O dilema mostra que as teorias divergem quando princípios e consequências entram em conflito.
:::

:::enem
Questões de bioética (eutanásia, uso de dados pessoais, experimentos) costumam pedir qual teoria fundamenta determinada posição.
:::
` }
    ],
    exercicios: [
      escolha('O imperativo categórico de Kant afirma que se deve agir:', ['visando o prazer pessoal', 'de modo que a regra da ação possa ser universal', 'conforme as consequências', 'segundo a tradição'], 1, 'Universalizabilidade da máxima: **lei universal**.'),
      escolha('Para o utilitarismo, uma ação é correta quando:', ['cumpre o dever', 'gera a maior felicidade para o maior número', 'segue a vontade divina', 'é praticada por virtuosos'], 1, 'Critério das **consequências** para o bem-estar geral.')
    ],
    resumo: ['Moral: normas; ética: reflexão sobre normas.', 'Aristóteles: virtude e felicidade.', 'Kant: dever, imperativo categórico, pessoa como fim.', 'Utilitarismo: maior felicidade para o maior número.'],
    flashcards: [['Imperativo categórico', 'Agir segundo máximas que possam valer como lei universal.'], ['Fundadores do utilitarismo', 'Jeremy Bentham e John Stuart Mill.'], ['Diferença entre moral e ética', 'Moral: costumes e normas; ética: reflexão filosófica sobre eles.']],
    referencias: refs
  }),
  aula('fl-contemporanea', {
    titulo: 'Filosofia contemporânea: Nietzsche, existencialismo e Frankfurt',
    duracaoMin: 40,
    prerequisitos: ['fl-moderna'],
    resumoCurto: 'Crítica à moral tradicional, liberdade e responsabilidade em Sartre, indústria cultural e Hannah Arendt.',
    secoes: [
      { titulo: 'Nietzsche e o existencialismo', texto: `
**Nietzsche** criticou a moral cristã como “moral de rebanho” e anunciou a “**morte de Deus**”: a perda dos fundamentos absolutos dos valores. Propôs a **transvaloração dos valores** e a afirmação da vida.

**Existencialismo** — **Sartre**: “a **existência precede a essência**”. Não há natureza humana pronta; nós nos fazemos por nossas escolhas. Estamos “condenados a ser livres” e somos responsáveis por isso. **Simone de Beauvoir**: “Não se nasce mulher, torna-se mulher” — o gênero como construção social.
` },
      { titulo: 'Frankfurt, Arendt e Foucault', texto: `
- **Escola de Frankfurt** (Adorno, Horkheimer): **indústria cultural** — a cultura vira mercadoria padronizada, que entretém e reduz o pensamento crítico. **Razão instrumental**: a razão a serviço da eficiência e da dominação.
- **Hannah Arendt**: analisou o totalitarismo e a **banalidade do mal** — pessoas comuns, como o burocrata nazista Eichmann, cometem atrocidades ao obedecer sem pensar.
- **Foucault**: o poder não está só no Estado; circula em instituições (escola, prisão, hospital) que **disciplinam** os corpos.

:::enem
Essas ideias aparecem associadas a mídia, redes sociais, vigilância e consumo — temas atuais muito explorados nas provas.
:::
` }
    ],
    exercicios: [
      escolha('A frase “a existência precede a essência” expressa que:', ['há uma natureza humana pronta', 'o ser humano se define por suas escolhas', 'Deus define a essência humana', 'a essência é biológica'], 1, 'Para Sartre, nos **fazemos** por nossas escolhas.'),
      escolha('O conceito de indústria cultural critica:', ['a arte popular espontânea', 'a transformação da cultura em mercadoria padronizada', 'a censura religiosa', 'o ensino de filosofia'], 1, 'Adorno e Horkheimer: cultura como **mercadoria em série**.')
    ],
    resumo: ['Nietzsche: morte de Deus, transvaloração.', 'Sartre: existência precede essência; Beauvoir: gênero como construção.', 'Frankfurt: indústria cultural e razão instrumental.', 'Arendt: banalidade do mal; Foucault: poder disciplinar.'],
    flashcards: [['Banalidade do mal', 'Conceito de Hannah Arendt sobre o mal praticado por obediência irrefletida.'], ['Quem escreveu “O Segundo Sexo”?', 'Simone de Beauvoir.'], ['Indústria cultural', 'Produção de cultura como mercadoria padronizada (Adorno e Horkheimer).']],
    referencias: refs
  }),
  aula('fl-logica', {
    titulo: 'Lógica e argumentação',
    duracaoMin: 30,
    resumoCurto: 'Premissas e conclusão, dedução e indução, silogismo, validade × verdade e falácias comuns.',
    secoes: [
      { titulo: 'Argumentos', texto: `
Um **argumento** tem **premissas** e uma **conclusão** que se apoia nelas.

- **Dedução**: do geral para o particular; se as premissas forem verdadeiras e o argumento válido, a conclusão é **necessariamente** verdadeira. Silogismo: “Todo ser humano é mortal; Sócrates é humano; logo, Sócrates é mortal.”
- **Indução**: de casos particulares para o geral; a conclusão é **provável**, não garantida. “Todos os cisnes que vi são brancos; logo, todos são brancos.” (Existem cisnes negros.)

:::atencao
**Válido** é diferente de **verdadeiro**: “Todo peixe voa; o tubarão é peixe; logo, o tubarão voa” é válido na forma, mas tem premissa falsa.
:::
` },
      { titulo: 'Falácias', texto: `
| Falácia | O que faz | Exemplo |
|---|---|---|
| Ad hominem | ataca a pessoa, não o argumento | “Ele não tem diploma, então está errado.” |
| Espantalho | distorce a posição do outro | “Quer regular redes? Então quer censura total.” |
| Apelo à autoridade | usa autoridade fora da área | “Um ator famoso disse que o remédio funciona.” |
| Falsa dicotomia | só duas opções | “Ou você apoia tudo, ou é contra o país.” |
| Generalização apressada | conclusão com poucos casos | “Dois vizinhos foram roubados; o bairro é o mais perigoso do país.” |

:::enem
Reconhecer falácias é útil em filosofia **e** em linguagens (textos argumentativos, propaganda, notícias falsas).
:::
` }
    ],
    exercicios: [
      escolha('“Você não pode falar de economia porque nunca trabalhou num banco” é um exemplo de:', ['dedução válida', 'falácia ad hominem', 'indução forte', 'silogismo'], 1, 'Ataca quem fala em vez do argumento: **ad hominem**.'),
      escolha('Um argumento indutivo garante a verdade da conclusão?', ['Sim, sempre', 'Não, torna-a apenas provável', 'Só se for curto', 'Só em matemática'], 1, 'A indução dá conclusões **prováveis**.')
    ],
    resumo: ['Argumento = premissas + conclusão.', 'Dedução: necessária; indução: provável.', 'Validade (forma) ≠ verdade (conteúdo).', 'Falácias: ad hominem, espantalho, falsa dicotomia…'],
    flashcards: [['Falácia do espantalho', 'Distorcer a posição do oponente para refutá-la com facilidade.'], ['Silogismo', 'Argumento dedutivo com duas premissas e uma conclusão.'], ['Falsa dicotomia', 'Apresentar só duas opções quando há outras.']],
    referencias: refs
  }),
  aula('fl-estetica', {
    titulo: 'Estética e filosofia da arte',
    duracaoMin: 30,
    resumoCurto: 'O belo para gregos e modernos, gosto e juízo estético em Kant, arte como crítica e a reprodutibilidade técnica.',
    secoes: [
      { titulo: 'O belo e o gosto', texto: `
- **Platão**: a arte imita o mundo sensível, que já é cópia das Ideias — é “cópia da cópia”, afastada da verdade.
- **Aristóteles**: a **mímesis** é natural ao ser humano e a tragédia provoca **catarse** (purificação das emoções).
- **Kant**: o juízo de gosto é **desinteressado** e pretende validade universal, embora não se baseie em conceitos (“belo é o que agrada universalmente sem conceito”).
- **Hume**: o gosto varia, mas pode ser educado.
` },
      { titulo: 'Arte, técnica e sociedade', texto: `
**Walter Benjamin** analisou a **reprodutibilidade técnica** (fotografia, cinema): a obra perde a “**aura**” do original único, mas a arte se democratiza e ganha função política.

Na arte contemporânea, a obra pode questionar o próprio conceito de arte (o urinol de Duchamp, “A Fonte”, 1917).

:::enem
Questões de estética costumam combinar texto filosófico e imagem (obra de arte), pedindo a relação entre a concepção do filósofo e a obra apresentada.
:::
` }
    ],
    exercicios: [
      escolha('Para Walter Benjamin, a reprodutibilidade técnica faz a obra de arte:', ['ganhar aura', 'perder a aura do original único', 'deixar de existir', 'voltar a ser religiosa'], 1, 'A cópia em série dissolve a **aura** do original.')
    ],
    resumo: ['Platão: arte como cópia da cópia.', 'Aristóteles: mímesis e catarse.', 'Kant: juízo de gosto desinteressado e universal.', 'Benjamin: reprodutibilidade técnica e perda da aura.'],
    flashcards: [['Catarse', 'Purificação das emoções provocada pela tragédia (Aristóteles).'], ['Aura (Benjamin)', 'Caráter único e irrepetível da obra original.'], ['Obra “A Fonte” (1917)', 'Ready-made de Marcel Duchamp.']],
    referencias: refs
  })
];
