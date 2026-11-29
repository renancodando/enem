// Questões autorais de Sociologia — inéditas, no estilo do Enem. RNCWEB
const q = (d) => ({ area: 'humanas', disciplina: 'sociologia', autoral: true, ...d });

export default [
  q({ id: 'so-001', topico: 'so-classicos', aula: 'so-classicos', habilidade: 'CH-H11', dificuldade: 2,
    enunciado: `Ninguém escolhe sozinho a língua que fala, as regras de trânsito ou as convenções de vestimenta de um casamento. Essas maneiras de agir já existiam antes de nós e, quando desrespeitadas, provocam reações do grupo.

Essas características correspondem ao conceito de`,
    alternativas: ['ação social, de Max Weber.', 'fato social, de Émile Durkheim.', 'mais-valia, de Karl Marx.', 'vontade geral, de Rousseau.', 'alienação, de Karl Marx.'], correta: 1,
    resolucao: `Exterioridade, anterioridade e coerção são marcas do **fato social** de Durkheim.`,
    porQue: ['A ação social enfatiza o sentido dado pelo indivíduo.', 'Correta.', 'Mais-valia trata da exploração do trabalho.', 'Vontade geral é conceito de filosofia política.', 'Alienação trata da relação do trabalhador com seu trabalho.'] }),
  q({ id: 'so-002', topico: 'so-classicos', aula: 'so-classicos', habilidade: 'CH-H16', dificuldade: 2,
    enunciado: `Um operário de uma linha de montagem aperta o mesmo parafuso centenas de vezes por dia, sem participar das decisões sobre o produto nem conhecer o resultado final do seu trabalho.

Segundo Karl Marx, essa situação exemplifica a`,
    alternativas: ['solidariedade mecânica.', 'alienação do trabalho.', 'dominação carismática.', 'anomia social.', 'ação afetiva.'], correta: 1,
    resolucao: `Para Marx, o trabalhador que não se reconhece no produto nem controla o processo vive a **alienação do trabalho**.`,
    porQue: ['Conceito de Durkheim para sociedades simples.', 'Correta.', 'Conceito de Weber sobre legitimidade do poder.', 'Conceito de Durkheim sobre ausência de normas.', 'Tipo de ação social em Weber.'] }),
  q({ id: 'so-003', topico: 'so-classicos', aula: 'so-classicos', habilidade: 'CH-H23', dificuldade: 3,
    enunciado: `Em sociedades modernas, a autoridade de um juiz não decorre de sua origem familiar nem de qualidades extraordinárias, mas de regras impessoais, concursos e leis que definem suas atribuições.

Na tipologia de Max Weber, essa forma de autoridade é a dominação`,
    alternativas: ['tradicional.', 'carismática.', 'legal-racional.', 'patriarcal.', 'religiosa.'], correta: 2,
    resolucao: `Autoridade baseada em regras impessoais e burocracia é a **dominação legal-racional**.`,
    porQue: ['A tradicional se baseia no costume e na linhagem.', 'A carismática depende de qualidades pessoais extraordinárias.', 'Correta.', 'Patriarcal é uma forma de dominação tradicional.', 'Não é um dos tipos puros da tipologia weberiana.'] })
];
