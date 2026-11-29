// Núcleo dos geradores de questões: sorteio determinístico, formatação e montagem das alternativas. RNCWEB
// A mesma semente sempre gera a mesma questão — assim o histórico de tentativas continua apontando para o mesmo enunciado.

export function criarSorteio(texto) {
  let h = 1779033703 ^ texto.length;
  for (let i = 0; i < texto.length; i++) {
    h = Math.imul(h ^ texto.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  const r = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  r.int = (min, max) => min + Math.floor(r() * (max - min + 1));
  r.escolha = (lista) => lista[Math.floor(r() * lista.length)];
  r.passo = (min, max, passo) => min + passo * Math.floor(r() * (Math.floor((max - min) / passo) + 1));
  return r;
}

// toLocaleString com opções cria um Intl.NumberFormat novo a cada chamada — com 8 mil questões isso custava segundos
const formatadores = new Map();
const formatador = (min, max) => {
  const chave = min * 10 + max;
  if (!formatadores.has(chave)) formatadores.set(chave, new Intl.NumberFormat('pt-BR', { minimumFractionDigits: min, maximumFractionDigits: max }));
  return formatadores.get(chave);
};
export const num = (v, casas = 2) => formatador(0, casas).format(Math.round(v * 10 ** casas) / 10 ** casas);
export const real = (v) => `R$ ${formatador(2, 2).format(v)}`;
export const pct = (v, casas = 1) => `${num(v, casas)}%`;

// certo + erros [{ valor, porque }] → 5 alternativas embaralhadas, sem repetição de texto
export function montarAlternativas(r, certo, erros, formatar, { negativos = false } = {}) {
  const usados = new Set([formatar(certo)]);
  const opcoes = [{ texto: formatar(certo), porque: 'Correta.', certa: true }];
  for (const e of erros) {
    if (opcoes.length === 5) break;
    if (!Number.isFinite(e.valor) || (e.valor < 0 && !negativos)) continue;
    const t = formatar(e.valor);
    if (usados.has(t)) continue;
    usados.add(t);
    opcoes.push({ texto: t, porque: e.porque });
  }
  // reserva: valores vizinhos, explicados como tal (só entram se os erros típicos coincidirem entre si)
  const fatores = [1.25, 0.8, 1.5, 0.5, 2, 0.75, 1.1, 0.9];
  for (let k = 0; opcoes.length < 5 && k < fatores.length; k++) {
    const t = formatar(certo * fatores[k]);
    if (usados.has(t)) continue;
    usados.add(t);
    opcoes.push({ texto: t, porque: 'Não corresponde a nenhuma etapa correta do cálculo; confira as operações.' });
  }
  // quando o certo é 0 (ou muito pequeno), multiplicar não gera nada novo: vizinhos somados resolvem
  for (const d of [1, 2, 5, 10, 3, 4, 25, -1, -2, -5]) {
    if (opcoes.length === 5) break;
    if (certo + d < 0 && !negativos) continue;
    const t = formatar(certo + d);
    if (usados.has(t)) continue;
    usados.add(t);
    opcoes.push({ texto: t, porque: 'Não corresponde a nenhuma etapa correta do cálculo; confira as operações.' });
  }
  for (let i = opcoes.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [opcoes[i], opcoes[j]] = [opcoes[j], opcoes[i]];
  }
  return {
    alternativas: opcoes.map((o) => o.texto),
    correta: opcoes.findIndex((o) => o.certa),
    porQue: opcoes.map((o) => o.porque)
  };
}

// alternativas textuais (conceituais): a certa + 4 erradas fixas
export function montarTextuais(r, certa, erradas) {
  const opcoes = [{ texto: certa.texto, porque: certa.porque ?? 'Correta.', certa: true }, ...erradas.slice(0, 4)];
  for (let i = opcoes.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [opcoes[i], opcoes[j]] = [opcoes[j], opcoes[i]];
  }
  return { alternativas: opcoes.map((o) => o.texto), correta: opcoes.findIndex((o) => o.certa), porQue: opcoes.map((o) => o.porque) };
}

export const NOMES = ['Ana', 'Bruno', 'Carla', 'Diego', 'Elisa', 'Felipe', 'Gabriela', 'Heitor', 'Iara', 'João', 'Karina', 'Lucas', 'Marina', 'Nicolas', 'Olívia', 'Paulo', 'Rafaela', 'Sérgio', 'Tainá', 'Vítor'];
export const CIDADES = ['Teresina', 'Manaus', 'Curitiba', 'Recife', 'Goiânia', 'Belém', 'Porto Alegre', 'Salvador', 'Fortaleza', 'Campo Grande', 'Natal', 'Florianópolis', 'São Luís', 'Cuiabá', 'Palmas'];
