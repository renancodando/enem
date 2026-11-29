// Aulas de Filosofia — texto autoral. RNCWEB
import novas from './partes/filosofia-2.js';
const matriz = { texto: 'Inep — Matriz de Referência do Enem: Ciências Humanas e suas Tecnologias', url: 'https://download.inep.gov.br/download/enem/matriz_referencia.pdf' };

export default [
  {
    area: 'humanas', disciplina: 'filosofia', revisao: { status: 'pendente' },
    id: 'fl-politica', titulo: 'Filosofia política: Hobbes, Locke e Rousseau', tituloCurto: 'Contratualistas', topico: 'fl-politica', ordem: 5,
    duracaoMin: 50, nivel: 'intermediário', habilidades: ['CH-H23', 'CH-H24'], prerequisitos: [],
    resumoCurto: 'Estado de natureza, contrato social e legitimidade do poder — o trio que o Enem mais cobra em filosofia política.',
    secoes: [
      { titulo: 'A pergunta dos contratualistas', texto: `
Por que obedecemos a um governo? Para os **contratualistas**, o Estado não é natural nem vem de Deus: nasce de um **acordo (contrato)** entre pessoas que viviam num hipotético **estado de natureza** (sem governo). O que muda entre eles é como imaginam esse estado e o que o contrato deve garantir.
` },
      { titulo: 'Três respostas', texto: `
| Pensador | Estado de natureza | Contrato e Estado |
|---|---|---|
| **Thomas Hobbes** (Leviatã, 1651) | “guerra de todos contra todos”; medo e insegurança | entrega da liberdade a um soberano forte em troca de segurança (defesa do absolutismo) |
| **John Locke** (Segundo Tratado, 1689) | relativa paz; direitos naturais à vida, liberdade e propriedade | governo limitado para proteger esses direitos; **direito de resistência** contra o tirano (base do liberalismo) |
| **Jean-Jacques Rousseau** (Do Contrato Social, 1762) | ser humano naturalmente bom; a propriedade e a sociedade o corrompem | soberania do povo; leis expressam a **vontade geral** (democracia participativa) |

:::analogia
Hobbes: “prefiro um síndico com poder total a viver num prédio sem regras”. Locke: “o síndico existe para proteger meus direitos; se violá-los, a gente troca”. Rousseau: “as regras do prédio devem ser decididas por todos os moradores em assembleia”.
:::
` },
      { titulo: 'Como cai', texto: `
:::enem
O Enem apresenta um trecho (às vezes sem dizer o autor) e pede para reconhecer a ideia central. Palavras-chave ajudam: **medo, guerra, soberano absoluto** → Hobbes; **propriedade, direitos naturais, resistência** → Locke; **vontade geral, bondade natural, desigualdade** → Rousseau.
:::

:::conexao
Iluminismo e Revolução Francesa (História), separação de poderes de Montesquieu, cidadania e democracia (Sociologia).
:::
` }
    ],
    exercicios: [
      { pergunta: '“O homem nasce livre, e por toda parte encontra-se a ferros.” A frase está associada a…', tipo: 'escolha', opcoes: ['Hobbes', 'Locke', 'Rousseau'], resposta: 2, dicas: ['Bondade natural corrompida pela sociedade.'], explicacao: '**Rousseau**, abertura de “Do Contrato Social”.' },
      { pergunta: 'Qual contratualista defende o direito de resistência ao governante que viola direitos naturais?', tipo: 'escolha', opcoes: ['Hobbes', 'Locke', 'Rousseau'], resposta: 1, dicas: ['Base do liberalismo político.'], explicacao: '**Locke**.' }
    ],
    resumo: ['Contratualismo: o Estado nasce de um acordo, não da natureza ou de Deus.', 'Hobbes: estado de natureza violento; soberano forte (absolutismo).', 'Locke: direitos naturais (vida, liberdade, propriedade); governo limitado; resistência.', 'Rousseau: bondade natural; vontade geral; soberania popular.'],
    formulas: [],
    flashcards: [
      { frente: 'Obra principal de Hobbes', verso: 'Leviatã (1651).' },
      { frente: 'Direitos naturais segundo Locke', verso: 'Vida, liberdade e propriedade.' },
      { frente: 'Vontade geral', verso: 'Conceito de Rousseau: interesse comum do corpo político, base da soberania popular.' },
      { frente: '“Guerra de todos contra todos”', verso: 'Estado de natureza segundo Hobbes.' }
    ],
    referencias: [matriz, { texto: 'CHAUI, M. Convite à Filosofia. São Paulo: Ática.' }, { texto: 'ROUSSEAU, J.-J. Do Contrato Social (domínio público).', url: 'http://www.dominiopublico.gov.br' }]
  },
  ...novas
];
