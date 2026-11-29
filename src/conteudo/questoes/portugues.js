// Questões autorais de Português — inéditas, no estilo do Enem. RNCWEB
const q = (d) => ({ area: 'linguagens', disciplina: 'portugues', autoral: true, ...d });

export default [
  q({ id: 'pt-001', topico: 'pt-funcoes', aula: 'pt-funcoes', habilidade: 'LC-H19', dificuldade: 1,
    enunciado: `**Cartaz de campanha**

> Doe sangue. Doe vida.
> Uma bolsa pode ajudar até quatro pessoas.
> Procure o hemocentro mais perto de você.

No cartaz, predomina a função da linguagem`,
    alternativas: ['referencial, pois apenas informa dados técnicos.', 'conativa, pois busca convencer o leitor a agir, com verbos no imperativo.', 'metalinguística, pois explica o código usado.', 'fática, pois testa o canal de comunicação.', 'poética, pois o foco está exclusivamente na forma da mensagem.'], correta: 1,
    resolucao: `Os verbos no imperativo (“doe”, “procure”) e o apelo ao leitor (“você”) marcam a **função conativa**, típica de campanhas.`,
    porQue: ['Há informação, mas ela está a serviço do convencimento.', 'Correta.', 'O texto não fala sobre a própria linguagem.', 'Não há teste do canal.', 'Há jogo sonoro (“Doe sangue. Doe vida.”), mas a finalidade predominante é persuadir.'] }),
  q({ id: 'pt-002', topico: 'pt-funcoes', aula: 'pt-funcoes', habilidade: 'LC-H19', dificuldade: 2,
    enunciado: `> Escrever um poema
> é catar palavra na rua
> e lavá-la até que brilhe
> sem perder o barro de onde veio.

Nesses versos, o eu lírico reflete sobre o próprio ato de escrever. Por isso, além da função poética, destaca-se a função`,
    alternativas: ['fática', 'referencial', 'metalinguística', 'conativa', 'emotiva, exclusivamente'], correta: 2,
    resolucao: `O poema fala sobre o **fazer poético** — a linguagem tratando de si mesma: **função metalinguística**.`,
    porQue: ['Não há foco no canal.', 'Não é um texto informativo objetivo.', 'Correta.', 'Não há apelo direto ao leitor.', 'Há subjetividade, mas o destaque é a reflexão sobre a escrita.'] }),
  q({ id: 'pt-003', topico: 'pt-variacao', aula: 'pt-variacao', habilidade: 'LC-H26', dificuldade: 2,
    enunciado: `Numa entrevista de rádio, um agricultor do interior explica: “A chuva tá vindo ralinha, mas o feijão aguenta. Se num chover até o mês que vem, aí a gente vai ter que molhar na mão”. A locutora agradece e diz que a explicação “foi clara para todos os ouvintes”.

Do ponto de vista da variação linguística, a fala do agricultor`,
    alternativas: ['é inadequada, pois todo falante deve usar a norma-padrão em qualquer situação.', 'é adequada à situação comunicativa e cumpre seu objetivo, apresentando marcas de oralidade e de variedade regional.', 'demonstra falta de conhecimento sobre o próprio trabalho.', 'deveria ser corrigida pela locutora para evitar erros.', 'não pertence à língua portuguesa.'], correta: 1,
    resolucao: `A fala tem marcas de oralidade (“tá”, “num”, “a gente”) e é **adequada** a uma entrevista informal; a comunicação foi eficaz, como reconhece a locutora.`,
    porQue: ['O critério é adequação, não norma-padrão em todas as situações.', 'Correta.', 'A fala mostra domínio do tema.', 'Corrigir seria preconceito linguístico.', 'É uma variedade legítima do português.'] }),
  q({ id: 'pt-004', topico: 'pt-figuras', aula: 'pt-figuras', habilidade: 'LC-H18', dificuldade: 2,
    enunciado: `Em uma crônica, lê-se: “A cidade acordou de mau humor: buzinava, empurrava, reclamava do calor antes das sete da manhã”.

O efeito de sentido produzido pela figura de linguagem predominante é`,
    alternativas: ['suavizar uma informação desagradável.', 'atribuir à cidade comportamentos humanos, tornando mais viva a descrição do caos urbano.', 'exagerar números para fins estatísticos.', 'opor ideias contraditórias.', 'substituir o autor pela obra.'], correta: 1,
    resolucao: `A cidade “acorda”, “empurra” e “reclama”: **personificação**, que dá vivacidade e crítica à descrição do cotidiano urbano.`,
    porQue: ['Isso seria eufemismo.', 'Correta.', 'Não há números exagerados.', 'Não há oposição de ideias (antítese).', 'Isso seria metonímia.'] }),
  q({ id: 'pt-005', topico: 'pt-interpretacao', aula: 'pt-interpretacao', habilidade: 'LC-H23', dificuldade: 2,
    enunciado: `**Anúncio**

> Você não precisa de um celular novo. Precisa de um celular que dure.
> Conserto com garantia, peças certificadas e orçamento sem compromisso.

A estratégia argumentativa do anúncio consiste em`,
    alternativas: ['estimular a compra frequente de novos aparelhos.', 'questionar o consumo constante e apresentar o conserto como alternativa vantajosa.', 'informar dados técnicos sobre baterias.', 'criticar a qualidade dos consertos.', 'proibir o leitor de comprar celulares.'], correta: 1,
    resolucao: `O anúncio contrapõe “celular novo” a “celular que dure”, questionando o consumismo para **valorizar o serviço de conserto**.`,
    porQue: ['O anúncio diz o contrário.', 'Correta.', 'Não há dados técnicos.', 'O anúncio promove o conserto.', 'Não há proibição; há persuasão.'] }),
  q({ id: 'pt-006', topico: 'pt-interpretacao', aula: 'pt-interpretacao', habilidade: 'LC-H22', dificuldade: 3,
    enunciado: `**Texto I** — “As bibliotecas públicas são, para muitos estudantes, o único lugar onde é possível ler livros sem pagar por eles.”

**Texto II** — “Com o celular, qualquer pessoa pode acessar milhares de obras gratuitas em domínio público.”

Comparando os textos, conclui-se que eles`,
    alternativas: ['defendem o fechamento das bibliotecas.', 'tratam do acesso gratuito à leitura, por meios diferentes, sem que o segundo invalide necessariamente o primeiro.', 'afirmam que o celular substituiu totalmente as bibliotecas.', 'concordam que ler é um hábito caro.', 'criticam as obras em domínio público.'], correta: 1,
    resolucao: `Ambos falam de **acesso gratuito à leitura**: um pelas bibliotecas, outro pelo meio digital. Nenhum afirma que um substitui o outro.`,
    porQue: ['Nenhum texto defende fechar bibliotecas.', 'Correta.', 'Extrapolação: o texto II não diz isso.', 'Ambos falam de acesso gratuito.', 'O texto II valoriza essas obras.'] }),
  q({ id: 'pt-007', topico: 'pt-variacao', aula: 'pt-variacao', habilidade: 'LC-H25', dificuldade: 1,
    enunciado: `Em diferentes regiões do Brasil, a mesma raiz é chamada de “mandioca”, “aipim” ou “macaxeira”.

Esse fato exemplifica a variação linguística`,
    alternativas: ['histórica, pois as palavras mudaram ao longo dos séculos.', 'regional, associada a diferentes áreas geográficas.', 'situacional, ligada ao grau de formalidade.', 'social, típica de grupos profissionais.', 'estilística, exclusiva da linguagem literária.'], correta: 1,
    resolucao: `Nomes diferentes para o mesmo objeto conforme a região: **variação diatópica (regional)**.`,
    porQue: ['O exemplo não trata de mudança no tempo.', 'Correta.', 'Não depende da formalidade.', 'Não se trata de jargão profissional.', 'O fenômeno ocorre no uso cotidiano.'] })
];
