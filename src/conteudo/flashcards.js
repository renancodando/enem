// Baralhos avulsos por disciplina (os cartões das aulas são somados automaticamente). RNCWEB
const b = (id, titulo, disciplina, cartoes) => ({ id, titulo, disciplina, cartoes: cartoes.map(([frente, verso]) => ({ frente, verso })) });

export default [
  b('hi-essencial', 'História do Brasil essencial', 'historia', [
    ['O que foi o Poder Moderador?', 'Quarto poder previsto na Constituição de 1824, exclusivo do imperador, que podia intervir nos demais poderes.'],
    ['Lei Eusébio de Queirós (1850)', 'Proibiu o tráfico atlântico de pessoas escravizadas para o Brasil.'],
    ['Lei de Terras (1850)', 'Terras devolutas só poderiam ser obtidas por compra — dificultou o acesso à terra para pobres e libertos.'],
    ['Lei do Ventre Livre (1871)', 'Declarou livres os filhos de mulheres escravizadas nascidos a partir dela, com várias restrições na prática.'],
    ['Lei dos Sexagenários (1885)', 'Libertava escravizados com 60 anos ou mais, mediante condições — efeito prático muito limitado.'],
    ['Política do café com leite', 'Alternância informal de poder entre as oligarquias de São Paulo e Minas Gerais na Primeira República.'],
    ['Coronelismo e voto de cabresto', 'Controle do voto pelos chefes locais (coronéis) na Primeira República, quando o voto não era secreto.'],
    ['Revolução de 1930', 'Movimento que levou Getúlio Vargas ao poder e encerrou a Primeira República.'],
    ['Estado Novo (1937–1945)', 'Ditadura de Vargas: Congresso fechado, censura (DIP), centralização e legislação trabalhista.'],
    ['AI-5 (1968)', 'Ato Institucional que endureceu a ditadura: fechou o Congresso, suspendeu o habeas corpus para crimes políticos e ampliou a censura.'],
    ['Diretas Já (1983–1984)', 'Campanha popular por eleições diretas para presidente; a emenda Dante de Oliveira foi rejeitada.'],
    ['Constituição de 1988', 'Chamada “Cidadã”: ampliou direitos sociais, criou o SUS e tornou o racismo crime inafiançável e imprescritível.']
  ]),
  b('hi-geral', 'História geral essencial', 'historia', [
    ['Mercantilismo', 'Práticas econômicas dos Estados modernos: metalismo, balança comercial favorável, protecionismo e exclusivo colonial.'],
    ['Iluminismo: ideia central', 'Uso da razão contra o absolutismo e os privilégios; defesa de liberdade, igualdade jurídica e separação de poderes.'],
    ['Montesquieu', 'Propôs a separação dos poderes em Executivo, Legislativo e Judiciário.'],
    ['Revolução Francesa (1789)', 'Fim do Antigo Regime na França; Declaração dos Direitos do Homem e do Cidadão.'],
    ['Primeira Revolução Industrial', 'Inglaterra, século XVIII: máquina a vapor, indústria têxtil, carvão e trabalho fabril assalariado.'],
    ['Imperialismo do século XIX', 'Partilha da África e da Ásia por potências industriais em busca de mercados, matérias-primas e áreas de investimento.'],
    ['Crise de 1929', 'Quebra da Bolsa de Nova York; superprodução e especulação levaram à Grande Depressão.'],
    ['Guerra Fria', 'Disputa entre EUA (capitalismo) e URSS (socialismo) de 1947 a 1991, sem confronto direto entre as duas potências.']
  ]),
  b('ge-essencial', 'Geografia essencial', 'geografia', [
    ['Escala 1:50.000 — quanto vale 1 cm?', '50.000 cm = 500 m no terreno.'],
    ['Mapa de escala grande × pequena', 'Escala grande (denominador menor) mostra mais detalhes de uma área menor.'],
    ['Quantos graus de longitude tem cada fuso?', '15° (360° ÷ 24 horas).'],
    ['Andando para leste, a hora…', 'Aumenta (o Sol nasce antes a leste).'],
    ['Clima semiárido brasileiro', 'Chuvas escassas e irregulares, concentradas em poucos meses; predomina no Sertão nordestino (Caatinga).'],
    ['Massa Equatorial continental (mEc)', 'Quente e úmida, forma-se na Amazônia e leva chuvas ao interior no verão.'],
    ['Transição demográfica', 'Queda da mortalidade seguida da queda da natalidade, levando ao envelhecimento da população.'],
    ['Metropolização', 'Crescimento de grandes cidades que se integram a municípios vizinhos, formando regiões metropolitanas.'],
    ['Matriz elétrica brasileira', 'Majoritariamente renovável, com grande peso da hidreletricidade e crescimento de eólica e solar.'],
    ['Agronegócio × agricultura familiar', 'Agronegócio: grande escala e exportação. Agricultura familiar: pequenas propriedades, grande parte dos alimentos do mercado interno.']
  ]),
  b('bi-essencial', 'Biologia essencial', 'biologia', [
    ['Organela da respiração celular', 'Mitocôndria.'],
    ['Organela da fotossíntese', 'Cloroplasto.'],
    ['Equação simplificada da fotossíntese', '6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ + 6 O₂.'],
    ['Diferença entre mitose e meiose', 'Mitose: 2 células iguais à mãe (2n → 2n). Meiose: 4 células com metade dos cromossomos (2n → n), forma gametas.'],
    ['1ª Lei de Mendel', 'Cada característica é condicionada por um par de fatores que se separam na formação dos gametas.'],
    ['Cruzamento Aa × Aa: proporções', 'Genótipos 1 AA : 2 Aa : 1 aa; fenótipos 3 dominantes : 1 recessivo.'],
    ['Vacina × soro', 'Vacina: imunização ativa (o corpo produz anticorpos e memória). Soro: imunização passiva (anticorpos prontos, efeito imediato e passageiro).'],
    ['Produtores na cadeia alimentar', 'Seres autótrofos (plantas, algas) que produzem matéria orgânica a partir de energia luminosa ou química.'],
    ['Fluxo de energia nos ecossistemas', 'Unidirecional e decrescente: cerca de 10% passa de um nível trófico ao seguinte.'],
    ['Seleção natural', 'Indivíduos com variações hereditárias favoráveis ao ambiente sobrevivem e se reproduzem mais.'],
    ['Lamarck × Darwin', 'Lamarck: uso e desuso + herança de caracteres adquiridos (refutada). Darwin: variação + seleção natural.']
  ]),
  b('qu-essencial', 'Química essencial', 'quimica', [
    ['Número atômico (Z)', 'Número de prótons no núcleo; identifica o elemento.'],
    ['Número de massa (A)', 'Prótons + nêutrons.'],
    ['Isótopos, isóbaros, isótonos', 'Mesmo Z; mesmo A; mesmo número de nêutrons.'],
    ['Ligação iônica ocorre entre…', 'Metal e ametal (transferência de elétrons).'],
    ['Ácido de Arrhenius', 'Libera H⁺ (H₃O⁺) em água.'],
    ['Base de Arrhenius', 'Libera OH⁻ em água.'],
    ['Reação de neutralização', 'Ácido + base → sal + água.'],
    ['pH 3 × pH 5: qual é mais ácido e quanto?', 'pH 3, com concentração de H⁺ 100 vezes maior.'],
    ['Reação exotérmica', 'Libera calor; ΔH < 0.'],
    ['Oxidação × redução', 'Oxidação: perde elétrons (Nox aumenta). Redução: ganha elétrons (Nox diminui).'],
    ['Meia-vida', 'Tempo para metade dos núcleos radioativos de uma amostra se desintegrar.'],
    ['Função orgânica dos álcoois', 'Hidroxila (–OH) ligada a carbono saturado.']
  ]),
  b('fi-essencial', 'Física essencial', 'fisica', [
    ['Converter 72 km/h em m/s', 'Divida por 3,6: 20 m/s.'],
    ['1ª Lei de Newton', 'Inércia: sem força resultante, o corpo mantém repouso ou movimento retilíneo uniforme.'],
    ['3ª Lei de Newton', 'Ação e reação: forças de mesmo módulo, mesma direção e sentidos opostos, em corpos diferentes.'],
    ['Peso × massa', 'Massa (kg) é a quantidade de matéria; peso (N) é a força gravitacional: P = m·g.'],
    ['Conservação da energia mecânica', 'Sem atrito, Ec + Ep permanece constante.'],
    ['Potência de um chuveiro de 5.500 W ligado 0,5 h', 'Energia = 5,5 kW × 0,5 h = 2,75 kWh.'],
    ['Resistores em série', 'Mesma corrente; R equivalente é a soma.'],
    ['Resistores em paralelo', 'Mesma tensão; R equivalente menor que o menor resistor.'],
    ['Refração', 'Mudança na velocidade da onda ao trocar de meio, geralmente com desvio.'],
    ['Som × luz no vácuo', 'Som não se propaga (onda mecânica); luz se propaga (onda eletromagnética).'],
    ['Calor sensível × latente', 'Sensível muda a temperatura; latente muda o estado físico.']
  ]),
  b('pt-essencial', 'Português essencial', 'portugues', [
    ['Função referencial', 'Foco no assunto/contexto; linguagem objetiva e informativa (notícias, textos científicos).'],
    ['Função conativa (apelativa)', 'Foco no receptor; verbos no imperativo, vocativos (publicidade).'],
    ['Função metalinguística', 'A linguagem fala de si mesma (dicionário, poema sobre fazer poema).'],
    ['Função fática', 'Testar ou manter o canal de comunicação (“Alô?”, “Tá me ouvindo?”).'],
    ['Metáfora × comparação', 'Comparação usa conectivo (“como”); metáfora é a comparação implícita.'],
    ['Variação diatópica', 'Variação regional (geográfica).'],
    ['Variação diastrática', 'Variação social (grupo, faixa etária, profissão).'],
    ['Preconceito linguístico', 'Discriminação de quem fala variedades diferentes da norma-padrão; o Enem trata a variação como legítima.'],
    ['Conectivo de concessão', '“Embora”, “ainda que”, “mesmo que” — admitem um fato contrário sem impedir o principal.'],
    ['Gênero × tipo textual', 'Tipo: estrutura (narrar, descrever, argumentar…). Gênero: forma social concreta (crônica, editorial, receita…).']
  ]),
  b('li-essencial', 'Literatura essencial', 'literatura', [
    ['Barroco: marca principal', 'Conflito entre fé e razão, espírito e carne; uso de antíteses e paradoxos (Gregório de Matos).'],
    ['Arcadismo', 'Bucolismo, simplicidade, “fugere urbem”; Cláudio Manuel da Costa, Tomás Antônio Gonzaga.'],
    ['Romantismo — 1ª geração (poesia)', 'Nacionalismo e indianismo (Gonçalves Dias).'],
    ['Romantismo — 3ª geração', 'Poesia social, condoreira; Castro Alves e a denúncia da escravidão.'],
    ['Realismo: principal autor', 'Machado de Assis (“Memórias Póstumas de Brás Cubas”, 1881), ironia e análise psicológica.'],
    ['Naturalismo', 'Determinismo do meio, da raça e do momento; Aluísio Azevedo (“O Cortiço”).'],
    ['Semana de Arte Moderna', '1922, São Paulo: ruptura com o academicismo e busca de uma arte brasileira.'],
    ['Geração de 30 (romance)', 'Romance regionalista e social: Graciliano Ramos, Rachel de Queiroz, Jorge Amado.'],
    ['Guimarães Rosa', '“Grande Sertão: Veredas” (1956): inovação da linguagem a partir da fala sertaneja.'],
    ['Clarice Lispector', 'Prosa introspectiva, fluxo de consciência, epifanias (“A Hora da Estrela”).']
  ]),
  b('fl-essencial', 'Filosofia essencial', 'filosofia', [
    ['Método socrático', 'Ironia e maiêutica: perguntas que levam o interlocutor a reconhecer a própria ignorância e “parir” ideias.'],
    ['Mito da caverna (Platão)', 'Alegoria da passagem da ignorância (sombras) ao conhecimento verdadeiro (mundo das ideias).'],
    ['Ética aristotélica', 'Felicidade (eudaimonia) pela virtude, entendida como justo meio entre excessos.'],
    ['Descartes', '“Penso, logo existo”: dúvida metódica e racionalismo.'],
    ['Hobbes', 'No estado de natureza, “guerra de todos contra todos”; contrato cria o Estado forte (Leviatã).'],
    ['Rousseau', 'O ser humano nasce bom; a sociedade o corrompe. Soberania da vontade geral.'],
    ['Kant — imperativo categórico', 'Aja de modo que sua máxima possa valer como lei universal; trate a humanidade como fim, nunca só como meio.'],
    ['Utilitarismo', 'Ação correta é a que produz a maior felicidade para o maior número (Bentham, Mill).'],
    ['Nietzsche', 'Crítica à moral tradicional, “morte de Deus”, vontade de potência.'],
    ['Sartre', 'Existencialismo: “a existência precede a essência”; somos condenados a ser livres.']
  ]),
  b('so-essencial', 'Sociologia essencial', 'sociologia', [
    ['Durkheim — solidariedade mecânica × orgânica', 'Mecânica: semelhança (sociedades simples). Orgânica: interdependência pela divisão do trabalho.'],
    ['Weber — ação social', 'Ação orientada pelo comportamento dos outros; tipos: racional (fins/valores), afetiva e tradicional.'],
    ['Weber — tipos de dominação', 'Legal-racional, tradicional e carismática.'],
    ['Marx — luta de classes', 'Motor da história: conflito entre quem detém e quem não detém os meios de produção.'],
    ['Fordismo', 'Produção em massa, linha de montagem, tarefas repetitivas e estoques grandes.'],
    ['Toyotismo', 'Produção flexível, just in time, trabalhador multifuncional e estoques reduzidos.'],
    ['Etnocentrismo', 'Julgar outras culturas a partir dos valores da própria, considerada superior.'],
    ['Relativismo cultural', 'Compreender cada cultura a partir de seus próprios valores e contexto.'],
    ['Cidadania segundo T. H. Marshall', 'Direitos civis, políticos e sociais, conquistados historicamente.'],
    ['Indústria cultural', 'Produção de cultura como mercadoria padronizada (Adorno e Horkheimer).']
  ]),
  b('in-estrategias', 'Inglês: leitura para o Enem', 'ingles', [
    ['Cognatos', 'Palavras parecidas com o português e de mesmo sentido: “important”, “nation”.'],
    ['Falso cognato: “actually”', 'Na verdade (não “atualmente”, que é “currently”).'],
    ['Falso cognato: “pretend”', 'Fingir (não “pretender”, que é “intend”).'],
    ['Falso cognato: “push”', 'Empurrar (não “puxar”, que é “pull”).'],
    ['“However”', 'No entanto, contudo — indica oposição.'],
    ['“Although / even though”', 'Embora.'],
    ['Skimming', 'Leitura rápida para captar a ideia geral do texto.'],
    ['Scanning', 'Busca de informação específica no texto (datas, nomes, números).']
  ]),
  b('es-estrategias', 'Espanhol: leitura para o Enem', 'espanhol', [
    ['“Exquisito”', 'Delicioso, refinado (não “esquisito”, que é “raro”).'],
    ['“Embarazada”', 'Grávida.'],
    ['“Oficina”', 'Escritório.'],
    ['“Rato”', 'Momento, instante (rato é “ratón”).'],
    ['“Sin embargo”', 'No entanto.'],
    ['“Todavía”', 'Ainda.'],
    ['“Apellido”', 'Sobrenome.'],
    ['“Borrar”', 'Apagar.']
  ]),
  b('ar-essencial', 'Artes essencial', 'artes', [
    ['Impressionismo', 'Pintura da luz e do instante, pinceladas soltas (Monet).'],
    ['Cubismo', 'Decomposição das formas em planos geométricos e múltiplos pontos de vista (Picasso).'],
    ['Antropofagia (Oswald de Andrade, 1928)', 'Devorar a cultura estrangeira e transformá-la em algo brasileiro.'],
    ['Tarsila do Amaral — obra-símbolo', '“Abaporu” (1928), inspiração do Movimento Antropofágico.'],
    ['Patrimônio imaterial (exemplo)', 'Samba de roda do Recôncavo Baiano, ofício das baianas de acarajé, frevo.'],
    ['Arte contemporânea: característica', 'Valoriza o conceito e a experiência; usa instalações, performances e mídias diversas.']
  ])
];
