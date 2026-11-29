// Questões autorais de Espanhol — textos e questões inéditos. RNCWEB
const q = (d) => ({ area: 'linguagens', disciplina: 'espanhol', autoral: true, ...d });

export default [
  q({ id: 'es-001', topico: 'es-estrategias', aula: 'es-estrategias', habilidade: 'LC-H5', dificuldade: 1,
    enunciado: `> **Biblioteca abierta los domingos**
> A partir de este mes, la biblioteca del barrio abrirá también los domingos por la tarde. La medida busca atender a estudiantes que trabajan durante la semana y todavía quieren prepararse para los exámenes.

A mudança de horário tem como objetivo`,
    alternativas: ['reduzir os gastos da biblioteca.', 'atender estudantes que trabalham durante a semana.', 'fechar a biblioteca aos sábados.', 'substituir os livros por computadores.', 'impedir o acesso de estudantes.'], correta: 1,
    resolucao: `“Busca atender a estudiantes que trabajan durante la semana” — o objetivo é **atender quem trabalha durante a semana**.`,
    porQue: ['O texto não fala de gastos.', 'Correta.', 'Não há menção a sábados.', 'Não há menção a computadores.', 'A medida amplia o acesso.'] }),
  q({ id: 'es-002', topico: 'es-falsos-amigos', aula: 'es-estrategias', habilidade: 'LC-H7', dificuldade: 2,
    enunciado: `> Después de la cena, mi abuela dijo que el postre estaba exquisito y pidió la receta.

No contexto, a palavra **"exquisito"** indica que a sobremesa estava`,
    alternativas: ['estranha', 'deliciosa', 'fria', 'cara', 'atrasada'], correta: 1,
    resolucao: `“Exquisito” é falso amigo: em espanhol significa **delicioso, refinado**. Por isso a avó pediu a receita.`,
    porQue: ['É o falso cognato com “esquisito” em português.', 'Correta.', 'Não há referência à temperatura.', 'Não há referência ao preço.', 'Não há referência a tempo.'] }),
  q({ id: 'es-003', topico: 'es-falsos-amigos', aula: 'es-estrategias', habilidade: 'LC-H6', dificuldade: 2,
    enunciado: `> El transporte público mejoró en la ciudad. Sin embargo, los barrios periféricos todavía esperan nuevas líneas de autobús.

A expressão **"todavía"** indica que os bairros periféricos`,
    alternativas: ['já receberam as novas linhas.', 'ainda aguardam as novas linhas.', 'nunca terão novas linhas.', 'recusaram as novas linhas.', 'não precisam de ônibus.'], correta: 1,
    resolucao: `“Todavía” significa **ainda**: os bairros ainda esperam as linhas. “Sin embargo” marca a oposição com a melhora geral.`,
    porQue: ['O texto diz que ainda esperam.', 'Correta.', 'O texto não afirma isso.', 'Não há recusa.', 'Eles esperam novas linhas, logo precisam.'] })
];
