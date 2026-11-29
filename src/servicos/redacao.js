// Análise automática da redação: SÓ aspectos verificáveis por regra. Não atribui nota e diz o que não consegue avaliar.
import { obter, salvar, todos, remover } from '../nucleo/banco.js';
import { hoje, idAleatorio, normalizar } from '../nucleo/util.js';
import { registrarAcao, XP } from './registro.js';

// uma linha manuscrita da folha oficial comporta, em média, algo entre 60 e 80 caracteres; usamos 70 como estimativa
export const CARACTERES_POR_LINHA = 70;
export const LINHAS_FOLHA = 30;
export const LINHAS_MINIMAS = 8;

export const CONECTIVOS = {
  adicao: ['além disso', 'ademais', 'outrossim', 'também', 'não só', 'bem como', 'somado a isso', 'acrescenta-se', 'em adição'],
  oposicao: ['entretanto', 'contudo', 'todavia', 'no entanto', 'porém', 'embora', 'apesar de', 'em contrapartida', 'por outro lado', 'ainda que', 'mesmo que'],
  causa: ['porque', 'pois', 'visto que', 'uma vez que', 'já que', 'dado que', 'em virtude de', 'devido a', 'haja vista', 'em razão de'],
  consequencia: ['portanto', 'logo', 'por isso', 'assim', 'dessa forma', 'desse modo', 'consequentemente', 'por conseguinte', 'de modo que', 'em decorrência'],
  exemplificacao: ['por exemplo', 'como exemplo', 'a exemplo de', 'é o caso de', 'como demonstra', 'segundo', 'conforme', 'de acordo com'],
  conclusao: ['em suma', 'em síntese', 'portanto', 'diante disso', 'diante do exposto', 'dessarte', 'por fim', 'enfim', 'conclui-se', 'logo'],
  sequencia: ['primeiramente', 'em primeiro lugar', 'em segundo lugar', 'inicialmente', 'em seguida', 'posteriormente', 'paralelamente', 'nesse sentido', 'nesse contexto', 'sob essa ótica']
};

const ORALIDADE = ['pra', 'pro', 'tá', 'né', 'a gente', 'tipo assim', 'vc', 'você', 'galera', 'beleza', 'daí', 'meio que'];
const PRIMEIRA_PESSOA = ['eu', 'meu', 'minha', 'meus', 'minhas', 'acho', 'acredito', 'penso que', 'na minha opinião'];
const AGENTES = ['governo', 'estado', 'ministério', 'ministerio', 'poder público', 'poder legislativo', 'poder executivo', 'congresso', 'prefeitura', 'secretaria', 'escola', 'escolas', 'instituições de ensino', 'mídia', 'imprensa', 'ongs', 'organizações não governamentais', 'sociedade civil', 'família', 'famílias', 'empresas', 'iniciativa privada', 'universidades', 'sus', 'anatel', 'mec', 'judiciário', 'câmara', 'senado', 'conselho'];
const ACAO = ['deve', 'devem', 'cabe ao', 'cabe à', 'cabe aos', 'compete ao', 'compete à', 'é necessário que', 'é preciso que', 'é fundamental que', 'é imprescindível que', 'precisa', 'precisam', 'necessita', 'urge que'];
const MEIO = ['por meio de', 'por meio da', 'por meio do', 'mediante', 'através de', 'através da', 'através do', 'por intermédio', 'com o auxílio', 'com o apoio', 'via ', 'a partir de', 'com a criação', 'com a implementação'];
const FINALIDADE = ['a fim de', 'para que', 'com o intuito de', 'com o objetivo de', 'com a finalidade de', 'visando', 'de modo a', 'de forma a', 'para garantir', 'para assegurar', 'para promover', 'para reduzir', 'para combater', 'para ampliar', 'para mitigar'];
const DETALHAMENTO = ['ou seja', 'isto é', 'a exemplo de', 'tais como', 'por exemplo', 'especialmente', 'sobretudo', 'principalmente', 'como as ', 'como os ', ' – ', ' ('];
const VAZIAS = new Set('a o as os um uma uns umas de da do das dos em na no nas nos por para pra com sem que e ou mas se como mais menos muito muita muitos muitas isso isto esse essa esses essas este esta estes estas aquele aquela ao aos à às pelo pela pelos pelas seu sua seus suas ser são foi está estão há tem têm sobre entre também já ainda quando onde qual quais cada todo toda todos todas outro outra outros outras forma modo maneira ter sendo pode podem assim dessa desse deste desta nessa nesse neste nesta brasil brasileira brasileiro sociedade'.split(' '));

