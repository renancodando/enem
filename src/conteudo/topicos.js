// Objetos de conhecimento por disciplina, na ordem pedagógica sugerida (do básico ao avançado). RNCWEB
// h = habilidades da Matriz de Referência mais associadas ao tópico
const t = (id, nome, h = [], base = false) => ({ id, nome, h, base });

export const TOPICOS = {
  matematica: [
    t('mt-operacoes', 'Operações básicas e expressões numéricas', ['MT-H1', 'MT-H3'], true),
    t('mt-fracoes', 'Frações, decimais e números racionais', ['MT-H1', 'MT-H3'], true),
    t('mt-potencias', 'Potências, raízes e notação científica', ['MT-H1', 'MT-H3']),
    t('mt-mmc-mdc', 'Múltiplos, divisores, MMC e MDC', ['MT-H2', 'MT-H3']),
    t('mt-razao-proporcao', 'Razão, proporção e regra de três', ['MT-H15', 'MT-H16']),
    t('mt-porcentagem', 'Porcentagem e variação percentual', ['MT-H1', 'MT-H3', 'MT-H4']),
    t('mt-financeira', 'Matemática financeira: juros simples e compostos', ['MT-H3', 'MT-H5', 'MT-H21']),
    t('mt-grandezas', 'Grandezas, unidades de medida e conversões', ['MT-H10', 'MT-H12']),
    t('mt-escalas', 'Escalas, mapas e plantas', ['MT-H11']),
    t('mt-conjuntos', 'Conjuntos e diagramas de Venn', ['MT-H2']),
    t('mt-equacoes', 'Equações e inequações do 1º grau', ['MT-H19', 'MT-H21']),
    t('mt-sistemas', 'Sistemas de equações', ['MT-H19', 'MT-H21']),
    t('mt-funcao-afim', 'Funções e gráficos: função afim', ['MT-H19', 'MT-H20', 'MT-H21']),
    t('mt-funcao-quadratica', 'Função quadrática', ['MT-H19', 'MT-H20', 'MT-H21']),
    t('mt-exponencial-log', 'Função exponencial e logaritmos', ['MT-H19', 'MT-H21']),
    t('mt-progressoes', 'Progressões aritméticas e geométricas', ['MT-H2', 'MT-H21']),
    t('mt-geometria-plana', 'Geometria plana: áreas e perímetros', ['MT-H7', 'MT-H8', 'MT-H12']),
    t('mt-semelhanca', 'Semelhança de triângulos e Teorema de Pitágoras', ['MT-H8', 'MT-H9']),
    t('mt-trigonometria', 'Trigonometria no triângulo retângulo e no ciclo', ['MT-H8', 'MT-H21']),
    t('mt-geometria-espacial', 'Geometria espacial: volumes e planificações', ['MT-H6', 'MT-H7', 'MT-H14']),
    t('mt-geometria-analitica', 'Geometria analítica: ponto, reta e circunferência', ['MT-H6', 'MT-H22']),
    t('mt-graficos-tabelas', 'Leitura de gráficos e tabelas', ['MT-H24', 'MT-H25', 'MT-H26']),
    t('mt-estatistica', 'Estatística: média, mediana, moda e dispersão', ['MT-H27', 'MT-H28']),
    t('mt-combinatoria', 'Análise combinatória e princípio fundamental da contagem', ['MT-H2', 'MT-H28']),
    t('mt-probabilidade', 'Probabilidade', ['MT-H28', 'MT-H29', 'MT-H30'])
  ],
  fisica: [
    t('fi-grandezas', 'Grandezas físicas, unidades e ordem de grandeza', ['CN-H17'], true),
    t('fi-cinematica', 'Cinemática: velocidade, aceleração, MU e MUV', ['CN-H20']),
    t('fi-dinamica', 'Dinâmica: leis de Newton e forças', ['CN-H20']),
    t('fi-estatica', 'Estática e equilíbrio, alavancas', ['CN-H20']),
    t('fi-gravitacao', 'Gravitação universal e movimento de satélites', ['CN-H20']),
    t('fi-energia', 'Trabalho, energia mecânica e potência', ['CN-H20', 'CN-H23']),
    t('fi-quantidade-movimento', 'Impulso e quantidade de movimento', ['CN-H20']),
    t('fi-hidrostatica', 'Hidrostática: pressão, empuxo e Stevin', ['CN-H20', 'CN-H21']),
    t('fi-hidrodinamica', 'Hidrodinâmica: vazão e continuidade', ['CN-H20']),
    t('fi-termologia', 'Termologia: temperatura, calor e dilatação', ['CN-H21']),
    t('fi-termodinamica', 'Termodinâmica e máquinas térmicas', ['CN-H21', 'CN-H23']),
    t('fi-optica', 'Óptica geométrica: reflexão, refração e lentes', ['CN-H1', 'CN-H22']),
    t('fi-ondulatoria', 'Ondulatória: características e fenômenos', ['CN-H1']),
    t('fi-acustica', 'Acústica: som, intensidade e efeito Doppler', ['CN-H1']),
    t('fi-eletrostatica', 'Eletrostática: carga, campo e potencial', ['CN-H21']),
    t('fi-eletrodinamica', 'Eletrodinâmica: corrente, resistência, potência e consumo', ['CN-H5', 'CN-H6', 'CN-H21']),
    t('fi-eletromagnetismo', 'Eletromagnetismo e indução', ['CN-H21', 'CN-H23']),
    t('fi-moderna', 'Física moderna: efeito fotoelétrico, radiação e relatividade', ['CN-H22'])
  ],
  quimica: [
    t('qu-materia', 'Matéria, estados físicos e separação de misturas', ['CN-H24', 'CN-H25'], true),
    t('qu-atomo', 'Estrutura atômica e modelos atômicos', ['CN-H24']),
    t('qu-tabela-periodica', 'Tabela periódica e propriedades periódicas', ['CN-H24']),
    t('qu-ligacoes', 'Ligações químicas e geometria molecular', ['CN-H24']),
    t('qu-interacoes', 'Polaridade e forças intermoleculares', ['CN-H24', 'CN-H25']),
    t('qu-inorganicas', 'Funções inorgânicas: ácidos, bases, sais e óxidos', ['CN-H24', 'CN-H27']),
    t('qu-reacoes', 'Reações químicas e balanceamento', ['CN-H24']),
    t('qu-estequiometria', 'Mol, massa molar e estequiometria', ['CN-H25', 'CN-H17']),
    t('qu-solucoes', 'Soluções: concentração e diluição', ['CN-H25', 'CN-H7']),
    t('qu-coligativas', 'Propriedades coligativas', ['CN-H25']),
    t('qu-termoquimica', 'Termoquímica: entalpia e combustíveis', ['CN-H26']),
    t('qu-cinetica', 'Cinética química', ['CN-H25']),
    t('qu-equilibrio', 'Equilíbrio químico, pH e pOH', ['CN-H25', 'CN-H27']),
    t('qu-eletroquimica', 'Eletroquímica: pilhas e eletrólise', ['CN-H26']),
    t('qu-organica-base', 'Química orgânica: cadeias e funções', ['CN-H24']),
    t('qu-organica-reacoes', 'Reações orgânicas, isomeria e polímeros', ['CN-H24', 'CN-H25']),
    t('qu-radioatividade', 'Radioatividade e energia nuclear', ['CN-H22', 'CN-H26']),
    t('qu-ambiental', 'Química ambiental: chuva ácida, efeito estufa e tratamento de água', ['CN-H10', 'CN-H27'])
  ],
  biologia: [
    t('bi-bioquimica', 'Bioquímica: água, sais, carboidratos, lipídios e proteínas', ['CN-H14'], true),
    t('bi-citologia', 'Citologia: célula, membrana e organelas', ['CN-H14', 'CN-H15']),
    t('bi-metabolismo', 'Metabolismo energético: respiração e fotossíntese', ['CN-H9', 'CN-H14']),
    t('bi-acidos-nucleicos', 'DNA, RNA e síntese de proteínas', ['CN-H13']),
    t('bi-divisao', 'Divisão celular: mitose e meiose', ['CN-H13']),
    t('bi-genetica', 'Genética: leis de Mendel e heredogramas', ['CN-H13']),
    t('bi-biotecnologia', 'Biotecnologia e engenharia genética', ['CN-H11', 'CN-H29']),
    t('bi-evolucao', 'Evolução: Darwin, seleção natural e especiação', ['CN-H16']),
    t('bi-ecologia', 'Ecologia: cadeias alimentares, populações e relações', ['CN-H9', 'CN-H12']),
    t('bi-ciclos', 'Ciclos biogeoquímicos', ['CN-H9']),
    t('bi-biomas', 'Biomas brasileiros e conservação', ['CN-H4', 'CN-H28']),
    t('bi-botanica', 'Botânica: grupos vegetais e fisiologia', ['CN-H28']),
    t('bi-zoologia', 'Zoologia: grupos animais e adaptações', ['CN-H16', 'CN-H28']),
    t('bi-microbiologia', 'Vírus, bactérias, protozoários e fungos', ['CN-H14', 'CN-H30']),
    t('bi-imunologia', 'Imunologia e vacinas', ['CN-H14', 'CN-H30']),
    t('bi-parasitologia', 'Parasitoses e saúde pública', ['CN-H30']),
    t('bi-fisiologia', 'Fisiologia humana: sistemas do corpo', ['CN-H14']),
    t('bi-reproducao', 'Reprodução, embriologia e métodos contraceptivos', ['CN-H13', 'CN-H14']),
    t('bi-ambiente', 'Impactos ambientais e sustentabilidade', ['CN-H10', 'CN-H12', 'CN-H30'])
  ],
  historia: [
    t('hi-antiga', 'Antiguidade: Grécia, Roma e sociedades antigas', ['CH-H1', 'CH-H23']),
    t('hi-medieval', 'Idade Média: feudalismo, Igreja e Islã', ['CH-H11', 'CH-H15']),
    t('hi-moderna', 'Idade Moderna: Renascimento, Reformas e absolutismo', ['CH-H3', 'CH-H23']),
    t('hi-africa', 'Áfricas: reinos, diáspora e escravidão atlântica', ['CH-H1', 'CH-H5']),
    t('hi-indigenas', 'Povos indígenas: história, resistência e direitos', ['CH-H1', 'CH-H22']),
    t('hi-colonia', 'Brasil Colônia: economia açucareira, mineração e sociedade', ['CH-H11', 'CH-H18']),
    t('hi-iluminismo', 'Iluminismo e revoluções burguesas', ['CH-H13', 'CH-H23']),
    t('hi-industrial', 'Revolução Industrial e mundo do trabalho', ['CH-H16', 'CH-H18']),
    t('hi-independencia', 'Independência do Brasil e Primeiro Reinado', ['CH-H13']),
    t('hi-imperio', 'Período Regencial e Segundo Reinado', ['CH-H13', 'CH-H22']),
    t('hi-abolicao', 'Abolição e pós-abolição', ['CH-H22', 'CH-H25']),
    t('hi-republica-velha', 'Primeira República: oligarquias e revoltas', ['CH-H13', 'CH-H24']),
    t('hi-imperialismo', 'Imperialismo e Primeira Guerra Mundial', ['CH-H7']),
    t('hi-entreguerras', 'Revolução Russa, crise de 1929 e totalitarismos', ['CH-H7', 'CH-H23']),
    t('hi-vargas', 'Era Vargas', ['CH-H22', 'CH-H24']),
    t('hi-segunda-guerra', 'Segunda Guerra Mundial', ['CH-H7', 'CH-H15']),
    t('hi-guerra-fria', 'Guerra Fria e descolonização', ['CH-H7', 'CH-H9']),
    t('hi-republica-populista', 'República de 1946 a 1964', ['CH-H24']),
    t('hi-ditadura', 'Ditadura civil-militar no Brasil', ['CH-H13', 'CH-H22', 'CH-H24']),
    t('hi-redemocratizacao', 'Redemocratização e Constituição de 1988', ['CH-H22', 'CH-H24']),
    t('hi-movimentos-sociais', 'Movimentos sociais e cidadania', ['CH-H10', 'CH-H13', 'CH-H25'])
  ],
  geografia: [
    t('ge-cartografia', 'Cartografia: escalas, projeções, coordenadas e fusos', ['CH-H6']),
    t('ge-geologia', 'Estrutura geológica, relevo e solos', ['CH-H26', 'CH-H29']),
    t('ge-hidrografia', 'Hidrografia e recursos hídricos', ['CH-H29', 'CH-H30']),
    t('ge-climatologia', 'Climatologia: fatores, massas de ar e climas do Brasil', ['CH-H26', 'CH-H27']),
    t('ge-biomas', 'Biomas e domínios morfoclimáticos', ['CH-H27', 'CH-H30']),
    t('ge-populacao', 'População: demografia, migrações e transição demográfica', ['CH-H8']),
    t('ge-urbanizacao', 'Urbanização e problemas urbanos', ['CH-H19', 'CH-H27']),
    t('ge-industrializacao', 'Industrialização e espaço industrial', ['CH-H17', 'CH-H18']),
    t('ge-agricultura', 'Agropecuária e questão agrária', ['CH-H19', 'CH-H28']),
    t('ge-energia', 'Fontes de energia e matriz energética', ['CH-H28', 'CH-H29']),
    t('ge-globalizacao', 'Globalização, blocos econômicos e fluxos', ['CH-H9', 'CH-H17']),
    t('ge-geopolitica', 'Geopolítica e conflitos contemporâneos', ['CH-H7', 'CH-H9']),
    t('ge-ambiental', 'Questões ambientais e sustentabilidade', ['CH-H27', 'CH-H30'])
  ],
  filosofia: [
    t('fl-introducao', 'O que é filosofia e o nascimento do pensamento racional', ['CH-H1']),
    t('fl-antiga', 'Filosofia antiga: pré-socráticos, Sócrates, Platão e Aristóteles', ['CH-H1', 'CH-H23']),
    t('fl-medieval', 'Filosofia medieval: fé e razão', ['CH-H23']),
    t('fl-moderna', 'Filosofia moderna: racionalismo e empirismo', ['CH-H23']),
    t('fl-politica', 'Filosofia política: contratualistas e Estado', ['CH-H23', 'CH-H24']),
    t('fl-etica', 'Ética e moral: Aristóteles, Kant e utilitarismo', ['CH-H23']),
    t('fl-contemporanea', 'Filosofia contemporânea: Nietzsche, existencialismo e Escola de Frankfurt', ['CH-H23']),
    t('fl-logica', 'Lógica e argumentação', ['CH-H14']),
    t('fl-estetica', 'Estética e filosofia da arte', ['CH-H5'])
  ],
  sociologia: [
    t('so-introducao', 'Sociologia como ciência e os clássicos', ['CH-H11']),
    t('so-classicos', 'Durkheim, Weber e Marx', ['CH-H11', 'CH-H23']),
    t('so-cultura', 'Cultura, identidade e diversidade', ['CH-H1', 'CH-H5']),
    t('so-trabalho', 'Trabalho e sociedade: fordismo, toyotismo e precarização', ['CH-H16', 'CH-H20']),
    t('so-desigualdade', 'Desigualdade social, estratificação e racismo', ['CH-H25']),
    t('so-cidadania', 'Cidadania, democracia e direitos humanos', ['CH-H22', 'CH-H24']),
    t('so-movimentos', 'Movimentos sociais e participação política', ['CH-H10', 'CH-H13']),
    t('so-poder', 'Poder, Estado e instituições', ['CH-H12', 'CH-H23']),
    t('so-midia', 'Meios de comunicação, indústria cultural e redes', ['CH-H21'])
  ],
  portugues: [
    t('pt-interpretacao', 'Interpretação e compreensão textual', ['LC-H18', 'LC-H22']),
    t('pt-generos', 'Gêneros e tipos textuais', ['LC-H18', 'LC-H21']),
    t('pt-funcoes', 'Funções da linguagem', ['LC-H19']),
    t('pt-figuras', 'Figuras de linguagem', ['LC-H18', 'LC-H24']),
    t('pt-variacao', 'Variação linguística e preconceito linguístico', ['LC-H25', 'LC-H26']),
    t('pt-semantica', 'Semântica: sinonímia, polissemia, denotação e conotação', ['LC-H18']),
    t('pt-coesao', 'Coesão e coerência', ['LC-H18']),
    t('pt-morfologia', 'Morfologia: classes de palavras em contexto', ['LC-H27']),
    t('pt-sintaxe', 'Sintaxe: termos da oração e período composto', ['LC-H27']),
    t('pt-pontuacao', 'Pontuação, concordância e regência em contexto', ['LC-H27']),
    t('pt-argumentacao', 'Estratégias argumentativas e intencionalidade', ['LC-H23', 'LC-H24'])
  ],
  literatura: [
    t('li-conceitos', 'Texto literário, gêneros literários e versificação', ['LC-H16']),
    t('li-quinhentismo-barroco', 'Quinhentismo e Barroco', ['LC-H15']),
    t('li-arcadismo', 'Arcadismo', ['LC-H15']),
    t('li-romantismo', 'Romantismo', ['LC-H15', 'LC-H17']),
    t('li-realismo', 'Realismo, Naturalismo e Parnasianismo', ['LC-H15', 'LC-H17']),
    t('li-simbolismo-pre', 'Simbolismo e Pré-Modernismo', ['LC-H15']),
    t('li-modernismo', 'Modernismo brasileiro', ['LC-H15', 'LC-H16', 'LC-H17']),
    t('li-contemporanea', 'Literatura contemporânea e vozes plurais', ['LC-H15', 'LC-H17'])
  ],
  ingles: [
    t('in-estrategias', 'Estratégias de leitura em inglês', ['LC-H5', 'LC-H6']),
    t('in-generos', 'Gêneros textuais em língua inglesa', ['LC-H7', 'LC-H8'])
  ],
  espanhol: [
    t('es-estrategias', 'Estratégias de leitura em espanhol', ['LC-H5', 'LC-H6']),
    t('es-falsos-amigos', 'Falsos cognatos (heterosemánticos) e marcadores', ['LC-H5', 'LC-H7'])
  ],
  artes: [
    t('ar-historia', 'História da arte e movimentos artísticos', ['LC-H12', 'LC-H13']),
    t('ar-brasileira', 'Arte brasileira, cultura popular e patrimônio', ['LC-H14']),
    t('ar-contemporanea', 'Arte contemporânea, performance e linguagens híbridas', ['LC-H12'])
  ],
  'educacao-fisica': [
    t('ef-corpo', 'Corpo, saúde, práticas corporais e padrões de beleza', ['LC-H9', 'LC-H10', 'LC-H11'])
  ],
  tic: [
    t('ti-tecnologias', 'Tecnologias da informação e comunicação', ['LC-H1', 'LC-H28', 'LC-H29', 'LC-H30'])
  ],
  redacao: [
    t('rd-estrutura', 'Estrutura do texto dissertativo-argumentativo'),
    t('rd-competencias', 'As cinco competências da redação'),
    t('rd-introducao', 'Introdução: contextualização e tese'),
    t('rd-desenvolvimento', 'Desenvolvimento: argumentação e repertório'),
    t('rd-conclusao', 'Conclusão e proposta de intervenção'),
    t('rd-coesao', 'Coesão e conectivos'),
    t('rd-repertorio', 'Repertório sociocultural legitimado'),
    t('rd-nota-zero', 'Situações que zeram a redação')
  ]
};

export const topicoPorId = (() => {
  let mapa = null;
  return (id) => {
    if (!mapa) {
      mapa = new Map();
      for (const [disciplina, lista] of Object.entries(TOPICOS)) for (const tp of lista) mapa.set(tp.id, { ...tp, disciplina });
    }
    return mapa.get(id);
  };
})();

export const totalTopicos = () => Object.values(TOPICOS).reduce((s, l) => s + l.length, 0);
