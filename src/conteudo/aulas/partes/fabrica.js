// Fábrica de aulas: disciplina, área, ordem e habilidades saem da matriz de tópicos, não são redigitados. RNCWEB
import { TOPICOS } from '../../topicos.js';
import { DISCIPLINAS } from '../../catalogo.js';

const posicao = new Map(Object.entries(TOPICOS).flatMap(([d, lista]) => lista.map((t, i) => [t.id, { d, i, t }])));

export function aula(topico, dados) {
  const p = posicao.get(topico);
  if (!p) throw new Error(`Tópico inexistente: ${topico}`);
  const { flashcards = [], exercicios = [], ...resto } = dados;
  return {
    id: topico, topico, disciplina: p.d, area: DISCIPLINAS[p.d].area, ordem: p.i + 1,
    habilidades: p.t.h, prerequisitos: [], duracaoMin: 35, nivel: p.t.base ? 'básico' : 'intermediário',
    tituloCurto: p.t.nome, formulas: [], resumo: [], revisao: { status: 'pendente' },
    ...resto,
    exercicios,
    flashcards: flashcards.map((c) => (Array.isArray(c) ? { frente: c[0], verso: c[1] } : c))
  };
}

export const escolha = (pergunta, opcoes, resposta, explicacao, dicas = []) => ({ pergunta, tipo: 'escolha', opcoes, resposta, dicas, explicacao });
export const numero = (pergunta, resposta, explicacao, { unidade, tolerancia, dicas = [] } = {}) => ({ pergunta, tipo: 'numero', resposta, unidade, tolerancia, dicas, explicacao });
export const formula = (nome, expressao, explicacao) => ({ nome, expressao, explicacao });

export const REF = {
  matrizMT: { texto: 'Inep — Matriz de Referência do Enem: Matemática e suas Tecnologias', url: 'https://download.inep.gov.br/download/enem/matriz_referencia.pdf' },
  matrizCN: { texto: 'Inep — Matriz de Referência do Enem: Ciências da Natureza e suas Tecnologias', url: 'https://download.inep.gov.br/download/enem/matriz_referencia.pdf' },
  matrizCH: { texto: 'Inep — Matriz de Referência do Enem: Ciências Humanas e suas Tecnologias', url: 'https://download.inep.gov.br/download/enem/matriz_referencia.pdf' },
  matrizLC: { texto: 'Inep — Matriz de Referência do Enem: Linguagens, Códigos e suas Tecnologias', url: 'https://download.inep.gov.br/download/enem/matriz_referencia.pdf' },
  cartilha: { texto: 'Inep — A Redação no Enem: Cartilha do Participante (edição vigente)', url: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/outros-documentos' },
  bncc: { texto: 'Ministério da Educação — Base Nacional Comum Curricular (BNCC), Ensino Médio', url: 'http://basenacionalcomum.mec.gov.br/' },
  iezzi: { texto: 'IEZZI, G. et al. Fundamentos de Matemática Elementar. São Paulo: Atual.' },
  halliday: { texto: 'HALLIDAY, D.; RESNICK, R.; WALKER, J. Fundamentos de Física. Rio de Janeiro: LTC.' },
  atkins: { texto: 'ATKINS, P.; JONES, L. Princípios de Química. Porto Alegre: Bookman.' },
  iupac: { texto: 'IUPAC — Tabela Periódica dos Elementos (versão vigente)', url: 'https://iupac.org/what-we-do/periodic-table-of-elements/' },
  amabis: { texto: 'AMABIS, J. M.; MARTHO, G. R. Biologia Moderna. São Paulo: Moderna.' },
  campbell: { texto: 'URRY, L. A. et al. Biologia de Campbell. Porto Alegre: Artmed.' },
  ibge: { texto: 'IBGE — Instituto Brasileiro de Geografia e Estatística', url: 'https://www.ibge.gov.br/' },
  ibgeEducA: { texto: 'IBGE Educa — conteúdos para professores e estudantes', url: 'https://educa.ibge.gov.br/' },
  fausto: { texto: 'FAUSTO, B. História do Brasil. São Paulo: Edusp.' },
  hobsbawm: { texto: 'HOBSBAWM, E. A Era dos Extremos: o breve século XX. São Paulo: Companhia das Letras.' },
  schwarcz: { texto: 'SCHWARCZ, L. M.; STARLING, H. M. Brasil: uma biografia. São Paulo: Companhia das Letras.' },
  constituicao: { texto: 'BRASIL. Constituição da República Federativa do Brasil de 1988', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' },
  chaui: { texto: 'CHAUI, M. Convite à Filosofia. São Paulo: Ática.' },
  marcondes: { texto: 'MARCONDES, D. Iniciação à História da Filosofia. Rio de Janeiro: Zahar.' },
  giddens: { texto: 'GIDDENS, A. Sociologia. Porto Alegre: Penso.' },
  bechara: { texto: 'BECHARA, E. Moderna Gramática Portuguesa. Rio de Janeiro: Nova Fronteira.' },
  bosi: { texto: 'BOSI, A. História Concisa da Literatura Brasileira. São Paulo: Cultrix.' },
  dominio: { texto: 'Domínio Público — biblioteca digital do MEC (obras literárias em domínio público)', url: 'http://www.dominiopublico.gov.br/' },
  koch: { texto: 'KOCH, I. V. A Coesão Textual. São Paulo: Contexto.' }
};