const contem = (texto, termo) => new RegExp(`(^|[^\\p{L}])${termo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=[^\\p{L}]|$)`, 'iu').test(texto);
const contar = (texto, termo) => (texto.match(new RegExp(`(^|[^\\p{L}])${termo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=[^\\p{L}]|$)`, 'giu')) ?? []).length;

export function paragrafos(texto) {
  return texto.split(/\n\s*\n|\n/).map((p) => p.trim()).filter(Boolean);
}

export function estimarLinhas(texto) {
  return paragrafos(texto).reduce((s, p) => s + Math.max(1, Math.ceil(p.length / CARACTERES_POR_LINHA)), 0);
}

function shingles(texto, n = 8) {
  const palavras = normalizar(texto).replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
  const conjunto = new Set();
  for (let i = 0; i + n <= palavras.length; i++) conjunto.add(palavras.slice(i, i + n).join(' '));
  return conjunto;
}

export function analisarRedacao(texto, { tema = '', motivadores = [] } = {}) {
  const limpo = texto.trim();
  const pars = paragrafos(limpo);
  const palavras = limpo.split(/\s+/).filter(Boolean);
  const frases = limpo.split(/[.!?]+(\s|$)/).map((f) => f?.trim()).filter((f) => f && f.length > 3);
  const linhas = estimarLinhas(limpo);
  const minusculo = limpo.toLowerCase();

  const conectivosUsados = {};
  for (const [categoria, lista] of Object.entries(CONECTIVOS)) {
    const achados = lista.filter((c) => contem(minusculo, c));
    if (achados.length) conectivosUsados[categoria] = achados;
  }
  const totalConectivosDistintos = new Set(Object.values(conectivosUsados).flat()).size;
  const inicioSemConectivo = pars.slice(1).map((p, i) => ({ i: i + 2, ok: Object.values(CONECTIVOS).flat().some((c) => normalizar(p).startsWith(normalizar(c))) })).filter((x) => !x.ok).map((x) => x.i);

  const frequencia = new Map();
  for (const p of normalizar(limpo).replace(/[^\p{L}\s-]/gu, ' ').split(/\s+/)) {
    if (p.length < 5 || VAZIAS.has(p)) continue;
    frequencia.set(p, (frequencia.get(p) ?? 0) + 1);
  }
  const repeticoes = [...frequencia].filter(([, n]) => n >= 4).sort((a, b) => b[1] - a[1]).slice(0, 6);

  const oralidade = ORALIDADE.map((t) => [t, contar(minusculo, t)]).filter(([, n]) => n);
  const primeiraPessoa = PRIMEIRA_PESSOA.map((t) => [t, contar(minusculo, t)]).filter(([, n]) => n);

  const conclusao = (pars.at(-1) ?? '').toLowerCase();
  const proposta = {
    agente: AGENTES.filter((a) => contem(conclusao, a)),
    acao: ACAO.filter((a) => contem(conclusao, a.trim())),
    meio: MEIO.filter((a) => conclusao.includes(a)),
    finalidade: FINALIDADE.filter((a) => contem(conclusao, a)),
    detalhamento: DETALHAMENTO.filter((a) => conclusao.includes(a))
  };
  const elementosProposta = Object.values(proposta).filter((l) => l.length).length;

  const palavrasTema = [...new Set(normalizar(tema).replace(/[^\p{L}\s]/gu, ' ').split(/\s+/).filter((p) => p.length > 4 && !VAZIAS.has(p)))];
  const introducao = normalizar(pars[0] ?? '');
  const temaNaIntroducao = palavrasTema.filter((p) => introducao.includes(p.slice(0, Math.max(5, p.length - 2))));

  let linhasCopiadas = 0;
  if (motivadores.length) {
    const base = new Set(motivadores.flatMap((m) => [...shingles(m)]));
    const meus = [...shingles(limpo)];
    const copiados = meus.filter((s) => base.has(s)).length;
    linhasCopiadas = Math.round((copiados * 8) / Math.max(1, palavras.length) * linhas);
  }

  const alertas = [];
  if (linhas < LINHAS_MINIMAS) alertas.push({ nivel: 'grave', texto: `Texto com cerca de ${linhas} linha(s). Redações com até 7 linhas recebem nota zero (texto insuficiente).` });
  if (linhas > LINHAS_FOLHA) alertas.push({ nivel: 'grave', texto: `Estimativa de ${linhas} linhas: passa das 30 linhas da folha oficial. O que não cabe na folha não é corrigido.` });
  if (pars.length < 3) alertas.push({ nivel: 'atencao', texto: `Só ${pars.length} parágrafo(s). O formato mais seguro tem introdução, dois desenvolvimentos e conclusão (4 parágrafos).` });
  if (pars.length > 6) alertas.push({ nivel: 'atencao', texto: `${pars.length} parágrafos: parágrafos muito curtos costumam ter argumentos pouco desenvolvidos.` });
  if (oralidade.length) alertas.push({ nivel: 'atencao', texto: `Marcas de oralidade/informalidade: ${oralidade.map(([t, n]) => `“${t}” (${n}×)`).join(', ')}.` });
  if (primeiraPessoa.length) alertas.push({ nivel: 'dica', texto: `Primeira pessoa: ${primeiraPessoa.map(([t]) => `“${t}”`).join(', ')}. Não zera, mas o texto impessoal soa mais argumentativo.` });
  if (repeticoes.length) alertas.push({ nivel: 'dica', texto: `Palavras muito repetidas: ${repeticoes.map(([p, n]) => `“${p}” (${n}×)`).join(', ')}. Use sinônimos e pronomes.` });
  if (totalConectivosDistintos < 5) alertas.push({ nivel: 'atencao', texto: `Apenas ${totalConectivosDistintos} conectivo(s) diferente(s) da nossa lista. A Competência 4 valoriza repertório variado de recursos coesivos.` });
  if (inicioSemConectivo.length) alertas.push({ nivel: 'dica', texto: `Parágrafo(s) ${inicioSemConectivo.join(', ')} começa(m) sem conectivo de ligação. Articular a abertura dos parágrafos ajuda a progressão.` });
  if (pars.length >= 3 && elementosProposta < 5) {
    const faltam = Object.entries(proposta).filter(([, l]) => !l.length).map(([k]) => k);
    alertas.push({ nivel: 'atencao', texto: `Na conclusão não identificamos: ${faltam.join(', ')}. A proposta completa tem agente, ação, meio/modo, finalidade e detalhamento.` });
  }
  if (palavrasTema.length && !temaNaIntroducao.length) alertas.push({ nivel: 'atencao', texto: 'Nenhuma palavra-chave do tema apareceu na introdução. Retome o recorte do tema logo no início para evitar tangenciamento.' });
  if (linhasCopiadas >= 3) alertas.push({ nivel: 'grave', texto: `Cerca de ${linhasCopiadas} linha(s) parecem copiadas dos textos motivadores. Trechos copiados são desconsiderados na contagem de linhas.` });

  return {
    palavras: palavras.length, caracteres: limpo.length, paragrafos: pars.length, frases: frases.length,
    palavrasPorFrase: frases.length ? palavras.length / frases.length : 0, linhas,
    conectivosUsados, totalConectivosDistintos, repeticoes, oralidade, primeiraPessoa, proposta, elementosProposta,
    temaNaIntroducao, palavrasTema, linhasCopiadas, alertas
  };
}

