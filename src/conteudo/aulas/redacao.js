// Aulas de Redação — texto autoral. RNCWEB
import novas from './partes/redacao-2.js';
const base = { area: 'redacao', disciplina: 'redacao', habilidades: [], revisao: { status: 'pendente' } };
const cartilha = { texto: 'Inep — Redação no Enem: Cartilha do Participante (edição do ano da prova)', url: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/outros-documentos' };

export default [
  {
    ...base, id: 'rd-estrutura', titulo: 'O texto dissertativo-argumentativo do zero', tituloCurto: 'Estrutura da redação', topico: 'rd-estrutura', ordem: 1,
    duracaoMin: 45, nivel: 'básico', prerequisitos: [],
    resumoCurto: 'O que a banca espera: introdução com tese, dois desenvolvimentos argumentativos e conclusão com proposta.',
    secoes: [
      { titulo: 'O que é dissertar e argumentar', texto: `
A redação do Enem pede um texto **dissertativo-argumentativo** em prosa, na modalidade escrita formal, sobre um tema de ordem social, científica, cultural ou política. Você precisa:
- **defender um ponto de vista** (tese) sobre o tema;
- **sustentá-lo com argumentos** desenvolvidos (explicados, não só citados);
- **propor uma intervenção** para o problema, respeitando os direitos humanos.

:::atencao Não é narração, nem carta, nem poema
Contar uma história ou escrever em forma de carta foge ao tipo textual e pode levar à nota zero.
:::
` },
      { titulo: 'A estrutura mais segura: 4 parágrafos', texto: `
| Parágrafo | Função | Conteúdo |
|---|---|---|
| 1 — Introdução | apresentar o tema e a tese | contextualização (de preferência com repertório) + tese + anúncio dos dois argumentos |
| 2 — Desenvolvimento 1 | defender o 1º argumento | tópico frasal + explicação + repertório/exemplo + fechamento |
| 3 — Desenvolvimento 2 | defender o 2º argumento | mesma lógica, com repertório diferente |
| 4 — Conclusão | retomar e propor | retomada da tese + proposta de intervenção completa |

Total: entre 25 e 30 linhas é o ideal. Cada desenvolvimento costuma ter 7 a 9 linhas.

:::analogia
A redação é um julgamento: na introdução você anuncia o que vai provar; nos desenvolvimentos apresenta as provas e explica por que elas importam; na conclusão pede a “sentença” — a solução.
:::
` },
      { titulo: 'Tese: o coração do texto', texto: `
A tese é a **sua posição sobre o tema**, não o tema repetido.

- ❌ Tema repetido: “A desinformação nas redes é um problema no Brasil.”
- ✅ Tese: “A desinformação nas redes persiste no Brasil devido à baixa educação midiática e à lógica de engajamento das plataformas.”

A segunda versão já entrega os dois argumentos que o texto vai desenvolver.

:::dica Tópico frasal
Comece cada desenvolvimento com uma frase que diga **qual argumento** será defendido ali. O corretor entende o caminho do seu texto em segundos.
:::

Pratique no editor de redação da plataforma e use a verificação automática para checar estrutura e conectivos.
` }
    ],
    exercicios: [
      { pergunta: 'Qual destas é uma tese, e não apenas o tema?', tipo: 'escolha', opcoes: ['O racismo existe no Brasil.', 'O racismo persiste no Brasil por causa da herança escravocrata e da omissão de políticas de reparação.', 'O racismo é um tema importante.'], resposta: 1, dicas: ['Tese tem posição e causas.'], explicacao: 'A segunda alternativa **posiciona-se** e anuncia os argumentos.' }
    ],
    resumo: ['Texto dissertativo-argumentativo: tese, argumentos e proposta.', 'Estrutura segura: introdução, dois desenvolvimentos e conclusão.', 'Tese é posição sobre o tema, de preferência com os dois argumentos.', 'Desenvolvimentos começam com tópico frasal e explicam, não só citam.'],
    formulas: [],
    flashcards: [
      { frente: 'O que é tese?', verso: 'O ponto de vista defendido sobre o tema.' },
      { frente: 'Estrutura recomendada da redação', verso: 'Introdução, dois desenvolvimentos e conclusão com proposta.' },
      { frente: 'Tópico frasal', verso: 'Frase inicial do parágrafo que anuncia a ideia central dele.' }
    ],
    referencias: [cartilha]
  },
  {
    ...base, id: 'rd-competencias', titulo: 'As cinco competências da correção', tituloCurto: 'Cinco competências', topico: 'rd-competencias', ordem: 2,
    duracaoMin: 45, nivel: 'básico', prerequisitos: ['rd-estrutura'],
    resumoCurto: 'O que cada competência avalia, como os 1000 pontos são distribuídos e o que mais derruba nota.',
    secoes: [
      { titulo: 'Cinco competências, 200 pontos cada', texto: `
A nota vai de 0 a 1000: cada competência vale de 0 a 200, em níveis de 40 em 40.

| Competência | Avalia |
|---|---|
| **C1** | domínio da modalidade escrita formal (gramática, ortografia, pontuação) |
| **C2** | compreensão da proposta, tipo dissertativo-argumentativo e repertório sociocultural |
| **C3** | seleção, organização e interpretação de informações em defesa de um ponto de vista (projeto de texto, autoria) |
| **C4** | mecanismos linguísticos de coesão (conectivos, pronomes, sinônimos) |
| **C5** | proposta de intervenção detalhada, que respeite os direitos humanos |

Cada redação é corrigida por **dois avaliadores**; se as notas divergirem muito, há uma terceira correção (e, se necessário, uma banca).
` },
      { titulo: 'O que mais tira pontos', texto: `
- **C1:** acentuação, concordância, vírgula separando sujeito do verbo, frases muito longas e truncadas.
- **C2:** tangenciar o tema (falar do assunto geral e não do recorte), repertório decorado e sem relação (“encaixe”).
- **C3:** argumentos soltos, sem explicação; repetir ideias dos textos motivadores.
- **C4:** conectivos repetidos ou usados com sentido errado (“portanto” para introduzir oposição).
- **C5:** proposta vaga (“o governo deve fazer algo”), sem agente, meio ou detalhamento.

:::dica
Use a autoavaliação guiada da plataforma depois de cada redação: ler seu texto com os descritores de cada nível é uma das formas mais eficientes de melhorar.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Qual competência avalia o uso de conectivos e a articulação entre as partes do texto?', tipo: 'escolha', opcoes: ['C1', 'C3', 'C4', 'C5'], resposta: 2, dicas: ['Mecanismos linguísticos.'], explicacao: '**C4**.' }
    ],
    resumo: ['Cinco competências de 0 a 200 cada.', 'C1 norma; C2 tema e repertório; C3 argumentação; C4 coesão; C5 proposta.', 'Duas correções independentes; terceira em caso de discrepância.', 'Tangenciamento e proposta vaga estão entre os erros mais caros.'],
    formulas: [],
    flashcards: [
      { frente: 'O que avalia a Competência 2?', verso: 'Compreensão da proposta, tipo textual e repertório sociocultural.' },
      { frente: 'O que avalia a Competência 3?', verso: 'Seleção e organização de argumentos em defesa de um ponto de vista.' },
      { frente: 'Quantos avaliadores corrigem cada redação?', verso: 'Dois (com terceira correção se houver discrepância).' }
    ],
    referencias: [cartilha]
  },
  {
    ...base, id: 'rd-conclusao', titulo: 'Proposta de intervenção completa', tituloCurto: 'Proposta de intervenção', topico: 'rd-conclusao', ordem: 5,
    duracaoMin: 40, nivel: 'intermediário', prerequisitos: ['rd-competencias'],
    resumoCurto: 'Os cinco elementos (agente, ação, meio, finalidade e detalhamento) e como articular a proposta aos argumentos.',
    secoes: [
      { titulo: 'Os cinco elementos', texto: `
1. **Agente:** quem vai agir (Ministério da Educação, escolas, mídia, ONGs, famílias…).
2. **Ação:** o que será feito.
3. **Meio/modo:** como será feito (“por meio de”, “mediante”).
4. **Finalidade/efeito:** para quê (“a fim de”, “para que”).
5. **Detalhamento:** uma informação a mais sobre qualquer elemento (“— ministradas por psicólogos —”).

:::exemplo Montando uma proposta
Tema: saúde mental de adolescentes.
>> Agente: as secretarias estaduais de educação.
>> Ação: ampliar o atendimento psicológico nas escolas.
>> Meio: por meio da contratação de psicólogos previstos na Lei nº 13.935/2019.
>> Finalidade: a fim de identificar sinais de sofrimento precocemente.
=> Detalhamento: com rodas de conversa mensais, conduzidas em parceria com as unidades básicas de saúde.
:::
` },
      { titulo: 'Articulação e direitos humanos', texto: `
A proposta deve **resolver os problemas apontados nos desenvolvimentos**. Se seus argumentos foram “falta de educação midiática” e “lógica das plataformas”, proponha algo para cada um.

:::atencao Direitos humanos
Propostas que violam direitos humanos (punições cruéis, discriminação, censura de grupos) recebem nota zero na **Competência 5**. Prefira soluções educativas, de políticas públicas, de fiscalização e de conscientização.
:::

Treine no exercício de proposta de intervenção da Central de Redação: o verificador aponta os elementos que faltam.
` }
    ],
    exercicios: [
      { pergunta: 'Na frase “a fim de reduzir a evasão”, qual elemento da proposta aparece?', tipo: 'escolha', opcoes: ['Agente', 'Meio', 'Finalidade', 'Detalhamento'], resposta: 2, dicas: ['“A fim de” indica para quê.'], explicacao: '**Finalidade**.' }
    ],
    resumo: ['Cinco elementos: agente, ação, meio, finalidade e detalhamento.', 'A proposta resolve os problemas discutidos nos desenvolvimentos.', 'Desrespeito aos direitos humanos zera a Competência 5.'],
    formulas: [],
    flashcards: [
      { frente: 'Os cinco elementos da proposta de intervenção', verso: 'Agente, ação, meio/modo, finalidade e detalhamento.' },
      { frente: 'Conectivos de finalidade', verso: 'A fim de, para que, com o intuito de, com o objetivo de.' },
      { frente: 'Conectivos de meio', verso: 'Por meio de, mediante, por intermédio de.' }
    ],
    referencias: [cartilha]
  },
  {
    ...base, id: 'rd-repertorio', titulo: 'Repertório sociocultural sem encaixe', tituloCurto: 'Repertório', topico: 'rd-repertorio', ordem: 7,
    duracaoMin: 35, nivel: 'intermediário', prerequisitos: ['rd-estrutura'],
    resumoCurto: 'O que é repertório legitimado, pertinente e produtivo — e como transformar uma citação em argumento.',
    secoes: [
      { titulo: 'Legitimado, pertinente e produtivo', texto: `
**Repertório sociocultural** é conhecimento de mundo usado na argumentação: leis, dados, fatos históricos, conceitos de filósofos e sociólogos, obras de arte e literatura.

- **Legitimado:** vem de uma área do conhecimento reconhecida (não é “minha avó dizia”).
- **Pertinente:** tem relação com o tema.
- **Produtivo:** é **usado** na argumentação — explicado e ligado à tese.

:::atencao “Encaixe” não rende
Abrir toda redação com a mesma citação de um filósofo, sem relação com o recorte do tema, é repertório não produtivo. O corretor percebe.
:::
` },
      { titulo: 'Da citação ao argumento: 3 movimentos', texto: `
1. **Apresente** o repertório.
2. **Explique** a relação com o tema.
3. **Conclua** algo a partir dele, reforçando a tese.

:::exemplo
Tema: desinformação nas redes.
>> Apresentar: o conceito de “bolha de filtro”, de Eli Pariser, descreve o isolamento informacional causado por algoritmos.
>> Relacionar: no Brasil, usuários recebem principalmente conteúdos que confirmam suas crenças, o que facilita a circulação de notícias falsas.
=> Concluir: assim, combater a desinformação exige não só checagem, mas também mudanças na lógica de recomendação das plataformas.
:::

Consulte a seção Repertório da Central de Redação, organizada por eixo temático, com dicas de uso.
` }
    ],
    exercicios: [
      { pergunta: 'Um repertório é produtivo quando…', tipo: 'escolha', opcoes: ['é famoso', 'é explicado e relacionado à tese', 'está no primeiro parágrafo'], resposta: 1, dicas: ['Não basta citar.'], explicacao: 'Quando é **usado na argumentação**, explicado e ligado à tese.' }
    ],
    resumo: ['Repertório: legitimado, pertinente e produtivo.', 'Três movimentos: apresentar, relacionar, concluir.', 'Evite citações genéricas “encaixadas” em qualquer tema.'],
    formulas: [],
    flashcards: [
      { frente: 'Repertório legitimado', verso: 'Proveniente de área do conhecimento reconhecida.' },
      { frente: 'Repertório produtivo', verso: 'Usado na argumentação, relacionado à tese e ao tema.' }
    ],
    referencias: [cartilha]
  },
  {
    ...base, id: 'rd-nota-zero', titulo: 'Situações que zeram a redação', tituloCurto: 'Nota zero', topico: 'rd-nota-zero', ordem: 8,
    duracaoMin: 25, nivel: 'básico', prerequisitos: [],
    resumoCurto: 'A lista do que anula a redação inteira e como evitar cada armadilha no dia da prova.',
    secoes: [
      { titulo: 'O que anula a redação', texto: `
Segundo a Cartilha do Participante, recebe nota zero a redação que apresentar:
- **fuga total ao tema**;
- **não obediência ao tipo dissertativo-argumentativo**;
- **extensão de até 7 linhas** (texto insuficiente — linhas copiadas dos textos motivadores não contam);
- **impropérios, desenhos** e outras formas propositais de anulação;
- **parte do texto deliberadamente desconectada** do tema;
- texto **predominante ou integralmente em língua estrangeira**;
- **folha de redação em branco**, mesmo com texto no rascunho;
- **identificação** (nome, assinatura, rubrica) no espaço do texto.

:::atencao Confira sempre a edição do seu ano
Os critérios podem ser ajustados entre edições. Leia a Cartilha do Participante publicada pelo Inep antes da prova.
:::
` },
      { titulo: 'Como se proteger', texto: `
- Leia o tema **três vezes** e sublinhe o recorte (ex.: não é “saúde”, é “estigma associado às doenças mentais”).
- Escreva pelo menos **20 linhas** próprias.
- **Passe a limpo** com tempo: reserve 20 a 30 minutos.
- Não assine e não escreva recados no espaço do texto.
- Use os textos motivadores como ponto de partida, **não os copie**.
` }
    ],
    exercicios: [
      { pergunta: 'Uma redação com 6 linhas próprias recebe…', tipo: 'escolha', opcoes: ['nota proporcional', 'nota zero (texto insuficiente)', 'nota máxima em C1'], resposta: 1, dicas: ['O limite é de até 7 linhas.'], explicacao: '**Nota zero**: texto com até 7 linhas é considerado insuficiente.' }
    ],
    resumo: ['Fuga total ao tema e tipo textual errado zeram.', 'Até 7 linhas = texto insuficiente.', 'Identificação, folha em branco e língua estrangeira zeram.', 'Confira a Cartilha do ano da sua prova.'],
    formulas: [],
    flashcards: [
      { frente: 'Mínimo de linhas para não zerar por texto insuficiente', verso: 'Mais de 7 linhas próprias (8 ou mais).' },
      { frente: 'Assinar a redação no espaço do texto…', verso: 'Zera a redação.' },
      { frente: 'Linhas copiadas dos textos motivadores…', verso: 'São desconsideradas na contagem.' }
    ],
    referencias: [cartilha]
  },
  ...novas
];
