// Linguagens: Português, Literatura e Línguas estrangeiras — tópicos restantes. RNCWEB
import { aula, escolha, REF } from './fabrica.js';

const refsPt = [REF.matrizLC, REF.bechara];
const refsLi = [REF.matrizLC, REF.bosi, REF.dominio];

export const portugues = [
  aula('pt-generos', {
    titulo: 'Gêneros e tipos textuais',
    duracaoMin: 35,
    resumoCurto: 'A diferença entre tipo (narrar, descrever, argumentar…) e gênero (notícia, crônica, charge…), e como reconhecer a função social de cada texto.',
    secoes: [
      { titulo: 'Tipo × gênero', texto: `
**Tipos textuais** são poucos e definidos pela estrutura linguística predominante:

| Tipo | Marca | Exemplo de uso |
|---|---|---|
| Narrativo | ações no tempo, personagens | conto, notícia |
| Descritivo | características, adjetivos | anúncio de imóvel |
| Expositivo | explica, informa | verbete, artigo de divulgação |
| Argumentativo | defende tese | artigo de opinião, redação do Enem |
| Injuntivo | instrui, ordena (imperativo) | receita, manual, bula |

**Gêneros textuais** são infinitos e definidos pela **função social**, pelo suporte e pelo público: notícia, reportagem, crônica, charge, tirinha, meme, e-mail, bula, editorial, carta do leitor, post.

:::atencao
Um gênero mistura tipos. A receita é injuntiva (modo de preparo) e descritiva (ingredientes).
:::
` },
      { titulo: 'Como o Enem cobra', texto: `
A pergunta típica é: “**qual a função** desse texto?” ou “o que **caracteriza** esse gênero?”. Observe:

- **quem** escreve e **para quem**;
- **onde** circula (jornal, rede social, embalagem);
- **objetivo**: informar, convencer, instruir, entreter, criticar.

:::exemplo Notícia × reportagem × artigo de opinião
>> Notícia: relata um fato recente com objetividade (o quê, quem, quando, onde).
>> Reportagem: aprofunda o tema, com várias fontes e contexto.
=> Artigo de opinião: assume posição assinada e argumenta.
:::
` }
    ],
    exercicios: [
      escolha('Uma bula de remédio tem como tipo textual predominante, na seção de posologia, o:', ['narrativo', 'injuntivo', 'argumentativo', 'descritivo'], 1, 'Dá instruções (“tome 1 comprimido…”): **injuntivo**.'),
      escolha('O que diferencia uma reportagem de uma notícia?', ['A reportagem é sempre ficcional', 'A reportagem aprofunda o tema com contexto e várias fontes', 'A notícia é sempre opinativa', 'Não há diferença'], 1, 'A reportagem **aprofunda e contextualiza**.')
    ],
    resumo: ['Tipos: narrar, descrever, expor, argumentar, instruir.', 'Gêneros: definidos pela função social.', 'Gêneros misturam tipos.', 'Pergunte: quem, para quem, onde, para quê.'],
    flashcards: [['Tipo textual de um manual de instruções', 'Injuntivo.'], ['Gênero que critica com humor e desenho, geralmente sobre atualidades', 'Charge.'], ['Diferença entre tipo e gênero', 'Tipo: estrutura; gênero: função social.']],
    referencias: refsPt
  }),
  aula('pt-semantica', {
    titulo: 'Semântica: sentido das palavras em contexto',
    duracaoMin: 30,
    resumoCurto: 'Denotação e conotação, sinonímia, antonímia, polissemia, ambiguidade e homonímia.',
    secoes: [
      { titulo: 'Sentido literal e figurado', texto: `
- **Denotação**: sentido literal, de dicionário. “O gelo derreteu.”
- **Conotação**: sentido figurado, ampliado pelo contexto. “Ela tem um coração de gelo.”

**Sinônimos** têm sentidos próximos (raramente idênticos); **antônimos**, opostos. **Polissemia**: uma palavra com vários sentidos relacionados (“banco” de praça, de dados, de sangue). **Homônimos**: palavras iguais na forma e de origens diferentes (“são” de santo, de sadio e do verbo ser).
` },
      { titulo: 'Ambiguidade: defeito ou recurso', texto: `
**Ambiguidade** é a possibilidade de duas leituras.

:::exemplo Ambiguidade involuntária
“O policial deteve o suspeito em sua casa.” — Na casa de quem?
=> Para corrigir: “na casa do suspeito” ou “na própria casa (do policial)”.
:::

Na publicidade, no humor e na poesia, a ambiguidade é **intencional**: produz graça, surpresa ou múltiplos sentidos. Em textos técnicos e na redação, deve ser evitada.

:::enem
Tirinhas e anúncios constroem humor com palavras polissêmicas. A pergunta costuma ser: “o efeito de humor decorre de…” — procure a palavra com dois sentidos.
:::
` }
    ],
    exercicios: [
      escolha('Em “Aquele time é uma máquina”, a palavra “máquina” está em sentido:', ['denotativo', 'conotativo', 'técnico', 'ambíguo involuntário'], 1, 'Sentido figurado de eficiência: **conotativo**.'),
      escolha('A palavra “manga” (fruta e parte da camisa) é exemplo de:', ['sinonímia', 'antonímia', 'homonímia/polissemia', 'neologismo'], 2, 'Mesma forma com sentidos diferentes: **homonímia** (ou polissemia, conforme a análise).')
    ],
    resumo: ['Denotação: literal; conotação: figurado.', 'Polissemia: vários sentidos relacionados.', 'Ambiguidade: defeito em textos técnicos, recurso no humor.', 'Contexto define o sentido.'],
    flashcards: [['Conotação', 'Sentido figurado.'], ['Polissemia', 'Uma palavra com múltiplos sentidos relacionados.'], ['Ambiguidade', 'Possibilidade de duas ou mais interpretações.']],
    referencias: refsPt
  }),
  aula('pt-coesao', {
    titulo: 'Coesão e coerência',
    duracaoMin: 35,
    resumoCurto: 'Mecanismos de coesão referencial e sequencial, conectivos e suas relações lógicas, e o que torna um texto coerente.',
    secoes: [
      { titulo: 'Coesão: a costura do texto', texto: `
**Coesão referencial**: retomar elementos sem repetir — pronomes (ele, isso, cujo), sinônimos, hiperônimos (“o cão” → “o animal”), elipse.

**Coesão sequencial**: ligar ideias com **conectivos** que expressam relações lógicas:

| Relação | Conectivos |
|---|---|
| Adição | e, além disso, também, ademais |
| Oposição | mas, porém, contudo, entretanto, embora |
| Causa | porque, visto que, já que, uma vez que |
| Consequência | portanto, logo, por isso, de modo que |
| Condição | se, caso, desde que |
| Conclusão | assim, dessa forma, em suma |
| Concessão | embora, ainda que, mesmo que |
` },
      { titulo: 'Coerência: o sentido do todo', texto: `
**Coerência** é a lógica interna do texto: as ideias não se contradizem e fazem sentido no contexto. Um texto pode ser coeso (bem ligado) e incoerente (“Choveu muito, portanto as ruas ficaram secas”).

:::atencao
“Embora” exige subjuntivo e indica **concessão**: “Embora estivesse cansado, estudou.” Usar “embora” com sentido de causa é erro de coesão.
:::

:::enem
Questões pedem o valor semântico de um conectivo ou o referente de um pronome. Substitua o conectivo por outro da mesma relação e veja se o sentido se mantém.
:::
` }
    ],
    exercicios: [
      escolha('Em “Estudou muito; contudo, não passou”, o conectivo expressa:', ['causa', 'oposição', 'conclusão', 'adição'], 1, '“Contudo” = mas: **oposição**.'),
      escolha('Qual conectivo pode substituir “visto que” sem alterar o sentido?', ['embora', 'portanto', 'já que', 'contudo'], 2, 'Ambos indicam **causa**.')
    ],
    resumo: ['Coesão referencial: pronomes, sinônimos, elipse.', 'Coesão sequencial: conectivos com relações lógicas.', 'Coerência: sentido global sem contradição.', 'Troque o conectivo por outro equivalente para testar.'],
    flashcards: [['Relação expressa por “embora”', 'Concessão.'], ['Hiperônimo de “rosa”', 'Flor.'], ['Diferença entre coesão e coerência', 'Coesão: ligação formal; coerência: lógica do sentido.']],
    referencias: [REF.matrizLC, REF.koch]
  }),
  aula('pt-morfologia', {
    titulo: 'Classes de palavras em contexto',
    duracaoMin: 35,
    resumoCurto: 'As dez classes gramaticais pelo uso, mudança de classe, pronomes, verbos e o valor expressivo de cada escolha.',
    secoes: [
      { titulo: 'Classe depende do uso', texto: `
A mesma palavra muda de classe conforme a função: “O **jantar** estava ótimo” (substantivo) × “Vamos **jantar**” (verbo). “Ele fala **alto**” (advérbio) × “Prédio **alto**” (adjetivo).

| Classe | Função | Exemplo |
|---|---|---|
| Substantivo | nomeia | casa, liberdade |
| Adjetivo | caracteriza | bonita, social |
| Verbo | ação, estado, fenômeno | correr, ser, chover |
| Advérbio | circunstância | ontem, muito, aqui |
| Pronome | substitui ou acompanha | ele, este, cujo |
| Preposição | liga termos | de, para, com |
| Conjunção | liga orações | e, mas, porque |
| Artigo, numeral, interjeição | — | o, dois, ufa! |
` },
      { titulo: 'Escolhas expressivas', texto: `
- **Diminutivo** pode indicar afeto (“filhinho”), ironia ou desprezo (“um empreguinho”).
- **Adjetivos avaliativos** revelam opinião do autor: “uma decisão **absurda**”.
- **Pronomes demonstrativos**: “este” (próximo / o que vem), “esse” (o que foi dito), “aquele” (distante).
- **Tempos verbais**: o futuro do pretérito (“teria”, “seria”) indica hipótese e é usado na imprensa para fatos não confirmados.

:::enem
O Enem não pede “classifique a palavra”; pede **o efeito de sentido** da escolha: por que o autor usou o diminutivo, o futuro do pretérito ou aquele adjetivo.
:::
` }
    ],
    exercicios: [
      escolha('Em “O suspeito teria fugido pela janela”, o futuro do pretérito indica:', ['certeza do fato', 'hipótese, informação não confirmada', 'ordem', 'ação habitual'], 1, 'A imprensa usa o futuro do pretérito para **fatos não confirmados**.'),
      escolha('Em “Comprei um carrinho velho, mas que anda”, o diminutivo sugere:', ['tamanho minúsculo apenas', 'valor afetivo ou modéstia', 'erro gramatical', 'plural'], 1, 'O diminutivo tem valor **afetivo/depreciativo**, não só de tamanho.')
    ],
    resumo: ['A classe depende do uso.', 'Diminutivo: afeto, ironia, desprezo.', 'Adjetivos avaliativos revelam opinião.', 'Futuro do pretérito: hipótese.'],
    flashcards: [['Classe que liga orações', 'Conjunção.'], ['Valor do futuro do pretérito em notícias', 'Informação não confirmada.'], ['“Esse” × “este” no texto', '“Esse” retoma o que foi dito; “este” anuncia o que vem.']],
    referencias: refsPt
  }),
  aula('pt-sintaxe', {
    titulo: 'Sintaxe: termos da oração e período composto',
    duracaoMin: 40,
    resumoCurto: 'Sujeito e predicado, complementos e adjuntos, coordenação e subordinação — e como a estrutura muda o sentido.',
    secoes: [
      { titulo: 'Termos da oração', texto: `
- **Sujeito**: de quem se fala. Pode ser simples, composto, oculto, indeterminado (“**Precisa-se** de vendedores”) ou não existir (“**Choveu** muito”).
- **Predicado**: o que se diz do sujeito.
- **Objeto direto/indireto**: completam verbos (“Comprei **o livro**”; “Gosto **de música**”).
- **Adjunto adverbial**: circunstância (tempo, lugar, modo…).
- **Aposto**: explica um termo (“Brasília, **a capital**, …”). **Vocativo**: chamamento (“**Maria**, venha cá”).

:::atencao
Voz passiva desloca o foco: “A polícia prendeu o suspeito” × “O suspeito foi preso” — a segunda pode **omitir o agente**. Muitas manchetes fazem isso de propósito.
:::
` },
      { titulo: 'Período composto', texto: `
- **Coordenação**: orações independentes ligadas por conjunções (e, mas, ou, logo, pois). “Estudei **e** passei.”
- **Subordinação**: uma oração depende de outra.
  - substantiva (função de substantivo): “Espero **que você venha**.”
  - adjetiva (caracteriza um nome): “O livro **que li** é ótimo.”
  - adverbial (circunstância): “**Quando chegar**, avise.”

:::enem
A vírgula muda o sentido nas adjetivas: “Os alunos, **que estudaram**, passaram” (todos estudaram — explicativa) × “Os alunos **que estudaram** passaram” (só alguns — restritiva).
:::
` }
    ],
    exercicios: [
      escolha('Em “Choveu muito ontem”, o sujeito é:', ['simples', 'oculto', 'indeterminado', 'inexistente'], 3, 'Verbos de fenômeno da natureza: **oração sem sujeito**.'),
      escolha('“Os candidatos que estudaram foram aprovados.” A oração destacada (sem vírgulas) indica que:', ['todos estudaram', 'apenas parte dos candidatos estudou', 'ninguém estudou', 'o sentido é o mesmo com vírgulas'], 1, 'Adjetiva **restritiva**: delimita um subgrupo.')
    ],
    resumo: ['Sujeito pode ser oculto, indeterminado ou inexistente.', 'Voz passiva pode omitir o agente.', 'Coordenação: independentes; subordinação: dependentes.', 'Adjetiva explicativa (com vírgulas) × restritiva.'],
    flashcards: [['Sujeito de “Precisa-se de professores”', 'Indeterminado.'], ['Oração adjetiva explicativa', 'Vem entre vírgulas e generaliza.'], ['Vocativo', 'Termo de chamamento.']],
    referencias: refsPt
  }),
  aula('pt-pontuacao', {
    titulo: 'Pontuação, concordância e regência em contexto',
    duracaoMin: 35,
    prerequisitos: ['pt-sintaxe'],
    resumoCurto: 'Usos da vírgula que mudam o sentido, concordância verbal e nominal, regência e crase sem decoreba.',
    secoes: [
      { titulo: 'Vírgula e outros sinais', texto: `
Regras centrais da vírgula:
- **não** se separa sujeito do verbo (“Os alunos, estudaram” está errado);
- separa termos deslocados (“**Ontem**, choveu”), aposto, vocativo, orações explicativas e itens de uma enumeração.

:::exemplo Vírgula que muda tudo
“Não, espere.” × “Não espere.”
=> A primeira pede que a pessoa espere; a segunda, que não espere.
:::

Dois-pontos anunciam explicação ou enumeração; aspas marcam citação ou ironia; reticências indicam suspensão ou hesitação; travessão marca falas ou isola explicações.
` },
      { titulo: 'Concordância, regência e crase', texto: `
- **Concordância verbal**: o verbo concorda com o sujeito, mesmo posposto (“**Faltam** dois dias”). “Haver” no sentido de existir é impessoal: “**Houve** problemas.”
- **Concordância nominal**: adjetivo concorda com o substantivo (“meio-dia e **meia**” = meia hora).
- **Regência**: “assistir **ao** filme” (ver); “preferir isto **a** aquilo” (não “do que”); “obedecer **ao** regulamento”.
- **Crase** = preposição “a” + artigo “a”: “Vou **à** escola” (vou a + a escola); “Vou **a** Brasília” (sem artigo). Truque: troque por uma palavra masculina — “vou **ao** colégio” confirma a crase.

:::enem
O Enem raramente pede regra solta; pede a **adequação** ao contexto. Em textos informais, “assistir o jogo” é comum e não é “errado” na fala; na redação, use a norma-padrão.
:::
` }
    ],
    exercicios: [
      escolha('Qual frase está de acordo com a norma-padrão?', ['Haviam muitas pessoas na fila.', 'Houve muitas pessoas na fila.', 'Houveram muitas pessoas na fila.', 'Haverão muitas pessoas na fila.'], 1, '“Haver” = existir é impessoal: fica no singular — **Houve**.'),
      escolha('Em qual frase o acento grave (crase) é obrigatório?', ['Fui a pé.', 'Refiro-me a esta questão.', 'Entreguei o livro à professora.', 'Comecei a estudar.'], 2, 'Entregar algo **a + a professora** = **à**. Troque por “ao professor”.')
    ],
    resumo: ['Não separe sujeito e verbo com vírgula.', '“Haver” = existir é impessoal.', 'Crase = a + a; teste com masculino.', 'Adequação ao contexto é o que o Enem cobra.'],
    flashcards: [['Teste para saber se há crase', 'Trocar por palavra masculina: se virar “ao”, há crase.'], ['“Faltam dois dias” ou “Falta dois dias”?', '“Faltam” (concorda com “dois dias”).'], ['Regência de “preferir”', 'Preferir algo a outra coisa.']],
    referencias: refsPt
  }),
  aula('pt-argumentacao', {
    titulo: 'Estratégias argumentativas e intencionalidade',
    duracaoMin: 35,
    prerequisitos: ['pt-coesao'],
    resumoCurto: 'Tipos de argumento, modalizadores, ironia, intertextualidade e como identificar a intenção de um texto persuasivo.',
    secoes: [
      { titulo: 'Tipos de argumento', texto: `
| Argumento | Como funciona |
|---|---|
| Autoridade | cita especialista ou instituição reconhecida |
| Dados e estatísticas | números de fontes confiáveis |
| Exemplificação | casos concretos |
| Causa e consequência | mostra encadeamento lógico |
| Comparação/analogia | aproxima situações |
| Contra-argumentação | antecipa e refuta a objeção |

**Modalizadores** revelam o grau de certeza ou avaliação do autor: “**certamente**”, “**talvez**”, “é **fundamental**”, “**infelizmente**”.
` },
      { titulo: 'Intencionalidade', texto: `
Todo texto tem **intenção**: informar, convencer, vender, criticar. Pistas:

- escolha lexical (“invasão” × “ocupação”);
- seleção do que é dito e do que é omitido;
- **ironia** (dizer o contrário do que se pensa);
- **intertextualidade** (paródia, paráfrase, citação, alusão a outros textos).

:::enem
Em propaganda, identifique o **público-alvo** e o **apelo** (emocional, racional, de autoridade). Em charges, a crítica costuma estar no contraste entre imagem e texto.
:::
` }
    ],
    exercicios: [
      escolha('Em “Segundo a OMS, o sedentarismo é um dos maiores fatores de risco…”, usa-se argumento de:', ['exemplificação', 'autoridade', 'analogia', 'senso comum'], 1, 'Apoia-se numa instituição reconhecida: **autoridade**.'),
      escolha('O advérbio “lamentavelmente” no início de uma frase funciona como:', ['conectivo de adição', 'modalizador avaliativo', 'sujeito', 'aposto'], 1, 'Revela a avaliação do autor: **modalizador**.')
    ],
    resumo: ['Argumentos: autoridade, dados, exemplo, causa, comparação.', 'Modalizadores revelam posição do autor.', 'Escolha lexical e omissões indicam intenção.', 'Ironia e intertextualidade.'],
    flashcards: [['Modalizador', 'Expressão que revela o grau de certeza ou avaliação do enunciador.'], ['Paródia', 'Recriação de um texto com intenção crítica ou humorística.'], ['Contra-argumentação', 'Apresentar e refutar a objeção do oponente.']],
    referencias: refsPt
  })
];