export const LIMITACOES = [
  'Não avalia se você compreendeu o tema nem se houve tangenciamento ou fuga — isso exige leitura humana.',
  'Não verifica ortografia, acentuação, concordância ou regência de forma completa.',
  'Não mede a qualidade dos argumentos, a pertinência do repertório nem a autoria.',
  'Detecta elementos da proposta por palavras típicas; uma proposta pode estar completa com outras palavras (e vice-versa).',
  'A contagem de linhas é uma estimativa: depende do tamanho da sua letra na folha oficial.'
];

export const NIVEIS_COMPETENCIA = {
  1: ['Desconhece a modalidade escrita formal.', 'Domínio precário: desvios gramaticais e de convenções frequentes e diversificados.', 'Domínio insuficiente: muitos desvios.', 'Domínio mediano: alguns desvios.', 'Bom domínio: poucos desvios.', 'Excelente domínio: desvios só como excepcionalidade e sem reincidência.'],
  2: ['Fuga ao tema ou não atendimento ao tipo dissertativo-argumentativo (anula a redação).', 'Tangencia o tema ou domínio precário do tipo textual.', 'Abordagem completa do tema, mas com cópia de motivadores ou domínio insuficiente do tipo textual.', 'Argumentação previsível e domínio mediano do tipo textual.', 'Argumentação consistente e bom domínio do tipo textual.', 'Argumentação consistente, repertório sociocultural produtivo e excelente domínio do tipo textual.'],
  3: ['Informações não relacionadas ao tema e sem defesa de ponto de vista.', 'Informações pouco relacionadas ao tema ou incoerentes, sem defesa clara de ponto de vista.', 'Informações relacionadas, mas desorganizadas ou contraditórias, limitadas aos motivadores.', 'Informações relacionadas, limitadas aos motivadores e pouco organizadas.', 'Informações organizadas, com indícios de autoria.', 'Informações consistentes e organizadas, configurando autoria.'],
  4: ['Não articula as informações.', 'Articulação precária das partes do texto.', 'Articulação insuficiente, com muitas inadequações e repertório coesivo limitado.', 'Articulação mediana, com inadequações e repertório coesivo pouco diversificado.', 'Articulação com poucas inadequações e repertório coesivo diversificado.', 'Articulação excelente e repertório coesivo diversificado.'],
  5: ['Não apresenta proposta ou ela não se relaciona ao tema/assunto.', 'Proposta vaga, precária ou relacionada apenas ao assunto.', 'Proposta insuficiente ou não articulada com a discussão.', 'Proposta mediana, relacionada ao tema e articulada à discussão.', 'Proposta bem elaborada, relacionada ao tema e articulada à discussão.', 'Proposta muito bem elaborada, detalhada, relacionada ao tema e articulada à discussão.']
};

