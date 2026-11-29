// Artes, Educação Física e TIC: as três disciplinas “esquecidas” que o Enem cobra em Linguagens.
import { aula, escolha, REF } from './fabrica.js';

export default [
  aula('ar-historia', {
    titulo: 'História da arte e movimentos artísticos',
    duracaoMin: 40,
    resumoCurto: 'Da arte rupestre às vanguardas europeias: como cada movimento responde ao seu tempo e como ler uma obra na prova.',
    secoes: [
      { titulo: 'Da Pré-História ao Barroco', texto: `
| Período | Marcas |
|---|---|
| Arte rupestre | pinturas em cavernas (no Brasil, Serra da Capivara, PI) |
| Antiguidade clássica | proporção, harmonia, ideal de beleza (Grécia) |
| Medieval | arte religiosa, vitrais, catedrais góticas |
| Renascimento | perspectiva, anatomia, antropocentrismo (Da Vinci, Michelangelo, Rafael) |
| Barroco | dramaticidade, contraste de luz e sombra, movimento (Caravaggio; no Brasil, Aleijadinho) |
` },
      { titulo: 'Do Impressionismo às vanguardas', texto: `
Com a fotografia (século XIX), a pintura deixou de precisar “copiar” a realidade:

- **Impressionismo** (Monet): luz, cor, pinceladas soltas, pintura ao ar livre.
- **Expressionismo** (Munch, “O Grito”): angústia, cores e formas distorcidas.
- **Cubismo** (Picasso, “Guernica”): múltiplos pontos de vista, formas geométricas.
- **Futurismo**: velocidade, máquina, modernidade.
- **Dadaísmo** (Duchamp): crítica à arte e à razão após a Primeira Guerra; ready-mades.
- **Surrealismo** (Dalí, Magritte): sonho, inconsciente, absurdo.

:::enem
Para ler uma obra: observe **elementos formais** (cor, linha, composição), o **contexto** e o **diálogo** com outras obras. “Guernica” é cobrada como denúncia dos horrores da guerra.
:::
` }
    ],
    exercicios: [
      escolha('O movimento que representa objetos por múltiplos pontos de vista simultâneos, com formas geométricas, é o:', ['Impressionismo', 'Cubismo', 'Barroco', 'Romantismo'], 1, 'Marca do **Cubismo** de Picasso e Braque.'),
      escolha('O ready-made, objeto comum exposto como arte, está associado ao:', ['Renascimento', 'Dadaísmo', 'Impressionismo', 'Gótico'], 1, 'Duchamp e o **Dadaísmo** questionaram o próprio conceito de arte.')
    ],
    resumo: ['Renascimento: perspectiva e antropocentrismo.', 'Barroco: drama, luz e sombra.', 'Impressionismo: luz e cor.', 'Vanguardas: Cubismo, Expressionismo, Dadaísmo, Surrealismo.'],
    flashcards: [['Autor de “Guernica”', 'Pablo Picasso.'], ['Movimento de “O Grito”', 'Expressionismo (Edvard Munch).'], ['Sítio de arte rupestre no Piauí', 'Serra da Capivara.']],
    referencias: [REF.matrizLC, { texto: 'GOMBRICH, E. H. A História da Arte. Rio de Janeiro: LTC.' }]
  }),
  aula('ar-brasileira', {
    titulo: 'Arte brasileira, cultura popular e patrimônio',
    duracaoMin: 35,
    prerequisitos: ['ar-historia'],
    resumoCurto: 'Barroco mineiro, Semana de 22, Tarsila e a antropofagia, arte popular, música e patrimônio material e imaterial.',
    secoes: [
      { titulo: 'Momentos da arte brasileira', texto: `
- **Barroco mineiro**: Aleijadinho (profetas de Congonhas) e Mestre Ataíde.
- **Missão Artística Francesa** (1816) e academicismo.
- **Semana de Arte Moderna (1922)**: ruptura com a arte acadêmica. Anita Malfatti, Di Cavalcanti, Tarsila do Amaral.
- **Antropofagia** (Oswald de Andrade, 1928): “devorar” a cultura estrangeira e transformá-la em algo brasileiro. “Abaporu”, de Tarsila, é o símbolo.
- **Portinari** (“Retirantes”, “Café”): temas sociais.
- **Neoconcretismo** e arte participativa: Lygia Clark, Hélio Oiticica (Parangolés).
` },
      { titulo: 'Cultura popular e patrimônio', texto: `
Cultura popular: **cordel** e xilogravura, bumba meu boi, maracatu, frevo, congado, capoeira, artesanato do Vale do Jequitinhonha.

O **Iphan** protege o **patrimônio material** (cidades históricas como Ouro Preto, edifícios, objetos) e registra o **patrimônio imaterial** (samba de roda do Recôncavo, ofício das baianas de acarajé, frevo, capoeira, jongo, modo de fazer queijo artesanal de Minas).

:::enem
Questões relacionam manifestações populares a identidade, resistência (capoeira, jongo, congado como heranças afro-brasileiras) e preservação. O **Movimento Armorial** (Ariano Suassuna) uniu arte erudita e cultura popular nordestina.
:::
` }
    ],
    exercicios: [
      escolha('“Abaporu”, de Tarsila do Amaral, tornou-se símbolo do movimento:', ['Parnasiano', 'Antropofágico', 'Barroco', 'Impressionista'], 1, 'Inspirou o Manifesto **Antropófago** de Oswald de Andrade (1928).'),
      escolha('O registro do samba de roda como patrimônio imaterial visa:', ['proibir sua prática', 'reconhecer e salvaguardar uma tradição viva', 'transformá-lo em museu', 'restringi-lo a profissionais'], 1, 'Patrimônio imaterial **reconhece e protege** saberes e práticas vivas.')
    ],
    resumo: ['Aleijadinho e o Barroco mineiro.', 'Semana de 22 e antropofagia.', 'Portinari, Lygia Clark, Oiticica.', 'Patrimônio material × imaterial (Iphan).'],
    flashcards: [['Escultor dos profetas de Congonhas', 'Aleijadinho.'], ['Manifesto Antropófago', 'Oswald de Andrade, 1928.'], ['Órgão federal do patrimônio histórico', 'Iphan.']],
    referencias: [REF.matrizLC, { texto: 'Iphan — Instituto do Patrimônio Histórico e Artístico Nacional', url: 'https://www.gov.br/iphan/pt-br' }]
  }),
  aula('ar-contemporanea', {
    titulo: 'Arte contemporânea, performance e linguagens híbridas',
    duracaoMin: 30,
    prerequisitos: ['ar-historia'],
    resumoCurto: 'Instalação, performance, arte conceitual, intervenção urbana, grafite e arte digital: como o Enem cobra a arte que questiona.',
    secoes: [
      { titulo: 'A obra como experiência', texto: `
Na arte contemporânea, a **ideia** pode importar mais que o objeto, e o público muitas vezes **participa**:

- **Instalação**: ocupa o espaço e envolve o espectador.
- **Performance**: o corpo do artista é a obra (Marina Abramović).
- **Arte conceitual**: a proposta é o centro (Cildo Meireles, “Inserções em circuitos ideológicos”, carimbou notas e garrafas de Coca-Cola com mensagens políticas na ditadura).
- **Intervenção urbana** e **grafite**: a cidade como suporte (OSGEMEOS, Eduardo Kobra).
- **Arte digital**, videoarte e linguagens híbridas.
` },
      { titulo: 'Como interpretar', texto: `
Pergunte: o que a obra **questiona**? Onde está exposta? Que relação cria com o público?

:::enem
As questões costumam trazer uma imagem e perguntar a intenção do artista ou o efeito sobre o espectador. Respostas como “a obra rompe com a contemplação passiva” e “problematiza o conceito tradicional de arte” aparecem com frequência — mas confira se combinam com a obra apresentada.
:::
` }
    ],
    exercicios: [
      escolha('Na performance, o principal suporte da obra costuma ser:', ['a tela', 'o corpo do artista', 'o mármore', 'o livro'], 1, 'O **corpo** e a ação no tempo constituem a obra.')
    ],
    resumo: ['Instalação, performance, arte conceitual.', 'Participação do público.', 'Grafite e intervenção urbana.', 'A pergunta-chave: o que a obra questiona?'],
    flashcards: [['Arte conceitual', 'A ideia ou proposta é mais importante que o objeto.'], ['Artista de “Inserções em circuitos ideológicos”', 'Cildo Meireles.'], ['Dupla brasileira de grafite reconhecida internacionalmente', 'OSGEMEOS.']],
    referencias: [REF.matrizLC]
  }),
  aula('ef-corpo', {
    titulo: 'Corpo, saúde e práticas corporais',
    duracaoMin: 30,
    resumoCurto: 'Atividade física e saúde, padrões de beleza e mídia, esporte × jogo, práticas corporais como cultura e inclusão.',
    secoes: [
      { titulo: 'Corpo e saúde', texto: `
**Atividade física** é qualquer movimento que gasta energia; **exercício** é atividade planejada e regular. A OMS recomenda, para adultos, pelo menos **150 minutos semanais** de atividade moderada.

Benefícios: prevenção de doenças cardiovasculares, diabetes tipo 2, depressão e ansiedade; melhora do sono e da autoestima.

:::atencao
Padrões de beleza veiculados pela mídia e pelas redes podem levar a **transtornos alimentares**, uso de anabolizantes e insatisfação corporal. O Enem cobra leitura crítica desses padrões.
:::
` },
      { titulo: 'Práticas corporais como cultura', texto: `
Jogos, brincadeiras, danças, lutas, ginásticas e esportes são **manifestações culturais**: capoeira, frevo, jogos indígenas (como a corrida de toras), danças urbanas.

- **Jogo**: regras flexíveis, combinadas pelos participantes, foco no prazer.
- **Esporte**: regras oficiais, competição, instituições.

**Inclusão**: paradesporto, adaptação de regras, combate à discriminação de gênero no esporte.

:::enem
Questões de Educação Física são de **interpretação**: texto ou imagem sobre corpo, mídia, esporte e saúde. A resposta costuma valorizar a diversidade de corpos e práticas e a saúde como bem-estar, não como estética.
:::
` }
    ],
    exercicios: [
      escolha('A diferença entre jogo e esporte, segundo a Educação Física escolar, é que o esporte:', ['não tem regras', 'tem regras oficiais e institucionalizadas', 'é sempre individual', 'não envolve competição'], 1, 'O esporte é **institucionalizado**, com regras oficiais.'),
      escolha('Uma leitura crítica sobre padrões corporais na mídia reconhece que:', ['existe um único corpo saudável', 'esses padrões podem gerar insatisfação e riscos à saúde', 'a estética é o melhor indicador de saúde', 'anabolizantes são seguros'], 1, 'Padrões irreais estão ligados a **transtornos e riscos à saúde**.')
    ],
    resumo: ['Atividade física × exercício.', 'OMS: 150 min/semana para adultos.', 'Padrões de beleza e transtornos.', 'Práticas corporais são cultura; jogo × esporte.'],
    flashcards: [['Recomendação da OMS para adultos', 'Ao menos 150 min de atividade moderada por semana.'], ['Jogo × esporte', 'Jogo: regras flexíveis; esporte: regras oficiais.'], ['Prática corporal afro-brasileira patrimônio imaterial', 'Capoeira.']],
    referencias: [REF.matrizLC, { texto: 'OMS — Diretrizes sobre atividade física e comportamento sedentário (2020)', url: 'https://www.who.int/' }]
  }),
  aula('ti-tecnologias', {
    titulo: 'Tecnologias da informação e comunicação',
    duracaoMin: 30,
    resumoCurto: 'Impacto das TICs na linguagem e na sociedade, hipertexto, internetês, exclusão digital, dados pessoais e inteligência artificial.',
    secoes: [
      { titulo: 'Linguagem na era digital', texto: `
- **Hipertexto**: leitura não linear, com links que levam a outros textos.
- **Multimodalidade**: texto + imagem + som + vídeo (memes, vídeos curtos, infográficos).
- **Internetês**: abreviações e emojis adequados a contextos informais — não “estragam” a língua, mas exigem **adequação** ao contexto.

:::enem
Questões de TIC tratam de como a tecnologia **muda a comunicação**: novos gêneros (post, thread, podcast), interação, autoria coletiva (wikis) e velocidade da informação.
:::
` },
      { titulo: 'Sociedade conectada', texto: `
- **Exclusão digital**: falta de acesso, de equipamentos ou de letramento digital — aprofunda desigualdades (ficou evidente no ensino remoto).
- **Privacidade e dados**: LGPD, rastreamento, publicidade direcionada.
- **Inteligência artificial**: automação, geração de textos e imagens, deepfakes, vieses algorítmicos.
- **Cyberbullying** e discursos de ódio.

:::atencao
Tecnologia não é neutra: depende de quem a controla e de como é usada. Alternativas que a tratam como solução automática ou como vilã absoluta costumam estar erradas.
:::
` }
    ],
    exercicios: [
      escolha('O hipertexto se caracteriza por:', ['leitura obrigatoriamente linear', 'links que permitem percursos de leitura não lineares', 'ausência de imagens', 'ser exclusivo de livros impressos'], 1, 'Os **links** criam percursos variados de leitura.'),
      escolha('A exclusão digital refere-se a:', ['excesso de uso de redes sociais', 'falta de acesso ou de habilidades para usar tecnologias digitais', 'proibição de celulares nas escolas', 'apagamento de arquivos'], 1, 'Falta de **acesso e letramento digital**.')
    ],
    resumo: ['Hipertexto e multimodalidade.', 'Internetês: questão de adequação.', 'Exclusão digital aprofunda desigualdades.', 'Dados pessoais, IA, deepfakes e vieses.'],
    flashcards: [['Multimodalidade', 'Combinação de linguagens (verbal, visual, sonora) num texto.'], ['Deepfake', 'Vídeo ou áudio falso gerado por IA imitando uma pessoa real.'], ['Letramento digital', 'Capacidade de usar e avaliar criticamente tecnologias digitais.']],
    referencias: [REF.matrizLC, REF.bncc]
  })
];
// RNCWEB
