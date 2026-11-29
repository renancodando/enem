// Questões autorais de Literatura — inéditas, no estilo do Enem. RNCWEB
const q = (d) => ({ area: 'linguagens', disciplina: 'literatura', autoral: true, ...d });

export default [
  q({ id: 'li-001', topico: 'li-modernismo', aula: 'li-modernismo', habilidade: 'LC-H15', dificuldade: 2,
    enunciado: `Em 1922, um grupo de artistas apresentou em São Paulo obras que recusavam a métrica rígida, valorizavam a fala cotidiana e buscavam representar temas brasileiros de forma crítica e bem-humorada.

As características descritas correspondem`,
    alternativas: ['ao Parnasianismo, que defendia a “arte pela arte”.', 'à primeira fase do Modernismo, marcada pela ruptura com o academicismo.', 'ao Arcadismo, com seu bucolismo.', 'ao Romantismo indianista.', 'ao Barroco, com seus conflitos religiosos.'], correta: 1,
    resolucao: `A Semana de 1922 inaugura a **primeira fase modernista**: verso livre, linguagem coloquial, humor e nacionalismo crítico.`,
    porQue: ['O Parnasianismo era justamente o alvo da ruptura.', 'Correta.', 'O Arcadismo é do século XVIII.', 'O Romantismo é do século XIX.', 'O Barroco é do século XVII.'] }),
  q({ id: 'li-002', topico: 'li-modernismo', aula: 'li-modernismo', habilidade: 'LC-H17', dificuldade: 2,
    enunciado: `Romances da chamada Geração de 30, como os que retratam famílias de retirantes fugindo da seca, permanecem atuais em debates sobre migração, fome e concentração de terras.

Essa permanência se explica porque essas obras`,
    alternativas: ['abandonaram a realidade social em favor de temas fantásticos.', 'trazem valores e conflitos humanos e sociais que continuam presentes na realidade brasileira.', 'foram escritas em língua estrangeira.', 'tratam apenas de questões individuais e psicológicas, sem relação com a sociedade.', 'defendem a manutenção da desigualdade.'], correta: 1,
    resolucao: `A Geração de 30 produziu romances de **denúncia social**; os problemas que retratam ainda existem, o que torna as obras atuais (H17).`,
    porQue: ['As obras são realistas e sociais.', 'Correta.', 'São obras em português.', 'O foco é social, embora haja densidade psicológica.', 'As obras denunciam a desigualdade.'] })
];
