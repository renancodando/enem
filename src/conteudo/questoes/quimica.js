// Questões autorais de Química — inéditas, no estilo do Enem. RNCWEB
const q = (d) => ({ area: 'natureza', disciplina: 'quimica', autoral: true, ...d });

export default [
  q({ id: 'qu-001', topico: 'qu-estequiometria', aula: 'qu-estequiometria', habilidade: 'CN-H25', dificuldade: 2,
    enunciado: `A combustão completa do etanol é representada por:

C₂H₆O + 3 O₂ → 2 CO₂ + 3 H₂O

Massas molares: C₂H₆O = 46 g/mol; CO₂ = 44 g/mol. A massa de CO₂ emitida na queima completa de 92 g de etanol é`,
    alternativas: ['44 g', '88 g', '176 g', '92 g', '264 g'], correta: 2,
    resolucao: `92 g de etanol = 2 mol. Proporção 1 : 2 → 4 mol de CO₂. 4 × 44 = **176 g**.`,
    porQue: ['Usou proporção 1 : 1 com 1 mol.', 'Usou proporção 1 : 1 (2 mol de CO₂).', 'Correta.', 'Supôs que a massa de CO₂ é igual à do etanol.', 'Usou proporção 1 : 3.'] }),
  q({ id: 'qu-002', topico: 'qu-estequiometria', aula: 'qu-estequiometria', habilidade: 'CN-H25', dificuldade: 3,
    enunciado: `Na produção de cal virgem, o calcário é aquecido: CaCO₃ → CaO + CO₂. Massas molares: CaCO₃ = 100 g/mol; CaO = 56 g/mol.

Uma indústria processa 1.000 kg de calcário com 80% de pureza em CaCO₃, e o processo tem rendimento de 90%. A massa de CaO obtida é, aproximadamente,`,
    alternativas: ['403 kg', '448 kg', '504 kg', '560 kg', '720 kg'], correta: 0,
    resolucao: `CaCO₃ puro: 800 kg → 8.000 mol. CaO teórico: 8.000 × 56 g = 448 kg. Com rendimento de 90%: 448 × 0,9 ≈ **403 kg**.`,
    porQue: ['Correta.', 'Esqueceu o rendimento.', 'Esqueceu a pureza (1000 kg × 0,56 × 0,9).', 'Esqueceu pureza e rendimento.', 'Aplicou pureza e rendimento sobre a massa de calcário, sem estequiometria.'] }),
  q({ id: 'qu-003', topico: 'qu-solucoes', aula: 'qu-solucoes', habilidade: 'CN-H7', dificuldade: 1,
    enunciado: `O rótulo de um xarope informa: “cada 5 mL contém 150 mg de princípio ativo”.

A concentração do princípio ativo, em g/L, é`,
    alternativas: ['0,03 g/L', '3 g/L', '30 g/L', '300 g/L', '750 g/L'], correta: 2,
    resolucao: `150 mg = 0,15 g; 5 mL = 0,005 L. C = 0,15 ÷ 0,005 = **30 g/L** (ou 30 mg/mL).`,
    porQue: ['Errou as conversões por um fator 1.000.', 'Errou a conversão por um fator 10.', 'Correta.', 'Errou a conversão por um fator 10 para mais.', 'Multiplicou 150 por 5.'] }),
  q({ id: 'qu-004', topico: 'qu-solucoes', aula: 'qu-solucoes', habilidade: 'CN-H25', dificuldade: 2,
    enunciado: `Um agricultor tem um fertilizante líquido concentrado a 120 g/L e precisa aplicar uma solução de 6 g/L. Ele vai encher um pulverizador de 20 L.

Que volume do concentrado deve ser colocado no pulverizador antes de completar com água?`,
    alternativas: ['0,5 L', '1 L', '2 L', '6 L', '20 L'], correta: 1,
    resolucao: `C₁V₁ = C₂V₂ → 120 × V₁ = 6 × 20 → V₁ = 120 ÷ 120 = **1 L**.`,
    porQue: ['Errou a proporção por um fator 2.', 'Correta.', 'Errou a proporção por um fator 2.', 'Confundiu concentração com volume.', 'Seria o volume total, sem diluição.'] }),
  q({ id: 'qu-005', topico: 'qu-equilibrio', aula: 'qu-equilibrio', habilidade: 'CN-H24', dificuldade: 1,
    enunciado: `Uma amostra de suco de limão tem pH 2 e uma amostra de vinagre tem pH 3.

Comparando as concentrações de íons H⁺, o suco de limão é`,
    alternativas: ['2 vezes mais ácido.', '1,5 vez mais ácido.', '10 vezes mais ácido.', '100 vezes mais ácido.', 'menos ácido.'], correta: 2,
    resolucao: `A escala de pH é logarítmica: uma unidade a menos significa concentração de H⁺ **10 vezes maior**.`,
    porQue: ['Tratou a escala como linear.', 'Dividiu 3 por 2.', 'Correta.', 'Seria para 2 unidades de diferença.', 'pH menor indica maior acidez.'] }),
  q({ id: 'qu-006', topico: 'qu-equilibrio', aula: 'qu-equilibrio', habilidade: 'CN-H27', dificuldade: 2,
    enunciado: `Solos do Cerrado são naturalmente ácidos, o que reduz a disponibilidade de nutrientes. Uma prática comum é a calagem, com aplicação de calcário (carbonato de cálcio) antes do plantio.

A calagem é eficaz porque o calcário`,
    alternativas: ['é um ácido forte que dissolve os nutrientes.', 'reage com os íons H⁺ do solo, elevando o pH.', 'aumenta a concentração de H⁺ do solo.', 'é um fertilizante nitrogenado.', 'impede a absorção de água pelas raízes.'], correta: 1,
    resolucao: `O carbonato reage com a acidez do solo (CO₃²⁻ + 2 H⁺ → H₂O + CO₂), **diminuindo H⁺ e elevando o pH**.`,
    porQue: ['O carbonato de cálcio não é ácido.', 'Correta.', 'É o contrário: reduz H⁺.', 'Calcário não fornece nitrogênio.', 'Não há esse efeito.'] }),
  q({ id: 'qu-007', topico: 'qu-equilibrio', aula: 'qu-equilibrio', habilidade: 'CN-H27', dificuldade: 2,
    enunciado: `Monumentos de mármore (carbonato de cálcio) em grandes cidades se desgastam mais rapidamente que os de regiões pouco poluídas.

Esse desgaste está associado principalmente à`,
    alternativas: ['chuva com pH próximo de 7 por causa do ozônio.', 'chuva ácida formada por óxidos de enxofre e nitrogênio emitidos na queima de combustíveis.', 'radiação ultravioleta, que dissolve carbonatos.', 'presença de oxigênio no ar.', 'baixa umidade do ar nas cidades.'], correta: 1,
    resolucao: `Óxidos de enxofre e nitrogênio formam ácidos na atmosfera; a **chuva ácida** reage com o carbonato do mármore, corroendo-o.`,
    porQue: ['Chuva neutra não corrói o mármore dessa forma, e ozônio não é a causa.', 'Correta.', 'UV não dissolve carbonatos.', 'O oxigênio não reage com o carbonato nessas condições.', 'Baixa umidade não explica a corrosão química.'] }),
  q({ id: 'qu-008', topico: 'qu-organica-base', aula: 'qu-organica-base', habilidade: 'CN-H24', dificuldade: 1,
    enunciado: `O aroma de muitas frutas, como banana e abacaxi, deve-se a substâncias orgânicas que apresentam o grupo –COO– entre duas cadeias carbônicas.

Essas substâncias pertencem à função`,
    alternativas: ['álcool', 'éster', 'cetona', 'amina', 'hidrocarboneto'], correta: 1,
    resolucao: `O grupo –COO– entre cadeias caracteriza os **ésteres**, muito usados como aromatizantes.`,
    porQue: ['Álcool tem –OH.', 'Correta.', 'Cetona tem C=O entre carbonos, sem o oxigênio extra.', 'Amina tem nitrogênio.', 'Hidrocarboneto tem só C e H.'] }),
  q({ id: 'qu-009', topico: 'qu-organica-base', aula: 'qu-organica-base', habilidade: 'CN-H24', dificuldade: 2,
    enunciado: `O etanol (CH₃–CH₂–OH), produzido a partir da cana-de-açúcar, é usado como combustível no Brasil.

Sobre a cadeia carbônica e a função do etanol, é correto afirmar que ela é`,
    alternativas: ['fechada e pertence à função fenol.', 'aberta, saturada, e pertence à função álcool.', 'insaturada e pertence à função ácido carboxílico.', 'aromática e pertence à função éter.', 'ramificada e pertence à função aldeído.'], correta: 1,
    resolucao: `Dois carbonos em cadeia **aberta**, só ligações simples (**saturada**), com –OH ligado a carbono saturado: **álcool**.`,
    porQue: ['Não há anel; fenol exige –OH em anel aromático.', 'Correta.', 'Não há ligação dupla nem grupo –COOH.', 'Não há anel aromático nem oxigênio entre carbonos.', 'Não há ramificação nem grupo –CHO.'] })
];
