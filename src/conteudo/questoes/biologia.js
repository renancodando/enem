// Questões autorais de Biologia — inéditas, no estilo do Enem. RNCWEB
const q = (d) => ({ area: 'natureza', disciplina: 'biologia', autoral: true, ...d });

export default [
  q({ id: 'bi-001', topico: 'bi-ecologia', aula: 'bi-ecologia', habilidade: 'CN-H10', dificuldade: 2,
    enunciado: `Em rios próximos a áreas de garimpo, pesquisadores encontraram mercúrio em concentrações baixas na água, maiores em peixes herbívoros e ainda maiores em peixes carnívoros, como o tucunaré. Populações ribeirinhas que consomem muito peixe apresentaram níveis elevados do metal.

Esse padrão de concentração é explicado pela`,
    alternativas: ['eutrofização, causada pelo excesso de nutrientes.', 'biomagnificação, acúmulo de substâncias não biodegradáveis ao longo da cadeia alimentar.', 'decomposição do mercúrio pelas bactérias.', 'fotossíntese das algas, que produz mercúrio.', 'competição entre peixes herbívoros e carnívoros.'], correta: 1,
    resolucao: `O mercúrio não é eliminado facilmente e se acumula nos tecidos; a cada nível trófico, os consumidores ingerem muitos organismos contaminados, e a concentração aumenta: **biomagnificação**.`,
    porQue: ['Eutrofização envolve excesso de nutrientes, não metais pesados.', 'Correta.', 'Bactérias não eliminam o mercúrio dessa forma; o problema é o acúmulo.', 'Algas não produzem mercúrio.', 'A competição não explica o aumento de concentração ao longo da cadeia.'] }),
  q({ id: 'bi-002', topico: 'bi-ecologia', aula: 'bi-ecologia', habilidade: 'CN-H9', dificuldade: 1,
    enunciado: `Em uma pirâmide de energia, a quantidade de energia disponível diminui do primeiro nível (produtores) para os níveis superiores.

Essa diminuição ocorre principalmente porque`,
    alternativas: ['os consumidores produzem energia pela fotossíntese.', 'parte da energia de cada nível é usada no metabolismo e dissipada como calor.', 'os decompositores devolvem toda a energia aos produtores.', 'a energia circula de forma cíclica no ecossistema.', 'os produtores consomem energia dos consumidores.'], correta: 1,
    resolucao: `Cada nível gasta energia na respiração celular, movimento e manutenção do corpo; parte é perdida como calor. Só uma fração (cerca de 10%) fica disponível para o nível seguinte.`,
    porQue: ['Consumidores não fazem fotossíntese.', 'Correta.', 'A energia não é devolvida: ela flui num só sentido.', 'Quem circula é a matéria, não a energia.', 'O fluxo é dos produtores para os consumidores.'] }),
  q({ id: 'bi-003', topico: 'bi-ecologia', aula: 'bi-ecologia', habilidade: 'CN-H12', dificuldade: 2,
    enunciado: `Para controlar uma praga de lagartas em uma plantação, agricultores soltaram vespas que depositam ovos dentro das lagartas; as larvas da vespa se desenvolvem alimentando-se delas.

A relação ecológica utilizada e uma vantagem dessa estratégia são, respectivamente,`,
    alternativas: ['mutualismo; aumento do uso de agrotóxicos.', 'parasitismo (parasitoidismo); redução do uso de agrotóxicos.', 'comensalismo; eliminação de todas as espécies da área.', 'competição; aumento da biomagnificação.', 'protocooperação; contaminação do lençol freático.'], correta: 1,
    resolucao: `A vespa se beneficia e a lagarta é prejudicada: **parasitismo** (no caso, parasitoidismo, pois o hospedeiro morre). É um **controle biológico**, que reduz a necessidade de agrotóxicos.`,
    porQue: ['Não há benefício para a lagarta, e a estratégia reduz agrotóxicos.', 'Correta.', 'A lagarta é prejudicada, e o controle biológico é seletivo.', 'Não é competição, e reduz (não aumenta) contaminantes.', 'A lagarta é prejudicada, e a estratégia não contamina o lençol.'] }),
  q({ id: 'bi-004', topico: 'bi-genetica', aula: 'bi-genetica', habilidade: 'CN-H13', dificuldade: 2,
    enunciado: `Um casal, ambos sem a condição, tem um filho com fibrose cística, doença de herança autossômica recessiva.

A probabilidade de o próximo filho desse casal também ter fibrose cística é de`,
    alternativas: ['0%', '25%', '50%', '75%', '100%'], correta: 1,
    resolucao: `Pais não afetados com filho afetado → ambos são **Aa**. Aa × Aa → 1/4 aa = **25%** em cada gestação (eventos independentes).`,
    porQue: ['Os pais são portadores; o risco existe.', 'Correta.', 'Seria Aa × aa.', 'É a chance de o filho NÃO ter a doença.', 'Só aconteceria se ambos fossem aa.'] }),
  q({ id: 'bi-005', topico: 'bi-genetica', aula: 'bi-genetica', habilidade: 'CN-H13', dificuldade: 3,
    enunciado: `O daltonismo mais comum é condicionado por um alelo recessivo localizado no cromossomo X. Uma mulher de visão normal, cujo pai era daltônico, casa-se com um homem de visão normal.

A probabilidade de o casal ter um filho homem daltônico, considerando todos os filhos possíveis, é`,
    alternativas: ['0%', '12,5%', '25%', '50%', '100%'], correta: 2,
    resolucao: `A mulher recebeu o X^{d} do pai: ela é X^{D}X^{d}. O homem é X^{D}Y. Filhos possíveis: X^{D}X^{D}, X^{D}X^{d}, X^{D}Y, X^{d}Y. O menino daltônico (X^{d}Y) é **1 em 4 = 25%**.`,
    porQue: ['A mulher é portadora; o risco existe.', 'Multiplicou indevidamente por mais 1/2.', 'Correta.', 'É a probabilidade entre os filhos homens apenas, não entre todos os filhos.', 'Nem todos os filhos herdam o alelo.'] }),
  q({ id: 'bi-006', topico: 'bi-citologia', aula: 'bi-citologia', habilidade: 'CN-H14', dificuldade: 1,
    enunciado: `Desde a Antiguidade, salgar carnes e peixes é uma técnica de conservação de alimentos.

O sal ajuda a conservar o alimento porque`,
    alternativas: ['mata os microrganismos por aquecimento.', 'provoca a saída de água das células dos microrganismos por osmose, dificultando sua proliferação.', 'fornece nutrientes que os microrganismos não conseguem usar.', 'aumenta a quantidade de água disponível no alimento.', 'transforma as proteínas em carboidratos.'], correta: 1,
    resolucao: `O meio muito concentrado em sal faz a água sair das células dos microrganismos por **osmose**; sem água, eles não se multiplicam.`,
    porQue: ['Sal não aquece o alimento.', 'Correta.', 'Não é essa a explicação.', 'O sal reduz a água disponível.', 'Não ocorre essa transformação.'] }),
  q({ id: 'bi-007', topico: 'bi-citologia', aula: 'bi-citologia', habilidade: 'CN-H14', dificuldade: 2,
    enunciado: `Células do músculo cardíaco trabalham sem parar e consomem muita energia.

Espera-se que essas células apresentem grande quantidade de`,
    alternativas: ['cloroplastos', 'mitocôndrias', 'lisossomos vazios', 'paredes celulares', 'vacúolos de reserva de água'], correta: 1,
    resolucao: `A energia (ATP) é produzida na respiração celular, que ocorre principalmente nas **mitocôndrias**.`,
    porQue: ['Células animais não têm cloroplastos.', 'Correta.', 'Lisossomos fazem digestão, não produzem energia.', 'Células animais não têm parede celular.', 'Não é a demanda principal dessas células.'] }),
  q({ id: 'bi-008', topico: 'bi-imunologia', aula: 'bi-imunologia', habilidade: 'CN-H30', dificuldade: 1,
    enunciado: `Uma pessoa foi mordida por um cão de origem desconhecida, e o médico avaliou risco de raiva. Além de iniciar a vacinação, em alguns casos indica-se a aplicação de soro antirrábico.

O soro é indicado nessas situações porque`,
    alternativas: ['estimula a produção de memória imunológica duradoura.', 'contém anticorpos prontos que agem imediatamente.', 'contém o vírus atenuado.', 'substitui a necessidade de vacinação no futuro.', 'é um antibiótico de amplo espectro.'], correta: 1,
    resolucao: `O soro confere **imunização passiva**: anticorpos prontos, de ação imediata, enquanto a vacina (imunização ativa) ainda está induzindo a resposta do organismo.`,
    porQue: ['Memória duradoura é característica da vacina.', 'Correta.', 'Quem contém antígeno (vírus inativado) é a vacina.', 'O soro tem efeito temporário.', 'Raiva é causada por vírus; antibiótico não age.'] }),
  q({ id: 'bi-009', topico: 'bi-imunologia', aula: 'bi-imunologia', habilidade: 'CN-H30', dificuldade: 2,
    enunciado: `Autoridades de saúde alertam que, quando a cobertura vacinal de uma população cai abaixo de certo patamar, doenças antes controladas, como o sarampo, podem voltar a causar surtos, atingindo inclusive bebês que ainda não têm idade para tomar a vacina.

Esse alerta se baseia no conceito de`,
    alternativas: ['seleção natural dos vírus.', 'imunidade coletiva (de rebanho).', 'imunização passiva natural.', 'resistência a antibióticos.', 'mutação induzida pela vacina.'], correta: 1,
    resolucao: `Com muitas pessoas imunes, o vírus encontra poucos hospedeiros e circula pouco, protegendo indiretamente quem não pode se vacinar: **imunidade coletiva**. Com a cobertura baixa, essa proteção se perde.`,
    porQue: ['O alerta não trata de evolução viral.', 'Correta.', 'Imunização passiva natural ocorre pela mãe (placenta, leite), não explica o alerta.', 'Sarampo é causado por vírus, e o tema não é antibiótico.', 'Vacinas não induzem mutações nos vírus em circulação.'] })
];
