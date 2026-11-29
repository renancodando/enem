// Aulas de Biologia — texto autoral. RNCWEB
import novas from './partes/biologia-2.js';
const base = { area: 'natureza', disciplina: 'biologia', revisao: { status: 'pendente' } };
const matriz = { texto: 'Inep — Matriz de Referência do Enem: Ciências da Natureza e suas Tecnologias', url: 'https://download.inep.gov.br/download/enem/matriz_referencia.pdf' };
const amabis = { texto: 'AMABIS, J. M.; MARTHO, G. R. Biologia Moderna. São Paulo: Moderna.' };

export default [
  {
    ...base, id: 'bi-ecologia', titulo: 'Ecologia: cadeias, teias e fluxo de energia', tituloCurto: 'Ecologia', topico: 'bi-ecologia', ordem: 9,
    duracaoMin: 50, nivel: 'básico', habilidades: ['CN-H9', 'CN-H12', 'CN-H10'], prerequisitos: [],
    resumoCurto: 'Níveis tróficos, por que a energia diminui a cada nível, biomagnificação, relações ecológicas e dinâmica de populações.',
    secoes: [
      { titulo: 'Quem come quem', texto: `
- **Produtores:** fazem o próprio alimento (fotossíntese ou quimiossíntese). Plantas, algas, cianobactérias.
- **Consumidores:** primários (herbívoros), secundários, terciários…
- **Decompositores:** fungos e bactérias que devolvem nutrientes ao ambiente.

Uma **cadeia alimentar** é uma sequência linear; uma **teia** é o conjunto de cadeias interligadas — muito mais realista, porque a maioria dos animais come mais de um tipo de alimento.

:::analogia
A cadeia é uma fila única; a teia é uma rede de metrô. Se uma estação (espécie) fecha, a teia tem rotas alternativas; a cadeia, não. Por isso ecossistemas com mais biodiversidade costumam ser mais estáveis.
:::
` },
      { titulo: 'Energia flui, matéria circula', texto: `
A energia entra pela luz do Sol e **flui em um só sentido**, diminuindo a cada nível: só cerca de **10%** passa para o nível seguinte (o resto é gasto na respiração, no movimento e perdido como calor). Por isso cadeias raramente têm mais de 4 ou 5 níveis.

A **matéria**, ao contrário, **circula**: decompositores devolvem carbono, nitrogênio e fósforo ao solo e ao ar (ciclos biogeoquímicos).

:::exemplo Pirâmide de energia
Se os produtores fixam 100.000 kcal, quanto chega aos consumidores secundários?
>> Primários: ≈ 10% de 100.000 = 10.000 kcal.
=> Secundários: ≈ 10% de 10.000 = 1.000 kcal.
:::

:::atencao Biomagnificação
Substâncias **não biodegradáveis** (mercúrio, alguns agrotóxicos) não são eliminadas e **se acumulam** ao longo da cadeia: o predador de topo tem a maior concentração. É o caso do mercúrio do garimpo que chega a peixes carnívoros e a quem os come.
:::
` },
      { titulo: 'Relações ecológicas e populações', texto: `
| Relação | Tipo | Exemplo |
|---|---|---|
| Mutualismo | +/+ obrigatória | líquen (fungo + alga) |
| Protocooperação | +/+ facultativa | anu e boi |
| Comensalismo | +/0 | rêmora e tubarão |
| Predação | +/− | onça e capivara |
| Parasitismo | +/− | carrapato e cão |
| Competição | −/− | espécies disputando o mesmo recurso |

Populações de predadores e presas oscilam com atraso entre si. Veja no laboratório: mais presas → mais predadores → menos presas → menos predadores…

:::enem
Muito frequente: interpretar teias alimentares (efeito de remover uma espécie), biomagnificação, espécies invasoras, controle biológico de pragas e impactos ambientais (habilidades H9, H10 e H12).
:::
`, laboratorio: 'presa-predador' }
    ],
    exercicios: [
      { pergunta: 'Numa cadeia capim → gafanhoto → sapo → cobra, qual organismo é consumidor secundário?', tipo: 'escolha', opcoes: ['Gafanhoto', 'Sapo', 'Cobra', 'Capim'], resposta: 1, dicas: ['O consumidor primário come o produtor.'], explicacao: 'O **sapo** come o consumidor primário (gafanhoto), sendo secundário.' },
      { pergunta: 'Na cadeia do exercício anterior, onde a concentração de um agrotóxico persistente será maior?', tipo: 'escolha', opcoes: ['Capim', 'Gafanhoto', 'Sapo', 'Cobra'], resposta: 3, dicas: ['Biomagnificação: acumula ao longo dos níveis.'], explicacao: 'Na **cobra**, último nível da cadeia.' }
    ],
    resumo: ['Produtores, consumidores e decompositores formam cadeias e teias.', 'Energia flui num só sentido e diminui (≈ 10% por nível).', 'Matéria circula pelos ciclos biogeoquímicos.', 'Biomagnificação: poluentes persistentes se acumulam no topo.', 'Relações: mutualismo, comensalismo, predação, parasitismo, competição.'],
    formulas: [{ nome: 'Regra aproximada dos 10%', expressao: 'E_{nível n+1} ≈ 0,1 · E_{nível n}' }],
    flashcards: [
      { frente: 'Por que a energia diminui ao longo da cadeia?', verso: 'Parte é gasta na respiração, no movimento e perdida como calor.' },
      { frente: 'Biomagnificação', verso: 'Acúmulo crescente de substâncias não biodegradáveis ao longo dos níveis tróficos.' },
      { frente: 'Mutualismo', verso: 'Relação benéfica para ambos e obrigatória (ex.: líquen).' },
      { frente: 'Energia flui ou circula?', verso: 'Flui (sentido único). A matéria é que circula.' },
      { frente: 'Papel dos decompositores', verso: 'Devolver nutrientes ao ambiente.' }
    ],
    referencias: [matriz, amabis, { texto: 'ODUM, E. P.; BARRETT, G. W. Fundamentos de Ecologia. São Paulo: Cengage.' }]
  },
  {
    ...base, id: 'bi-genetica', titulo: 'Genética: as leis de Mendel na prática', tituloCurto: 'Genética mendeliana', topico: 'bi-genetica', ordem: 6,
    duracaoMin: 55, nivel: 'intermediário', habilidades: ['CN-H13'], prerequisitos: ['mt-probabilidade'],
    resumoCurto: 'Gene, alelo, genótipo e fenótipo, quadro de Punnett, dominância, heredogramas e probabilidade genética.',
    secoes: [
      { titulo: 'O vocabulário que destrava tudo', texto: `
- **Gene:** trecho do DNA com instrução para uma característica.
- **Alelos:** versões de um gene (A e a). Recebemos um alelo do pai e um da mãe.
- **Genótipo:** a combinação de alelos (AA, Aa, aa).
- **Fenótipo:** a característica observável (resulta do genótipo + ambiente).
- **Dominante (A):** basta uma cópia para se manifestar. **Recessivo (a):** só aparece em dose dupla (aa).
- **Homozigoto:** alelos iguais (AA ou aa). **Heterozigoto:** diferentes (Aa).
` },
      { titulo: '1ª lei de Mendel e o quadro de Punnett', texto: `
Cada indivíduo tem dois alelos por gene, que **se separam** na formação dos gametas: cada gameta leva só um.

:::exemplo Aa × Aa
>> Gametas de cada pai: A ou a (50% cada).
>> Combinações: AA, Aa, aA, aa.
=> Genótipos 1 AA : 2 Aa : 1 aa → fenótipos 3 dominantes : 1 recessivo (75% e 25%).
:::

Teste outros cruzamentos no laboratório.

:::atencao
As proporções são **probabilidades para cada filho**, não garantia. Um casal Aa × Aa pode ter três filhos aa — cada gestação é um sorteio independente.
:::
`, laboratorio: 'genetica' },
      { titulo: 'Heredogramas e herança ligada ao sexo', texto: `
Heredograma é a árvore genealógica com símbolos: quadrado = homem, círculo = mulher, preenchido = afetado.

:::dica Como descobrir se a característica é recessiva
Se **pais não afetados** têm um filho **afetado**, a característica é recessiva e os pais são heterozigotos (Aa × Aa).
:::

**Herança ligada ao X:** genes no cromossomo X (daltonismo, hemofilia). Como homens têm um único X (XY), basta um alelo recessivo para a condição se manifestar — por isso essas condições são mais frequentes em homens.

:::conexao
Probabilidade (Matemática): “e” multiplica, “ou” soma. P(casal Aa × Aa ter dois filhos aa) = [[1 | 4]] × [[1 | 4]] = [[1 | 16]].
:::

:::enem
Heredogramas, cálculo de probabilidade de um descendente, grupos sanguíneos (ABO e Rh) e aconselhamento genético. Monte sempre o quadro de Punnett: ele evita esquecer combinações.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Qual a probabilidade (em %) de um casal Aa × aa ter um filho aa?', tipo: 'numero', resposta: 50, unidade: '%', dicas: ['Gametas: A ou a × a.', 'Combinações: Aa, Aa, aa, aa.'], explicacao: '2 de 4 combinações → **50%**.' },
      { pergunta: 'Pais sem albinismo têm um filho albino. O albinismo, nesse caso, é…', tipo: 'escolha', opcoes: ['dominante', 'recessivo', 'ligado ao Y'], resposta: 1, dicas: ['Pais não afetados com filho afetado.'], explicacao: '**Recessivo**: ambos os pais são Aa e o filho é aa.' }
    ],
    resumo: ['Genótipo = alelos; fenótipo = característica observável.', 'Dominante aparece com uma cópia; recessivo só em dose dupla.', 'Aa × Aa → 1 AA : 2 Aa : 1 aa (3 : 1 em fenótipo).', 'Pais normais com filho afetado → característica recessiva.', 'Herança ligada ao X é mais frequente em homens.'],
    formulas: [{ nome: 'Monoibridismo Aa × Aa', expressao: '[[1 | 4]] AA + [[2 | 4]] Aa + [[1 | 4]] aa' }],
    flashcards: [
      { frente: 'Heterozigoto', verso: 'Indivíduo com alelos diferentes para um gene (Aa).' },
      { frente: 'Proporção fenotípica de Aa × Aa', verso: '3 dominantes : 1 recessivo.' },
      { frente: 'Por que daltonismo é mais comum em homens?', verso: 'Gene no X; homens têm um só X, então um alelo recessivo basta.' },
      { frente: 'Fenótipo depende de…', verso: 'Genótipo e ambiente.' }
    ],
    referencias: [matriz, amabis]
  },
  {
    ...base, id: 'bi-citologia', titulo: 'Citologia: a célula por dentro', tituloCurto: 'Citologia', topico: 'bi-citologia', ordem: 2,
    duracaoMin: 45, nivel: 'básico', habilidades: ['CN-H14', 'CN-H15'], prerequisitos: [],
    resumoCurto: 'Procariontes e eucariontes, membrana plasmática, organelas e suas funções, respiração e fotossíntese em resumo.',
    secoes: [
      { titulo: 'Dois grandes tipos de célula', texto: `
- **Procariontes:** sem núcleo organizado (material genético solto no citoplasma) e sem organelas membranosas. Bactérias e arqueas.
- **Eucariontes:** com núcleo envolvido por membrana e organelas. Animais, plantas, fungos e protozoários.

Célula **vegetal** tem parede celular de celulose, cloroplastos e grande vacúolo; célula **animal** não tem parede nem cloroplastos e possui centríolos.
` },
      { titulo: 'Membrana e organelas', texto: `
A **membrana plasmática** controla o que entra e sai (permeabilidade seletiva). Transportes:
- **Difusão e osmose (passivos):** sem gasto de energia; a água vai do meio menos concentrado para o mais concentrado (osmose).
- **Transporte ativo:** com gasto de ATP, contra o gradiente (bomba de sódio e potássio).

| Organela | Função |
|---|---|
| Mitocôndria | respiração celular (produz ATP) |
| Cloroplasto | fotossíntese |
| Ribossomo | síntese de proteínas |
| Retículo endoplasmático | transporte; o rugoso produz proteínas, o liso produz lipídios |
| Complexo golgiense | modifica, empacota e secreta substâncias |
| Lisossomo | digestão intracelular |

:::analogia A célula como cidade
Núcleo = prefeitura (guarda as instruções); mitocôndria = usina de energia; ribossomos = fábricas; complexo golgiense = correios; lisossomos = coleta e reciclagem de lixo.
:::
` },
      { titulo: 'Energia na célula', texto: `
:::formula
Fotossíntese: 6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ + 6 O₂
Respiração: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energia (ATP)
:::

Uma é praticamente o inverso da outra: plantas fazem as **duas** (respiram dia e noite e fazem fotossíntese na presença de luz).

:::atencao
Erro clássico: “plantas respiram só à noite”. Falso — respiram o tempo todo; de dia a fotossíntese supera a respiração.
:::

:::enem
Osmose (salgar alimentos para conservar, soro fisiológico), fermentação (pão, iogurte, etanol), organelas e suas funções em contextos de doenças e biotecnologia.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Qual organela produz a maior parte do ATP na célula eucarionte?', tipo: 'escolha', opcoes: ['Ribossomo', 'Mitocôndria', 'Lisossomo', 'Complexo golgiense'], resposta: 1, dicas: ['É o local da respiração celular aeróbia.'], explicacao: '**Mitocôndria**.' },
      { pergunta: 'Uma hemácia colocada em água pura tende a…', tipo: 'escolha', opcoes: ['murchar', 'inchar e possivelmente romper', 'não mudar'], resposta: 1, dicas: ['Na osmose, a água vai para o meio mais concentrado.'], explicacao: 'A água entra na célula (mais concentrada que a água pura) e ela **incha**, podendo romper (hemólise).' }
    ],
    resumo: ['Procariontes não têm núcleo organizado; eucariontes têm.', 'Célula vegetal: parede de celulose, cloroplastos, vacúolo grande.', 'Osmose: água vai para o meio mais concentrado.', 'Mitocôndria = respiração (ATP); cloroplasto = fotossíntese; ribossomo = proteínas.', 'Plantas respiram o tempo todo.'],
    formulas: [{ nome: 'Respiração aeróbia', expressao: 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energia' }],
    flashcards: [
      { frente: 'Diferença central entre procarionte e eucarionte', verso: 'Eucarionte tem núcleo delimitado por membrana.' },
      { frente: 'Função do ribossomo', verso: 'Síntese de proteínas.' },
      { frente: 'Função do lisossomo', verso: 'Digestão intracelular.' },
      { frente: 'Por que salgar a carne ajuda a conservá-la?', verso: 'Osmose retira água dos microrganismos, dificultando sua proliferação.' }
    ],
    referencias: [matriz, amabis]
  },
  {
    ...base, id: 'bi-imunologia', titulo: 'Imunologia e vacinas', tituloCurto: 'Imunologia', topico: 'bi-imunologia', ordem: 15,
    duracaoMin: 45, nivel: 'intermediário', habilidades: ['CN-H14', 'CN-H30'], prerequisitos: ['bi-citologia'],
    resumoCurto: 'Como o corpo se defende, anticorpos e memória imunológica, vacina × soro e imunidade coletiva.',
    secoes: [
      { titulo: 'As linhas de defesa', texto: `
1. **Barreiras:** pele, mucosas, saliva, ácido do estômago.
2. **Imunidade inata:** rápida e inespecífica — inflamação, febre, células que fagocitam invasores.
3. **Imunidade adaptativa:** mais lenta na primeira vez, porém **específica** e com **memória**. Linfócitos B produzem **anticorpos**; linfócitos T coordenam a resposta e destroem células infectadas.

**Antígeno** é a molécula reconhecida como estranha; **anticorpo** é a proteína que se liga especificamente a ele.
` },
      { titulo: 'Vacina × soro', texto: `
| | Vacina | Soro |
|---|---|---|
| O que contém | antígenos (agente atenuado, inativado ou partes dele) | anticorpos prontos |
| Tipo de imunização | ativa | passiva |
| Velocidade | demora alguns dias/semanas | efeito imediato |
| Memória | sim, duradoura | não, temporária |
| Uso | prevenção | tratamento de urgência (ex.: picada de cobra) |

:::analogia
Vacina é um “treino” com um sósia do invasor: o sistema imune aprende e guarda o retrato. Soro é chamar reforço emprestado: resolve agora, mas vai embora.
:::
` },
      { titulo: 'Imunidade coletiva e saúde pública', texto: `
Quando grande parte da população está vacinada, o agente infeccioso encontra poucos hospedeiros e circula menos — protegendo também quem não pode se vacinar (bebês, pessoas imunossuprimidas). Por isso a queda da cobertura vacinal permite o retorno de doenças antes controladas, como o sarampo.

:::conexao
Revolta da Vacina (1904, História), Programa Nacional de Imunizações (1973) e SUS (Constituição de 1988), desinformação nas redes (Sociologia e redação).
:::

:::enem
Diferenças entre vacina e soro, interpretação de gráficos de anticorpos (resposta primária e secundária), doenças e formas de prevenção, e argumentos sobre políticas de vacinação.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Uma pessoa picada por cobra peçonhenta deve receber…', tipo: 'escolha', opcoes: ['vacina, para criar memória', 'soro, com anticorpos prontos', 'antibiótico'], resposta: 1, dicas: ['É preciso efeito imediato.'], explicacao: '**Soro antiofídico**: anticorpos prontos que neutralizam o veneno.' },
      { pergunta: 'Na segunda exposição ao mesmo antígeno, a produção de anticorpos é…', tipo: 'escolha', opcoes: ['mais lenta e menor', 'mais rápida e intensa', 'igual à primeira'], resposta: 1, dicas: ['Pense na memória imunológica.'], explicacao: '**Mais rápida e intensa**, graças às células de memória.' }
    ],
    resumo: ['Barreiras, imunidade inata e adaptativa.', 'Antígeno é reconhecido; anticorpo se liga a ele.', 'Vacina: imunização ativa, lenta, com memória (prevenção).', 'Soro: imunização passiva, imediata, sem memória (tratamento).', 'Imunidade coletiva protege quem não pode se vacinar.'],
    formulas: [],
    flashcards: [
      { frente: 'Vacina gera imunização…', verso: 'Ativa, com memória.' },
      { frente: 'Soro gera imunização…', verso: 'Passiva, imediata e temporária.' },
      { frente: 'Células que produzem anticorpos', verso: 'Linfócitos B (plasmócitos).' },
      { frente: 'O que é imunidade coletiva?', verso: 'Proteção indireta quando a maioria está imune e o agente circula menos.' }
    ],
    referencias: [matriz, amabis, { texto: 'Ministério da Saúde — Programa Nacional de Imunizações', url: 'https://www.gov.br/saude' }]
  },
  ...novas
];