export const literatura = [
  aula('li-conceitos', {
    titulo: 'Texto literário, gêneros literários e versificação',
    duracaoMin: 35,
    resumoCurto: 'O que torna um texto literário, gêneros lírico, épico/narrativo e dramático, e noções de métrica, rima e verso livre.',
    secoes: [
      { titulo: 'O texto literário', texto: `
O texto literário trabalha a linguagem com **função poética**: importa **como** se diz, não só **o que**. É **plurissignificativo** (admite várias leituras) e cria um mundo ficcional verossímil.

**Gêneros literários** (desde Aristóteles):
- **lírico**: expressão subjetiva, eu lírico (poemas);
- **épico/narrativo**: narrador conta uma história (epopeia, romance, conto, crônica);
- **dramático**: texto para encenação, com diálogos e rubricas (teatro).
` },
      { titulo: 'Versificação', texto: `
- **Verso**: cada linha do poema; **estrofe**: conjunto de versos.
- **Métrica**: contagem de sílabas poéticas, até a última tônica. Redondilha maior (7 sílabas) é a medida da poesia popular e do cordel; o decassílabo (10) é a medida de Camões.
- **Rima**: repetição de sons no fim dos versos.
- **Verso livre**: sem métrica fixa, marca do Modernismo.

**Soneto**: 14 versos (2 quartetos + 2 tercetos), forma clássica.

:::enem
O Enem pouco pede escansão; pede o **efeito** da forma: por que o poeta usa repetição, ritmo, quebras de verso ou espaços em branco (poesia concreta).
:::
` }
    ],
    exercicios: [
      escolha('O soneto é composto por:', ['3 quartetos e 1 dístico', '2 quartetos e 2 tercetos', '4 tercetos', 'versos livres sem estrofes'], 1, '14 versos: **2 quartetos e 2 tercetos**.')
    ],
    resumo: ['Literatura: função poética, plurissignificação.', 'Gêneros: lírico, épico/narrativo, dramático.', 'Métrica, rima, verso livre.', 'Soneto: 14 versos.'],
    flashcards: [['Eu lírico', 'A voz que fala no poema (não é necessariamente o autor).'], ['Redondilha maior', 'Verso de 7 sílabas poéticas.'], ['Verso livre', 'Sem métrica regular.']],
    referencias: refsLi
  }),
  aula('li-quinhentismo-barroco', {
    titulo: 'Quinhentismo e Barroco',
    duracaoMin: 35,
    prerequisitos: ['li-conceitos'],
    resumoCurto: 'A carta de Caminha, a literatura jesuítica e o Barroco de Gregório de Matos e Padre Antônio Vieira.',
    secoes: [
      { titulo: 'Quinhentismo (século XVI)', texto: `
- **Literatura de informação**: textos de viajantes e cronistas sobre a nova terra. A **Carta de Pero Vaz de Caminha** (1500) descreve a terra e os indígenas com olhar europeu, exaltando a natureza e já pensando na exploração e na catequese.
- **Literatura de catequese**: **José de Anchieta** escreveu poemas, autos teatrais e uma gramática do tupi para converter indígenas.

:::enem
Questões relacionam a Carta de Caminha a releituras modernistas (Oswald de Andrade, em “Pau-Brasil”, parodiou trechos dela) e cobram o olhar eurocêntrico sobre os indígenas.
:::
` },
      { titulo: 'Barroco (século XVII)', texto: `
O Barroco expressa o conflito entre **fé e prazer**, **espírito e matéria**, no contexto da Contrarreforma. Usa **antíteses**, **paradoxos**, inversões e linguagem rebuscada.

- **Cultismo** (jogo de palavras, imagens) e **conceptismo** (jogo de ideias, raciocínio).
- **Gregório de Matos** (“Boca do Inferno”): poesia satírica contra a sociedade baiana, além de lírica religiosa e amorosa.
- **Padre Antônio Vieira**: sermões conceptistas; criticou a escravização de indígenas e a corrupção (Sermão da Sexagésima, Sermão de Santo Antônio aos Peixes).
` }
    ],
    exercicios: [
      escolha('Uma característica central do Barroco é:', ['valorização da simplicidade', 'uso de antíteses e paradoxos para expressar conflitos', 'verso livre', 'objetividade científica'], 1, 'Conflito entre opostos expresso por **antíteses e paradoxos**.')
    ],
    resumo: ['Quinhentismo: Carta de Caminha e Anchieta.', 'Barroco: conflito fé × prazer, antíteses.', 'Gregório de Matos: sátira.', 'Vieira: sermões conceptistas.'],
    flashcards: [['Autor apelidado de “Boca do Inferno”', 'Gregório de Matos.'], ['Cultismo × conceptismo', 'Jogo de palavras × jogo de ideias.'], ['Documento inaugural da literatura de informação', 'Carta de Pero Vaz de Caminha.']],
    referencias: refsLi
  }),
  aula('li-arcadismo', {
    titulo: 'Arcadismo',
    duracaoMin: 30,
    prerequisitos: ['li-quinhentismo-barroco'],
    resumoCurto: 'Bucolismo, simplicidade, influência iluminista e os poetas mineiros ligados à Inconfidência.',
    secoes: [
      { titulo: 'Características', texto: `
O Arcadismo (século XVIII) reage ao exagero barroco com **simplicidade**, **razão** e imitação dos clássicos.

- **Bucolismo** e **pastoralismo**: vida simples no campo, poetas se apresentam como pastores (pseudônimos como Dirceu, Glauceste).
- **Fugere urbem** (fugir da cidade), **locus amoenus** (lugar ameno), **carpe diem** (aproveitar o dia), **aurea mediocritas** (equilíbrio, vida simples).

O contexto é o Iluminismo e a mineração em Minas Gerais.
` },
      { titulo: 'Autores', texto: `
- **Tomás Antônio Gonzaga**: “Marília de Dirceu” (lírica amorosa) e “Cartas Chilenas” (sátira ao governador de Minas). Participou da Inconfidência.
- **Cláudio Manuel da Costa**: sonetos com paisagem mineira.
- **Basílio da Gama**: “O Uraguai”, épico sobre a guerra contra os Sete Povos das Missões, com o indígena retratado com alguma simpatia.
- **Santa Rita Durão**: “Caramuru”.

:::enem
Repare na tensão: poetas falam de vida pastoril simples, mas eram homens da elite urbana ligados à administração colonial e à mineração.
:::
` }
    ],
    exercicios: [
      escolha('A expressão “fugere urbem”, típica do Arcadismo, significa:', ['aproveitar o dia', 'fugir da cidade', 'lugar ameno', 'medo da morte'], 1, 'Ideal de **fuga da cidade** rumo ao campo.')
    ],
    resumo: ['Simplicidade, razão, imitação clássica.', 'Bucolismo, fugere urbem, carpe diem.', 'Gonzaga: Marília de Dirceu.', 'Basílio da Gama: O Uraguai.'],
    flashcards: [['Carpe diem', 'Aproveite o dia.'], ['Autor de “Marília de Dirceu”', 'Tomás Antônio Gonzaga.'], ['Locus amoenus', 'Lugar ameno, idealizado.']],
    referencias: refsLi
  }),
  aula('li-romantismo', {
    titulo: 'Romantismo',
    duracaoMin: 40,
    prerequisitos: ['li-arcadismo'],
    resumoCurto: 'Nacionalismo e indianismo, as três gerações da poesia, o romance romântico e Castro Alves.',
    secoes: [
      { titulo: 'Contexto e poesia', texto: `
Após a Independência, o Romantismo buscou construir uma **identidade nacional**: subjetividade, emoção, idealização, natureza exuberante.

| Geração | Temas | Autor |
|---|---|---|
| 1ª (nacionalista/indianista) | pátria, natureza, indígena idealizado | Gonçalves Dias (“Canção do Exílio”, “I-Juca-Pirama”) |
| 2ª (ultrarromântica, “mal do século”) | morte, tédio, amor impossível | Álvares de Azevedo, Casimiro de Abreu |
| 3ª (condoreira/social) | abolição, liberdade | Castro Alves (“O Navio Negreiro”) |

:::atencao
O indígena romântico é **idealizado** como herói medieval europeu (honra, bravura) — uma construção que apagava a violência real da colonização.
:::
` },
      { titulo: 'Prosa romântica', texto: `
**José de Alencar** quis cobrir o Brasil inteiro: romances **indianistas** (“Iracema”, “O Guarani”), **urbanos** (“Senhora”, “Lucíola”), **regionalistas** (“O Sertanejo”) e históricos.

Outros: **Joaquim Manuel de Macedo** (“A Moreninha”), **Manuel Antônio de Almeida** (“Memórias de um Sargento de Milícias”, com tom já mais realista e popular), **Bernardo Guimarães** (“A Escrava Isaura”), **Maria Firmina dos Reis** (“Úrsula”, 1859, um dos primeiros romances abolicionistas, escrito por uma mulher negra).

:::enem
“Canção do Exílio” é das obras mais parodiadas da literatura brasileira — Oswald de Andrade, Murilo Mendes e outros a reescreveram com crítica e humor.
:::
` }
    ],
    exercicios: [
      escolha('“O Navio Negreiro”, de Castro Alves, pertence à geração romântica:', ['indianista', 'ultrarromântica', 'condoreira, de temática social', 'parnasiana'], 2, 'Poesia social e abolicionista: **condoreira** (3ª geração).'),
      escolha('O indígena na obra de Alencar e Gonçalves Dias é representado de forma:', ['realista e crítica', 'idealizada, como herói', 'caricatural e cômica', 'ausente'], 1, 'Herói **idealizado**, nobre e corajoso.')
    ],
    resumo: ['Romantismo: identidade nacional, emoção, idealização.', '1ª geração: indianismo; 2ª: mal do século; 3ª: social.', 'Alencar: indianista, urbano, regionalista.', 'Maria Firmina dos Reis: “Úrsula”.'],
    flashcards: [['Autor de “Canção do Exílio”', 'Gonçalves Dias.'], ['Mal do século', 'Pessimismo, tédio e obsessão pela morte da 2ª geração romântica.'], ['Romance de Alencar com a “virgem dos lábios de mel”', 'Iracema.']],
    referencias: refsLi
  }),
  aula('li-realismo', {
    titulo: 'Realismo, Naturalismo e Parnasianismo',
    duracaoMin: 40,
    prerequisitos: ['li-romantismo'],
    resumoCurto: 'Machado de Assis e a ironia, Aluísio Azevedo e o determinismo, e a “arte pela arte” parnasiana.',
    secoes: [
      { titulo: 'Realismo e Naturalismo', texto: `
Na segunda metade do século XIX, a literatura passa a **criticar a sociedade** com objetividade e análise psicológica.

**Machado de Assis** é o centro do Realismo brasileiro: “Memórias Póstumas de Brás Cubas” (1881, narrador defunto), “Dom Casmurro” (Bentinho e a dúvida sobre Capitu), “Quincas Borba”. Marcas: **ironia**, narrador não confiável, crítica à elite e às aparências, conversa com o leitor.

**Naturalismo**: influenciado pelo determinismo (meio, raça e momento histórico condicionam o ser humano) e pelo cientificismo. **Aluísio Azevedo**: “O Cortiço” (o cortiço como organismo vivo), “O Mulato”. **Raul Pompeia**: “O Ateneu”.

:::atencao
O determinismo naturalista carregava visões racistas da época. Questões pedem leitura crítica dessas obras, não aceitação das teorias.
:::
` },
      { titulo: 'Parnasianismo', texto: `
Na poesia, o **Parnasianismo** pregou a “**arte pela arte**”: perfeição formal, métrica rigorosa, rimas ricas, vocabulário raro, temas clássicos e objetividade.

Principais nomes: **Olavo Bilac** (“Profissão de Fé”), **Alberto de Oliveira**, **Raimundo Correia**.

:::enem
Os modernistas atacaram o Parnasianismo (“Os Sapos”, de Manuel Bandeira, satiriza os parnasianos). Comparar um soneto parnasiano com um poema modernista é questão clássica.
:::
` }
    ],
    exercicios: [
      escolha('O narrador de “Memórias Póstumas de Brás Cubas” se caracteriza por:', ['ser onisciente e neutro', 'narrar depois de morto, com ironia', 'ser uma criança', 'não aparecer no texto'], 1, 'Brás Cubas é um **defunto autor**, irônico e digressivo.'),
      escolha('A expressão “arte pela arte” resume o:', ['Romantismo', 'Naturalismo', 'Parnasianismo', 'Modernismo'], 2, 'O **Parnasianismo** valoriza a forma acima de tudo.')
    ],
    resumo: ['Realismo: crítica social, análise psicológica.', 'Machado: ironia, narrador não confiável.', 'Naturalismo: determinismo (O Cortiço).', 'Parnasianismo: arte pela arte, rigor formal.'],
    flashcards: [['Dúvida central de “Dom Casmurro”', 'Se Capitu traiu Bentinho.'], ['Romance naturalista de Aluísio Azevedo sobre uma habitação coletiva', 'O Cortiço.'], ['Poeta parnasiano de “Profissão de Fé”', 'Olavo Bilac.']],
    referencias: refsLi
  }),
  aula('li-simbolismo-pre', {
    titulo: 'Simbolismo e Pré-Modernismo',
    duracaoMin: 35,
    prerequisitos: ['li-realismo'],
    resumoCurto: 'Musicalidade e espiritualidade simbolistas e os autores que, no início do século XX, mostraram o Brasil real.',
    secoes: [
      { titulo: 'Simbolismo', texto: `
O Simbolismo (fim do século XIX) valoriza o **subjetivo**, o **místico** e o inconsciente. A linguagem busca **sugerir** em vez de descrever: musicalidade, aliterações, sinestesias, cores (o branco, o etéreo).

- **Cruz e Sousa** (“Broquéis”, 1893): poeta negro, filho de escravizados; obsessão pelo branco e pela transcendência, e também a dor da exclusão (“Emparedado”).
- **Alphonsus de Guimaraens**: morte da amada, religiosidade.
` },
      { titulo: 'Pré-Modernismo', texto: `
Entre 1902 e 1922, autores denunciaram o **Brasil real**, longe do litoral idealizado:

- **Euclides da Cunha** — “Os Sertões” (1902): a Guerra de Canudos, o sertanejo (“o sertanejo é, antes de tudo, um forte”) e a crítica ao massacre.
- **Lima Barreto** — “Triste Fim de Policarpo Quaresma”: nacionalismo ingênuo, crítica à República e ao racismo; linguagem simples.
- **Monteiro Lobato** — “Urupês” e o Jeca Tatu (personagem que ele próprio depois revisou, atribuindo a miséria à doença e ao abandono).
- **Augusto dos Anjos** — poesia com vocabulário científico e temas mórbidos.
- **Graça Aranha** — “Canaã”, sobre imigrantes.
` }
    ],
    exercicios: [
      escolha('“Os Sertões”, de Euclides da Cunha, tem como tema central:', ['a Inconfidência Mineira', 'a Guerra de Canudos', 'a Revolta da Vacina', 'a imigração italiana'], 1, 'O livro narra e analisa a **Guerra de Canudos**.')
    ],
    resumo: ['Simbolismo: sugestão, musicalidade, misticismo.', 'Cruz e Sousa: maior simbolista brasileiro.', 'Pré-Modernismo: o Brasil real.', 'Euclides, Lima Barreto, Lobato, Augusto dos Anjos.'],
    flashcards: [['Principal poeta simbolista brasileiro', 'Cruz e Sousa.'], ['Autor de “Triste Fim de Policarpo Quaresma”', 'Lima Barreto.'], ['Personagem de Monteiro Lobato que simboliza o caipira', 'Jeca Tatu.']],
    referencias: refsLi
  }),
  aula('li-contemporanea', {
    titulo: 'Literatura contemporânea e vozes plurais',
    duracaoMin: 35,
    prerequisitos: ['li-modernismo'],
    resumoCurto: 'Prosa e poesia pós-1945, literatura marginal, autoria negra, indígena e feminina e a crônica.',
    secoes: [
      { titulo: 'Depois do Modernismo', texto: `
- **Guimarães Rosa** (“Grande Sertão: Veredas”): reinvenção da linguagem sertaneja, neologismos.
- **Clarice Lispector** (“A Hora da Estrela”): fluxo de consciência, epifania, a nordestina Macabéa.
- **João Cabral de Melo Neto** (“Morte e Vida Severina”): poesia antilírica, “educação pela pedra”, o retirante.
- **Poesia concreta** (anos 1950, irmãos Campos, Décio Pignatari): o poema como objeto visual.
- **Ferreira Gullar**, **Adélia Prado**, **Cora Coralina**.
` },
      { titulo: 'Vozes plurais', texto: `
A literatura recente amplia **quem fala** e **de onde fala**:

- **Carolina Maria de Jesus** — “Quarto de Despejo” (1960): diário de uma catadora na favela do Canindé.
- **Conceição Evaristo** — conceito de “**escrevivência**”: escrita a partir da experiência de mulheres negras.
- **Literatura marginal/periférica**: Ferréz, Sérgio Vaz, saraus nas periferias.
- **Literatura indígena**: Daniel Munduruku, Ailton Krenak (“Ideias para adiar o fim do mundo”), Eliane Potiguara.
- **Crônica**: gênero brasileiro por excelência — Rubem Braga, Fernando Sabino, Luis Fernando Verissimo.

:::enem
O Enem tem trazido cada vez mais autoras negras, indígenas e periféricas. A pergunta costuma ser sobre a **perspectiva** do texto e a denúncia social que ele faz.
:::
` }
    ],
    exercicios: [
      escolha('O conceito de “escrevivência” está associado a:', ['Clarice Lispector', 'Conceição Evaristo', 'Machado de Assis', 'Olavo Bilac'], 1, 'Termo cunhado por **Conceição Evaristo**.'),
      escolha('“Quarto de Despejo” é um livro de:', ['ficção científica', 'diário de uma moradora de favela', 'poesia parnasiana', 'teatro do absurdo'], 1, 'Diário de **Carolina Maria de Jesus** na favela do Canindé.')
    ],
    resumo: ['Rosa, Clarice e João Cabral.', 'Poesia concreta: o poema como objeto visual.', 'Vozes plurais: Carolina, Conceição Evaristo, literatura indígena e periférica.', 'Crônica: gênero brasileiro por excelência.'],
    flashcards: [['Protagonista de “A Hora da Estrela”', 'Macabéa.'], ['Autor de “Morte e Vida Severina”', 'João Cabral de Melo Neto.'], ['Escritor indígena de “Ideias para adiar o fim do mundo”', 'Ailton Krenak.']],
    referencias: refsLi
  })
];

