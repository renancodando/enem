// Aulas de Química — texto autoral. RNCWEB
import novas from './partes/quimica-2.js';
const base = { area: 'natureza', disciplina: 'quimica', revisao: { status: 'pendente' } };
const matriz = { texto: 'Inep — Matriz de Referência do Enem: Ciências da Natureza e suas Tecnologias', url: 'https://download.inep.gov.br/download/enem/matriz_referencia.pdf' };
const atkins = { texto: 'ATKINS, P.; JONES, L. Princípios de Química: questionando a vida moderna e o meio ambiente. Porto Alegre: Bookman.' };

export default [
  {
    ...base, id: 'qu-estequiometria', titulo: 'Mol e estequiometria sem medo', tituloCurto: 'Estequiometria', topico: 'qu-estequiometria', ordem: 8,
    duracaoMin: 55, nivel: 'intermediário', habilidades: ['CN-H17', 'CN-H25'], prerequisitos: ['mt-razao-proporcao'],
    resumoCurto: 'O mol como “dúzia de químico”, massa molar, proporções da equação balanceada e cálculos com rendimento.',
    secoes: [
      { titulo: 'O mol é só uma quantidade', texto: `
Assim como 1 dúzia = 12 unidades, **1 mol = 6,02 × 10^{23} unidades** (constante de Avogadro). Usamos o mol porque átomos e moléculas são pequenos demais para contar um por um.

**Massa molar (M):** massa de 1 mol da substância, em g/mol. Ela é numericamente igual à massa molecular: H₂O → 2 × 1 + 16 = **18 g/mol**.

:::formula
n = [[m | M]]
:::

:::analogia
Se 1 dúzia de laranjas pesa 2 kg e 1 dúzia de uvas pesa 60 g, a “dúzia” é a mesma (12), mas a massa muda. Com o mol é igual: 1 mol de H₂ tem 2 g; 1 mol de O₂ tem 32 g — mas ambos têm 6,02 × 10^{23} moléculas.
:::
` },
      { titulo: 'A equação balanceada é uma receita', texto: `
:::formula Combustão do metano
CH₄ + 2 O₂ → CO₂ + 2 H₂O
:::

Leia os coeficientes como proporção em **mol**: 1 mol de metano reage com 2 mol de oxigênio e forma 1 mol de CO₂ e 2 mol de água. Pela conservação da massa (Lavoisier), a massa dos reagentes é igual à dos produtos.

:::exemplo Quanto CO₂ sai da queima de 32 g de metano?
>> M(CH₄) = 12 + 4 = 16 g/mol → 32 g = 2 mol.
>> Proporção 1 CH₄ : 1 CO₂ → 2 mol de CO₂.
>> M(CO₂) = 12 + 32 = 44 g/mol.
=> 2 × 44 = 88 g de CO₂.
:::

:::dica Roteiro de 3 passos
1. Converta o que foi dado para **mol**. 2. Use a **proporção** dos coeficientes. 3. Converta o resultado para a unidade pedida (g, L, moléculas).
:::
` },
      { titulo: 'Rendimento, pureza e reagente limitante', texto: `
- **Rendimento:** na prática, nem todo reagente vira produto. Rendimento de 80% → multiplique o resultado teórico por 0,8.
- **Pureza:** se um minério tem 60% de pureza, só 60% da massa participa da reação.
- **Reagente limitante:** o que acaba primeiro determina quanto produto se forma; o outro fica em excesso.

:::exemplo Pureza
Quantos gramas de CaO se obtêm de 200 g de calcário com 90% de CaCO₃ (CaCO₃ → CaO + CO₂)?
>> CaCO₃ puro: 180 g; M = 100 g/mol → 1,8 mol.
>> Proporção 1 : 1 → 1,8 mol de CaO; M(CaO) = 56 g/mol.
=> 1,8 × 56 = 100,8 g.
:::

:::enem
Estequiometria aparece contextualizada: emissão de CO₂ por combustíveis, quantidade de reagente em processos industriais, medicamentos. Os dados de massa molar sempre vêm no enunciado.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Quantos mols há em 90 g de água (M = 18 g/mol)?', tipo: 'numero', resposta: 5, unidade: 'mol', dicas: ['n = m / M.'], explicacao: '90 ÷ 18 = **5 mol**.' },
      { pergunta: 'Em 2 H₂ + O₂ → 2 H₂O, quantos mols de água se formam a partir de 3 mol de O₂ (com H₂ em excesso)?', tipo: 'numero', resposta: 6, unidade: 'mol', dicas: ['Proporção O₂ : H₂O = 1 : 2.'], explicacao: '3 × 2 = **6 mol** de água.' }
    ],
    resumo: ['1 mol = 6,02 × 10²³ entidades.', 'n = m/M; massa molar em g/mol.', 'Coeficientes da equação balanceada = proporção em mol.', 'Roteiro: dado → mol → proporção → unidade pedida.', 'Considere pureza, rendimento e reagente limitante.'],
    formulas: [{ nome: 'Quantidade de matéria', expressao: 'n = [[m | M]]' }, { nome: 'Constante de Avogadro', expressao: '6,02 × 10^{23} mol^{−1}' }],
    flashcards: [
      { frente: 'O que é 1 mol?', verso: '6,02 × 10²³ entidades (átomos, moléculas, íons…).' },
      { frente: 'Massa molar do CO₂ (C = 12, O = 16)', verso: '44 g/mol.' },
      { frente: 'Os coeficientes de uma equação indicam proporção em…', verso: 'Mol (e em moléculas).' },
      { frente: 'Reagente limitante', verso: 'O que acaba primeiro e limita a quantidade de produto.' }
    ],
    referencias: [matriz, atkins]
  },
  {
    ...base, id: 'qu-solucoes', titulo: 'Soluções: concentração e diluição', tituloCurto: 'Soluções', topico: 'qu-solucoes', ordem: 9,
    duracaoMin: 45, nivel: 'intermediário', habilidades: ['CN-H25', 'CN-H7'], prerequisitos: ['qu-estequiometria'],
    resumoCurto: 'Soluto, solvente, concentração em g/L e mol/L, ppm, diluição e mistura — com soro caseiro e rótulos.',
    secoes: [
      { titulo: 'Soluto, solvente e solução', texto: `
**Solução** é uma mistura homogênea. O **soluto** é o que se dissolve (açúcar, sal); o **solvente** é quem dissolve (normalmente a água, o “solvente universal”).

:::formula Concentrações mais usadas
C = [[m_{soluto} (g) | V_{solução} (L)]]   (g/L)
M = [[n_{soluto} (mol) | V_{solução} (L)]]   (mol/L)
:::

:::atencao
O volume é o da **solução** (soluto + solvente), em **litros**. Converta mL para L antes de dividir.
:::

**ppm (partes por milhão):** usada para quantidades muito pequenas, como flúor na água ou poluentes. 1 ppm ≈ 1 mg por litro de água.
` },
      { titulo: 'Diluição: acrescentar solvente', texto: `
Ao adicionar água, a quantidade de soluto **não muda** — só o volume aumenta e a concentração cai:

:::formula
C_{1} · V_{1} = C_{2} · V_{2}
:::

:::exemplo Desinfetante
Um produto concentrado tem 40 g/L de princípio ativo. Para limpar, a recomendação é 2 g/L. Quanto concentrado usar para preparar 5 L?
>> C₁V₁ = C₂V₂ → 40 · V₁ = 2 · 5.
=> V₁ = 0,25 L = 250 mL de concentrado, completando com água até 5 L.
:::

:::conexao
Soro de reidratação oral: proporções corretas de sal e açúcar em água são uma questão de saúde pública — conexão com Biologia (osmose e desidratação).
:::

:::enem
Rótulos de alimentos e remédios (mg/mL), dosagem por massa corporal, flúor e cloro na água tratada, poluentes em ppm. Leia as unidades com calma: elas dizem qual fórmula usar.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Dissolvem-se 30 g de açúcar em água até 500 mL de solução. Qual a concentração em g/L?', tipo: 'numero', resposta: 60, unidade: 'g/L', dicas: ['500 mL = 0,5 L.'], explicacao: '30 ÷ 0,5 = **60 g/L**.' },
      { pergunta: '200 mL de solução 0,5 mol/L são diluídos até 1 L. Qual a nova concentração (mol/L)?', tipo: 'numero', resposta: 0.1, unidade: 'mol/L', dicas: ['C₁V₁ = C₂V₂ com volumes na mesma unidade.'], explicacao: '0,5 × 0,2 = C₂ × 1 → C₂ = **0,1 mol/L**.' }
    ],
    resumo: ['Solução = soluto + solvente (mistura homogênea).', 'C (g/L) = massa ÷ volume da solução em L.', 'M (mol/L) = mols ÷ volume em L.', 'Diluição: C₁V₁ = C₂V₂.', '1 ppm ≈ 1 mg/L em água.'],
    formulas: [{ nome: 'Concentração comum', expressao: 'C = [[m | V]]' }, { nome: 'Molaridade', expressao: 'M = [[n | V]]' }, { nome: 'Diluição', expressao: 'C_{1}V_{1} = C_{2}V_{2}' }],
    flashcards: [
      { frente: 'Na diluição, o que permanece constante?', verso: 'A quantidade (massa ou mols) de soluto.' },
      { frente: '1 ppm em água equivale aproximadamente a…', verso: '1 mg por litro.' },
      { frente: 'Unidade da concentração molar', verso: 'mol/L.' }
    ],
    referencias: [matriz, atkins]
  },
  {
    ...base, id: 'qu-equilibrio', titulo: 'Ácidos, bases e pH', tituloCurto: 'Ácidos, bases e pH', topico: 'qu-equilibrio', ordem: 13,
    duracaoMin: 50, nivel: 'intermediário', habilidades: ['CN-H24', 'CN-H25', 'CN-H27'], prerequisitos: ['qu-solucoes'],
    resumoCurto: 'Arrhenius, escala de pH logarítmica, neutralização, indicadores e a química da chuva ácida e da digestão.',
    secoes: [
      { titulo: 'Ácidos e bases segundo Arrhenius', texto: `
- **Ácido:** em água, libera **H⁺** (na verdade H₃O⁺). Ex.: HCl → H⁺ + Cl⁻. Sabor azedo (limão, vinagre).
- **Base:** em água, libera **OH⁻**. Ex.: NaOH → Na⁺ + OH⁻. Sensação escorregadia (sabão, soda cáustica).
- **Neutralização:** ácido + base → sal + água (H⁺ + OH⁻ → H₂O).

:::atencao Segurança
Nunca prove nem toque substâncias desconhecidas em laboratório. As características sensoriais são citadas só para associar com o cotidiano.
:::
` },
      { titulo: 'A escala de pH é logarítmica', texto: `
:::formula
pH = −log[H^{+}]    (a 25 °C: pH + pOH = 14)
:::

- pH < 7: ácido; pH = 7: neutro; pH > 7: básico.
- **Cada unidade de pH é um fator 10** na concentração de H⁺. pH 3 é 10 vezes mais ácido que pH 4 e 100 vezes mais ácido que pH 5.

| Sistema | pH aproximado |
|---|---|
| Suco gástrico | 1 a 3 |
| Vinagre | ≈ 3 |
| Chuva “normal” | ≈ 5,6 |
| Água pura (25 °C) | 7 |
| Sangue humano | 7,35 a 7,45 |
| Água sanitária | ≈ 12 |

:::dica Por que chuva normal é levemente ácida?
O CO₂ do ar se dissolve na água e forma ácido carbônico. Chuva **ácida** (pH abaixo de ≈ 5,6) envolve óxidos de enxofre e nitrogênio de queima de combustíveis.
:::

Simule a neutralização no laboratório e veja o salto de pH perto do ponto de equivalência.
`, laboratorio: 'ph' },
      { titulo: 'Química do cotidiano e do Enem', texto: `
- **Antiácidos** (bases fracas como hidróxido de magnésio ou bicarbonato) neutralizam excesso de ácido no estômago.
- **Calagem:** aplicar calcário (CaCO₃) em solos ácidos eleva o pH e melhora a produtividade — muito comum no Cerrado.
- **Indicadores:** mudam de cor conforme o pH (fenolftaleína fica rosa em meio básico; repolho roxo muda de cor em ácido e base).

:::enem
Chuva ácida (origem e consequências em monumentos de mármore e ecossistemas), correção de solo, antiácidos, efluentes industriais. Questões de pH costumam testar a ideia de **fator 10**.
:::
` }
    ],
    exercicios: [
      { pergunta: 'Uma solução tem [H⁺] = 10⁻⁴ mol/L. Qual o pH?', tipo: 'numero', resposta: 4, dicas: ['pH = −log[H⁺].'], explicacao: 'pH = −log(10⁻⁴) = **4** (ácido).' },
      { pergunta: 'Quantas vezes a concentração de H⁺ em pH 2 é maior que em pH 5?', tipo: 'numero', resposta: 1000, dicas: ['Cada unidade de pH é um fator 10.', 'São 3 unidades de diferença.'], explicacao: '10³ = **1.000 vezes**.' }
    ],
    resumo: ['Arrhenius: ácido libera H⁺; base libera OH⁻ em água.', 'Neutralização: ácido + base → sal + água.', 'pH = −log[H⁺]; cada unidade = fator 10.', 'Chuva normal ≈ 5,6 (CO₂); chuva ácida vem de óxidos de S e N.', 'Calagem corrige solos ácidos.'],
    formulas: [{ nome: 'pH', expressao: 'pH = −log[H^{+}]' }, { nome: 'pH e pOH a 25 °C', expressao: 'pH + pOH = 14' }],
    flashcards: [
      { frente: 'pH 4 é quantas vezes mais ácido que pH 6?', verso: '100 vezes.' },
      { frente: 'Por que a chuva normal tem pH ≈ 5,6?', verso: 'CO₂ dissolvido forma ácido carbônico.' },
      { frente: 'Produtos da neutralização', verso: 'Sal e água.' },
      { frente: 'O que é calagem?', verso: 'Aplicação de calcário para elevar o pH de solos ácidos.' }
    ],
    referencias: [matriz, atkins]
  },
  {
    ...base, id: 'qu-organica-base', titulo: 'Química orgânica: cadeias e funções', tituloCurto: 'Química orgânica', topico: 'qu-organica-base', ordem: 15,
    duracaoMin: 55, nivel: 'intermediário', habilidades: ['CN-H24'], prerequisitos: [],
    resumoCurto: 'Por que o carbono forma tantos compostos, classificação de cadeias e as funções orgânicas mais cobradas.',
    secoes: [
      { titulo: 'O carbono é tetravalente', texto: `
O carbono faz **4 ligações** e consegue se ligar a outros carbonos formando cadeias longas, ramificadas e fechadas. Por isso existem milhões de compostos orgânicos: combustíveis, plásticos, remédios, proteínas, DNA.

Classificação das cadeias:
- **Aberta** (acíclica) ou **fechada** (cíclica); aromática quando tem anel benzênico.
- **Normal** ou **ramificada**.
- **Saturada** (só ligações simples entre carbonos) ou **insaturada** (com dupla ou tripla).
- **Homogênea** ou **heterogênea** (com heteroátomo, como O ou N, entre carbonos).
` },
      { titulo: 'Funções orgânicas: os “grupos de identidade”', texto: `
| Função | Grupo característico | Exemplo do cotidiano |
|---|---|---|
| Hidrocarboneto | só C e H | gás de cozinha, gasolina |
| Álcool | –OH em carbono saturado | etanol |
| Fenol | –OH ligado a anel aromático | desinfetantes antigos |
| Aldeído | –CHO na ponta da cadeia | formol (metanal) |
| Cetona | C=O entre carbonos | acetona (propanona) |
| Ácido carboxílico | –COOH | ácido acético (vinagre) |
| Éster | –COO– entre carbonos | aromas de frutas |
| Amina | derivada da amônia (–NH₂) | odor de peixe |
| Amida | –CONH₂ | ureia |

:::dica Como reconhecer rápido
Procure primeiro o **oxigênio** e veja com quem ele está ligado. Depois o **nitrogênio**. Hidrocarboneto é o que não tem nenhum dos dois.
:::

:::conexao
Etanol de cana (biocombustível brasileiro), polímeros e plásticos (impacto ambiental), gorduras e sabões (Biologia e saúde).
:::

:::enem
O Enem raramente pede nomenclatura completa; pede **identificar a função** numa molécula (medicamento, feromônio, aroma) ou relacionar estrutura e propriedade (solubilidade, ponto de ebulição).
:::
` }
    ],
    exercicios: [
      { pergunta: 'O vinagre tem sabor ácido por causa de qual função orgânica?', tipo: 'escolha', opcoes: ['Álcool', 'Ácido carboxílico', 'Éster', 'Cetona'], resposta: 1, dicas: ['O ácido acético tem o grupo –COOH.'], explicacao: '**Ácido carboxílico** (ácido acético, CH₃COOH).' },
      { pergunta: 'Uma cadeia com ligação dupla entre carbonos é…', tipo: 'escolha', opcoes: ['saturada', 'insaturada', 'heterogênea', 'aromática obrigatoriamente'], resposta: 1, dicas: ['Saturada = só ligações simples entre C.'], explicacao: '**Insaturada**.' }
    ],
    resumo: ['Carbono faz 4 ligações e forma cadeias.', 'Cadeias: aberta/fechada, normal/ramificada, saturada/insaturada, homogênea/heterogênea.', 'Funções são reconhecidas pelos grupos com O e N.', 'Ácido carboxílico: –COOH; álcool: –OH em C saturado; éster: –COO–.'],
    formulas: [{ nome: 'Ácido carboxílico', expressao: 'R–COOH' }, { nome: 'Éster', expressao: 'R–COO–R′' }],
    flashcards: [
      { frente: 'Quantas ligações o carbono faz?', verso: '4 (tetravalente).' },
      { frente: 'Função da acetona', verso: 'Cetona (C=O entre carbonos).' },
      { frente: 'Grupo dos ésteres', verso: '–COO– entre cadeias carbônicas; responsáveis por aromas de frutas.' },
      { frente: 'Cadeia heterogênea', verso: 'Tem heteroátomo (O, N, S…) entre carbonos.' }
    ],
    referencias: [matriz, atkins]
  },
  ...novas
];