export const NOMES_COMPETENCIAS = {
  1: 'Domínio da escrita formal', 2: 'Compreensão do tema e tipo textual', 3: 'Seleção e organização de argumentos', 4: 'Coesão e mecanismos linguísticos', 5: 'Proposta de intervenção'
};

export async function salvarRascunho(redacao) {
  const agora = Date.now();
  const r = { id: redacao.id ?? idAleatorio('red-'), criadaEm: redacao.criadaEm ?? agora, status: 'rascunho', ...redacao, atualizadaEm: agora };
  await salvar('redacoes', r);
  return r;
}

export async function finalizarRedacao(redacao, analise, autoavaliacao) {
  const r = { ...redacao, status: 'finalizada', finalizadaEm: Date.now(), dia: hoje(), analise, autoavaliacao };
  await salvar('redacoes', r);
  if (analise.linhas >= LINHAS_MINIMAS) {
    await registrarAcao('redacao', { xp: XP.redacao, descricao: `Escreveu uma redação: ${redacao.temaTitulo ?? 'tema livre'}`, refId: r.id, duracaoMs: redacao.tempoMs ?? 0, disciplina: 'redacao', area: 'redacao' });
  }
  return r;
}

export const listarRedacoes = async () => (await todos('redacoes')).sort((a, b) => b.atualizadaEm - a.atualizadaEm);
export const obterRedacao = (id) => obter('redacoes', id);
export const excluirRedacao = (id) => remover('redacoes', id);
// RNCWEB
