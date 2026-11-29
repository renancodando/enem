// Aulas de Literatura, Inglês e Espanhol — texto autoral. RNCWEB
import { literatura, linguas } from './partes/linguagens-2.js';
import artesCorpoTic from './partes/artes-corpo-tic.js';
const matriz = { texto: 'Inep — Matriz de Referência do Enem: Linguagens, Códigos e suas Tecnologias', url: 'https://download.inep.gov.br/download/enem/matriz_referencia.pdf' };

export default [
  {
    area: 'linguagens', disciplina: 'literatura', revisao: { status: 'pendente' },
    id: 'li-modernismo', titulo: 'Modernismo brasileiro: ruptura e identidade', tituloCurto: 'Modernismo', topico: 'li-modernismo', ordem: 7,
    duracaoMin: 50, nivel: 'intermediário', habilidades: ['LC-H15', 'LC-H16', 'LC-H17'], prerequisitos: [],
    resumoCurto: 'Semana de 1922, as três fases do Modernismo, autores centrais e como o Enem relaciona texto e contexto.',
    secoes: [
      { titulo: 'A Semana de Arte Moderna (1922)', texto: `
Em fevereiro de 1922, no Theatro Municipal de São Paulo, artistas como **Mário de Andrade**, **Oswald de Andrade**, **Anita Malfatti** e **Heitor Villa-Lobos** apresentaram obras que rompiam com o academicismo e o Parnasianismo. A proposta: uma arte **livre** (verso livre, linguagem coloquial) e **brasileira**, sem copiar modelos europeus — embora dialogando com as vanguardas.

Marcos posteriores: **Manifesto Pau-Brasil** (1924) e **Manifesto Antropófago** (1928), de Oswald: “devorar” a cultura estrangeira e transformá-la em algo nosso.
` },
      { titulo: 'As três fases', texto: `
| Fase | Período | Marcas | Autores |
|---|---|---|---|
| 1ª (heroica) | 1922–1930 | ruptura, humor, paródia, verso livre, nacionalismo crítico | Mário de Andrade (“Macunaíma”), Oswald de Andrade, Manuel Bandeira |
| 2ª (Geração de 30) | 1930–1945 | romance regionalista e social; poesia mais reflexiva | Graciliano Ramos (“Vidas Secas”), Rachel de Queiroz, Jorge Amado, Carlos Drummond, Cecília Meireles |
| 3ª (Geração de 45) | a partir de 1945 | apuro formal, experimentação com a linguagem | Guimarães Rosa, Clarice Lispector, João Cabral de Melo Neto |

:::analogia
A 1ª fase derrubou a casa velha; a 2ª construiu, com a nova liberdade, um retrato duro do Brasil (seca, miséria, coronelismo); a 3ª passou a lapidar a própria linguagem como matéria-prima.
:::
` },
      { titulo: 'Como o Enem cobra literatura', texto: `
:::enem
O Enem não cobra listas de obras decoradas. Ele apresenta um **trecho** e pergunta: que característica do movimento aparece? Que relação há entre o texto e seu **contexto histórico**? Que valores humanos o texto discute (H15, H16, H17)? Leia o trecho, identifique a linguagem (coloquial? experimental?) e o tema (social? existencial?).
:::

:::conexao
Artes (Tarsila do Amaral, “Abaporu”), História (Era Vargas e a Geração de 30), Sociologia (desigualdade e seca em “Vidas Secas”).
:::
` }
    ],
    exercicios: [
      { pergunta: 'Em que ano ocorreu a Semana de Arte Moderna?', tipo: 'numero', resposta: 1922, dicas: ['Centenário da Independência.'], explicacao: '**1922**, em São Paulo.' },
      { pergunta: '“Vidas Secas”, de Graciliano Ramos, pertence a qual fase?', tipo: 'escolha', opcoes: ['1ª fase', 'Geração de 30', 'Geração de 45'], resposta: 1, dicas: ['Romance regionalista e social.'], explicacao: '**Geração de 30** (2ª fase).' }
    ],
    resumo: ['Semana de 1922: ruptura com o academicismo e busca de arte brasileira.', 'Antropofagia: devorar o estrangeiro e transformá-lo.', '1ª fase: ruptura; 2ª: romance social; 3ª: experimentação formal.', 'Enem cobra relação texto-contexto e características em trechos.'],
    formulas: [],
    flashcards: [
      { frente: 'Manifesto Antropófago', verso: 'Oswald de Andrade, 1928: assimilar criticamente a cultura estrangeira.' },
      { frente: 'Autor de “Macunaíma”', verso: 'Mário de Andrade.' },
      { frente: 'Marca da Geração de 30', verso: 'Romance regionalista e de denúncia social.' }
    ],
    referencias: [matriz, { texto: 'BOSI, A. História concisa da literatura brasileira. São Paulo: Cultrix.' }]
  },
  {
    area: 'linguagens', disciplina: 'ingles', revisao: { status: 'pendente' },
    id: 'in-estrategias', titulo: 'Inglês no Enem: estratégias de leitura', tituloCurto: 'Leitura em inglês', topico: 'in-estrategias', ordem: 1,
    duracaoMin: 40, nivel: 'básico', habilidades: ['LC-H5', 'LC-H6', 'LC-H7'], prerequisitos: ['pt-interpretacao'],
    resumoCurto: 'São 5 questões de leitura: cognatos, falsos cognatos, skimming, scanning e o enunciado em português.',
    secoes: [
      { titulo: 'O que realmente cai', texto: `
São **5 questões** de língua estrangeira (inglês ou espanhol, à sua escolha na inscrição). Elas avaliam **leitura e compreensão** de textos autênticos (notícias, letras de música, cartuns, anúncios), não gramática isolada. O **enunciado e as alternativas vêm em português**.

:::dica A grande vantagem
Você não precisa entender todas as palavras. Precisa entender **o suficiente para responder ao comando**.
:::
` },
      { titulo: 'Estratégias', texto: `
1. **Leia o enunciado primeiro** — ele diz o que procurar.
2. **Skimming:** passe os olhos para captar o assunto geral (título, imagem, primeira e última frases).
3. **Scanning:** procure informações específicas (números, nomes, datas).
4. **Cognatos:** palavras parecidas com o português — “important”, “information”, “problem”.
5. **Cuidado com falsos cognatos:** “actually” (na verdade), “pretend” (fingir), “library” (biblioteca), “push” (empurrar), “parents” (pais).
6. **Conectivos-chave:** “however” (no entanto), “although” (embora), “therefore” (portanto), “because” (porque).

:::exemplo
Uma charge mostra alguém dizendo “I’m not addicted to my phone, I can stop anytime”, enquanto olha o celular no casamento.
>> “addicted” lembra “adicto”/viciado; “anytime” = a qualquer momento.
=> Humor: a personagem nega o vício enquanto o demonstra — crítica à dependência tecnológica.
:::

:::enem
Habilidades H5 a H8: vocabulário ligado ao tema, uso da língua para acesso a informações e culturas, função social do texto.
:::
` }
    ],
    exercicios: [
      { pergunta: '“Actually” significa…', tipo: 'escolha', opcoes: ['atualmente', 'na verdade', 'ativamente'], resposta: 1, dicas: ['É um falso cognato.'], explicacao: '“Actually” = **na verdade**. “Atualmente” é “currently” ou “nowadays”.' },
      { pergunta: 'Procurar no texto uma data específica é a estratégia de…', tipo: 'escolha', opcoes: ['skimming', 'scanning'], resposta: 1, dicas: ['Busca de informação pontual.'], explicacao: '**Scanning**.' }
    ],
    resumo: ['5 questões de leitura; enunciado em português.', 'Leia o comando antes do texto.', 'Skimming: ideia geral; scanning: informação específica.', 'Use cognatos e desconfie dos falsos cognatos.'],
    formulas: [],
    flashcards: [
      { frente: '“Pretend”', verso: 'Fingir.' },
      { frente: '“However”', verso: 'No entanto.' },
      { frente: '“Library”', verso: 'Biblioteca (livraria é “bookstore”).' }
    ],
    referencias: [matriz]
  },
  {
    area: 'linguagens', disciplina: 'espanhol', revisao: { status: 'pendente' },
    id: 'es-estrategias', titulo: 'Espanhol no Enem: proximidade e armadilhas', tituloCurto: 'Leitura em espanhol', topico: 'es-estrategias', ordem: 1,
    duracaoMin: 35, nivel: 'básico', habilidades: ['LC-H5', 'LC-H6', 'LC-H8'], prerequisitos: ['pt-interpretacao'],
    resumoCurto: 'Por que o espanhol parece fácil, os falsos amigos (heterosemánticos) e marcadores que mudam o sentido.',
    secoes: [
      { titulo: 'A proximidade ajuda — e engana', texto: `
Português e espanhol têm vocabulário muito parecido, o que facilita a leitura. Mas há **heterosemánticos** (falsos amigos): palavras parecidas com sentidos diferentes.

| Espanhol | Significa | Não é |
|---|---|---|
| exquisito | delicioso, refinado | esquisito |
| embarazada | grávida | embaraçada |
| oficina | escritório | oficina mecânica (taller) |
| rato | momento | rato (ratón) |
| polvo | pó | polvo (pulpo) |
| borrar | apagar | borrar |
| apellido | sobrenome | apelido (apodo) |
` },
      { titulo: 'Marcadores que mudam tudo', texto: `
- **sin embargo** = no entanto
- **todavía** = ainda
- **aunque** = embora / ainda que
- **pues** = pois, então
- **además** = além disso

:::enem
Como em inglês: 5 questões de leitura, com enunciado em português, sobre textos autênticos (charges, poemas, notícias) e diversidade cultural hispânica (H8). Leia o comando primeiro e confira os falsos amigos nas palavras-chave do trecho.
:::
` }
    ],
    exercicios: [
      { pergunta: '“Mi hermana está embarazada” significa que ela está…', tipo: 'escolha', opcoes: ['envergonhada', 'grávida', 'atrasada'], resposta: 1, dicas: ['Falso amigo clássico.'], explicacao: '**Grávida**.' },
      { pergunta: '“Sin embargo” equivale a…', tipo: 'texto', resposta: ['no entanto', 'entretanto', 'contudo', 'porém', 'porem'], dicas: ['Indica oposição.'], explicacao: '**No entanto** (contudo, porém).' }
    ],
    resumo: ['Vocabulário próximo facilita, mas há falsos amigos.', 'Exquisito, embarazada, oficina, rato, polvo, borrar, apellido.', 'Marcadores: sin embargo, todavía, aunque, además.', 'Leitura de textos autênticos e diversidade cultural.'],
    formulas: [],
    flashcards: [
      { frente: '“Todavía”', verso: 'Ainda.' },
      { frente: '“Oficina”', verso: 'Escritório.' },
      { frente: '“Polvo”', verso: 'Pó (polvo é “pulpo”).' }
    ],
    referencias: [matriz]
  },
  ...literatura,
  ...linguas,
  ...artesCorpoTic
];