export const linguas = [
  aula('in-generos', {
    titulo: 'Gêneros textuais em língua inglesa',
    duracaoMin: 30,
    prerequisitos: ['in-estrategias'],
    resumoCurto: 'Como reconhecer o gênero (anúncio, tirinha, poema, notícia, letra de música) e usar isso para responder sem traduzir tudo.',
    secoes: [
      { titulo: 'O gênero entrega a resposta', texto: `
No Enem, as 5 questões de inglês usam gêneros variados: **cartuns e tirinhas**, **anúncios e campanhas**, **poemas e letras de música**, **notícias e artigos**, **posts** e **citações**.

| Gênero | O que costuma ser perguntado |
|---|---|
| Campanha/anúncio | objetivo e público-alvo |
| Tirinha/cartum | o que gera o humor ou a crítica |
| Poema/música | tema, tom, ponto de vista do eu lírico |
| Notícia | fato principal, dado relevante |
| Citação | ideia defendida pelo autor |
` },
      { titulo: 'Leitura estratégica', texto: `
1. Leia o **enunciado** primeiro: ele diz o que procurar.
2. Identifique o **gênero** e a **fonte** (jornal, ONG, rede social).
3. Use **cognatos** (environment, important, communication) e o **contexto** visual.
4. Cuidado com **falsos cognatos**: *actually* = na verdade; *pretend* = fingir; *push* = empurrar; *library* = biblioteca.

:::enem
As alternativas vêm em português. Muitas vezes duas são “verdadeiras” sobre o texto, mas só uma responde **ao que foi perguntado**.
:::
` }
    ],
    exercicios: [
      escolha('A palavra inglesa “actually” significa:', ['atualmente', 'na verdade', 'ativamente', 'rapidamente'], 1, 'Falso cognato: *actually* = **na verdade**; atualmente = *nowadays/currently*.')
    ],
    resumo: ['Identifique o gênero e a fonte.', 'Leia primeiro o enunciado.', 'Use cognatos e contexto visual.', 'Cuidado com falsos cognatos.'],
    flashcards: [['“Pretend”', 'Fingir.'], ['“Library”', 'Biblioteca.'], ['“Nowadays”', 'Atualmente, hoje em dia.']],
    referencias: [REF.matrizLC]
  }),
  aula('es-falsos-amigos', {
    titulo: 'Falsos amigos (heterosemánticos) e marcadores em espanhol',
    duracaoMin: 30,
    prerequisitos: ['es-estrategias'],
    resumoCurto: 'As palavras parecidas que enganam na prova de espanhol e os conectivos que revelam a argumentação do texto.',
    secoes: [
      { titulo: 'Heterosemánticos', texto: `
| Espanhol | Significa | Não é |
|---|---|---|
| exquisito | delicioso, refinado | esquisito |
| embarazada | grávida | embaraçada |
| oficina | escritório | oficina mecânica (taller) |
| rato | momento, instante | rato (ratón) |
| largo | comprido | largo (ancho) |
| apellido | sobrenome | apelido (apodo) |
| borrar | apagar | borrar |
| zurdo | canhoto | surdo (sordo) |
| cena | jantar | cena (escena) |
| pelado | careca | pelado (desnudo) |
` },
      { titulo: 'Marcadores do discurso', texto: `
Os conectivos espanhóis revelam a lógica do texto:

- **sin embargo**, **no obstante**, **pero**: oposição;
- **aunque**: concessão (embora);
- **por lo tanto**, **así que**: conclusão;
- **ya que**, **puesto que**: causa;
- **además**: adição;
- **es decir**: explicação (ou seja).

:::enem
Muitas questões perguntam o **sentido de uma expressão** no contexto. Leia a frase inteira: o contexto quase sempre desfaz a armadilha do falso amigo.
:::
` }
    ],
    exercicios: [
      escolha('Em espanhol, “exquisito” significa:', ['estranho', 'delicioso', 'antigo', 'barato'], 1, 'Falso amigo: *exquisito* = **delicioso/refinado**.'),
      escolha('O marcador “sin embargo” expressa:', ['causa', 'oposição', 'conclusão', 'adição'], 1, 'Equivale a “no entanto”: **oposição**.')
    ],
    resumo: ['Heterosemánticos enganam pela semelhança.', 'Exquisito, embarazada, oficina, apellido, cena…', 'Marcadores: sin embargo, aunque, por lo tanto, ya que.', 'O contexto desfaz a armadilha.'],
    flashcards: [['“Embarazada”', 'Grávida.'], ['“Apellido”', 'Sobrenome.'], ['“Aunque”', 'Embora (concessão).'], ['“Oficina”', 'Escritório.']],
    referencias: [REF.matrizLC]
  })
];
