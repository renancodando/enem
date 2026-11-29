// Mapas mentais de Humanas, Linguagens e Redação. RNCWEB
const n = (rotulo, filhos = [], nota) => ({ rotulo, nota, filhos: filhos.map((f) => (typeof f === 'string' ? { rotulo: f, filhos: [] } : f)) });

export default [
  { id: 'mapa-colonia', titulo: 'Brasil Colônia', disciplina: 'historia', area: 'humanas', aula: 'hi-colonia',
    raiz: n('Brasil Colônia', [
      n('Administração', ['capitanias (1534)', 'Governo-Geral (1549)', 'pacto colonial']),
      n('Açúcar', ['latifúndio', 'monocultura', 'escravidão africana', 'Nordeste']),
      n('Resistência', ['quilombos (Palmares)', 'fugas e revoltas', 'cultura preservada', 'povos indígenas']),
      n('Mineração', ['Minas Gerais', 'quinto e derrama', 'capital no Rio (1763)', 'Inconfidência (1789)'])
    ]) },
  { id: 'mapa-republica', titulo: 'Brasil República: Vargas e ditadura', disciplina: 'historia', area: 'humanas', aula: 'hi-vargas',
    raiz: n('Brasil República', [
      n('Primeira República', ['oligarquias', 'café com leite', 'coronelismo']),
      n('Era Vargas', ['Revolução de 1930', 'CLT (1943)', 'Estado Novo (1937–45)', 'DIP e censura', 'CSN']),
      n('Ditadura (1964–85)', ['golpe civil-militar', 'AI-5 (1968)', 'milagre econômico', 'Anistia (1979)', 'Diretas Já']),
      n('Redemocratização', ['Constituição de 1988', 'SUS', 'direitos sociais'])
    ]) },
  { id: 'mapa-industrial', titulo: 'Revolução Industrial', disciplina: 'historia', area: 'humanas', aula: 'hi-industrial',
    raiz: n('Revolução Industrial', [
      n('Causas', ['capital acumulado', 'cercamentos', 'carvão e ferro', 'burguesia no poder']),
      n('Trabalho', ['fábrica', 'tarefas fragmentadas', 'jornadas longas', 'trabalho infantil']),
      n('Reações', ['ludismo', 'cartismo', 'sindicatos']),
      n('Fases', ['1ª: vapor e têxtil', '2ª: eletricidade e petróleo', '3ª: informática'])
    ]) },
  { id: 'mapa-geografia', titulo: 'Geografia: mapas, clima e cidades', disciplina: 'geografia', area: 'humanas', aula: 'ge-cartografia',
    raiz: n('Geografia', [
      n('Cartografia', ['escala', 'Mercator × Peters', 'latitude e longitude', 'fusos: 15° = 1 h']),
      n('Clima', ['tempo × clima', 'fatores', 'massas de ar', 'climas do Brasil', 'inversão térmica']),
      n('Urbanização', ['êxodo rural', 'metropolização', 'segregação', 'enchentes', 'Estatuto da Cidade'])
    ]) },
  { id: 'mapa-pensadores', titulo: 'Filosofia política e Sociologia', disciplina: 'sociologia', area: 'humanas', aula: 'so-classicos',
    raiz: n('Pensadores', [
      n('Contratualistas', ['Hobbes: soberano forte', 'Locke: direitos naturais', 'Rousseau: vontade geral']),
      n('Durkheim', ['fato social', 'solidariedade', 'anomia']),
      n('Weber', ['ação social', 'tipos de dominação', 'racionalização']),
      n('Marx', ['luta de classes', 'mais-valia', 'alienação', 'ideologia'])
    ]) },
  { id: 'mapa-linguagem', titulo: 'Linguagem e interpretação', disciplina: 'portugues', area: 'linguagens', aula: 'pt-interpretacao',
    raiz: n('Linguagem', [
      n('Interpretação', ['ler o comando', 'gênero e contexto', 'tema e tese', 'extrapolação, redução, contradição']),
      n('Funções', ['referencial', 'emotiva', 'conativa', 'fática', 'metalinguística', 'poética']),
      n('Variação', ['regional', 'social', 'situacional', 'histórica', 'adequação']),
      n('Figuras', ['metáfora', 'metonímia', 'ironia', 'antítese', 'hipérbole'])
    ]) },
  { id: 'mapa-modernismo', titulo: 'Modernismo', disciplina: 'literatura', area: 'linguagens', aula: 'li-modernismo',
    raiz: n('Modernismo', [
      n('1922', ['Semana de Arte Moderna', 'ruptura', 'Antropofagia (1928)']),
      n('1ª fase', ['Mário de Andrade', 'Oswald de Andrade', 'verso livre e humor']),
      n('Geração de 30', ['romance social', 'Graciliano Ramos', 'Rachel de Queiroz', 'Drummond']),
      n('Geração de 45', ['Guimarães Rosa', 'Clarice Lispector', 'João Cabral'])
    ]) },
  { id: 'mapa-redacao', titulo: 'Redação nota alta', disciplina: 'redacao', area: 'redacao', aula: 'rd-estrutura',
    raiz: n('Redação do Enem', [
      n('Estrutura', ['introdução com tese', 'dois desenvolvimentos', 'conclusão com proposta']),
      n('Competências', ['C1 norma', 'C2 tema e repertório', 'C3 argumentação', 'C4 coesão', 'C5 proposta']),
      n('Proposta', ['agente', 'ação', 'meio', 'finalidade', 'detalhamento']),
      n('Nota zero', ['fuga ao tema', 'até 7 linhas', 'outro tipo textual', 'identificação'])
    ]) }
];
