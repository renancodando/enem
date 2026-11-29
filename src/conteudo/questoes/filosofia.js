// Questões autorais de Filosofia — inéditas, no estilo do Enem. RNCWEB
const q = (d) => ({ area: 'humanas', disciplina: 'filosofia', autoral: true, ...d });

export default [
  q({ id: 'fl-001', topico: 'fl-politica', aula: 'fl-politica', habilidade: 'CH-H23', dificuldade: 2,
    enunciado: `“Durante o tempo em que os homens vivem sem um poder comum capaz de mantê-los a todos em respeito, eles se encontram naquela condição a que se chama guerra; e uma guerra que é de todos contra todos.”

A passagem, de um pensador do século XVII, fundamenta a defesa de`,
    alternativas: ['um Estado forte, ao qual os indivíduos cedem liberdade em troca de segurança.', 'a abolição completa de qualquer forma de governo.', 'a soberania da vontade geral exercida diretamente pelo povo.', 'o direito de resistência contra qualquer governante.', 'a separação dos poderes em Executivo, Legislativo e Judiciário.'], correta: 0,
    resolucao: `A ideia de “guerra de todos contra todos” é de **Hobbes**, que defendia um soberano forte para garantir segurança e paz.`,
    porQue: ['Correta.', 'Hobbes defende justamente um poder comum.', 'É a proposta de Rousseau.', 'O direito de resistência é associado a Locke.', 'A separação dos poderes é de Montesquieu.'] }),
  q({ id: 'fl-002', topico: 'fl-politica', aula: 'fl-politica', habilidade: 'CH-H24', dificuldade: 2,
    enunciado: `Para um filósofo inglês do século XVII, os indivíduos possuem direitos naturais à vida, à liberdade e à propriedade. Se o governo violar esses direitos, o povo pode resistir e substituí-lo.

Essa concepção influenciou`,
    alternativas: ['o absolutismo monárquico europeu.', 'as revoluções liberais e as declarações de direitos dos séculos XVII e XVIII.', 'o feudalismo medieval.', 'as teocracias da Antiguidade.', 'o totalitarismo do século XX.'], correta: 1,
    resolucao: `A teoria de **Locke** (direitos naturais e governo limitado) influenciou as **revoluções liberais** e as declarações de direitos, como a dos EUA e a francesa.`,
    porQue: ['Locke se opõe ao absolutismo.', 'Correta.', 'O feudalismo é anterior e não se baseia em direitos naturais individuais.', 'Teocracias legitimam o poder pela religião.', 'O totalitarismo nega direitos individuais.'] })
];
