// RNCWEB — utilidades de data, número e texto
const DIA_MS = 86_400_000;

export const hoje = () => paraDia(new Date());

export function paraDia(data) {
  const d = data instanceof Date ? data : new Date(data);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function deDia(dia) {
  const [a, m, d] = dia.split('-').map(Number);
  return new Date(a, m - 1, d);
}

export const somarDias = (dia, n) => {
  const d = deDia(dia);
  d.setDate(d.getDate() + n);
  return paraDia(d);
};

export const diferencaDias = (a, b) => Math.round((deDia(b) - deDia(a)) / DIA_MS);

export function intervaloDias(inicio, fim) {
  const dias = [];
  for (let d = inicio; d <= fim; d = somarDias(d, 1)) dias.push(d);
  return dias;
}

const NOMES_DIA = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const NOMES_MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
export const nomeDiaSemana = (dia) => NOMES_DIA[deDia(dia).getDay()];
export const nomeMes = (i) => NOMES_MES[i];

export function rotuloDiaRelativo(dia) {
  const diff = diferencaDias(hoje(), dia);
  if (diff === 0) return 'Hoje';
  if (diff === 1) return 'Amanhã';
  if (diff === -1) return 'Ontem';
  if (diff > 1 && diff < 7) return nomeDiaSemana(dia);
  return formatarData(dia, { curta: true });
}

// toLocaleDateString com opções cria um Intl novo a cada chamada; o calendário da Jornada chama isso centenas de vezes
const formatadoresData = new Map();
export function formatarData(entrada, { curta = false, hora = false } = {}) {
  const d = typeof entrada === 'string' && entrada.length === 10 ? deDia(entrada) : new Date(entrada);
  const chave = `${curta}${hora}`;
  if (!formatadoresData.has(chave)) {
    const opcoes = curta ? { day: '2-digit', month: 'short' } : { day: '2-digit', month: 'long', year: 'numeric' };
    if (hora) Object.assign(opcoes, { hour: '2-digit', minute: '2-digit' });
    formatadoresData.set(chave, new Intl.DateTimeFormat('pt-BR', opcoes));
  }
  return formatadoresData.get(chave).format(d).replace('.', '');
}

const formatadorNumero = new Intl.NumberFormat('pt-BR');
export const formatarNumero = (n) => formatadorNumero.format(Math.round(n));
export const formatarPercentual = (fracao, casas = 0) => `${(fracao * 100).toFixed(casas).replace('.', ',')}%`;

export function formatarDuracao(ms, { compacta = false } = {}) {
  const totalMin = Math.floor(ms / 60_000);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  if (compacta) return h ? `${h}h${m ? String(m).padStart(2, '0') : ''}` : `${m}min`;
  if (!h) return `${m} min`;
  return m ? `${h} h ${m} min` : `${h} h`;
}

export function formatarRelogio(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const seg = s % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(seg).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

export const normalizar = (texto) =>
  String(texto ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

export const idAleatorio = (prefixo = '') =>
  prefixo + (crypto.randomUUID ? crypto.randomUUID().slice(0, 8) : Math.random().toString(36).slice(2, 10)) + Date.now().toString(36).slice(-4);

export const limitar = (v, min, max) => Math.min(max, Math.max(min, v));

export function embaralhar(lista, semente) {
  const copia = [...lista];
  let s = semente ?? Math.floor(Math.random() * 2 ** 31);
  const aleatorio = () => ((s = (s * 1103515245 + 12345) % 2 ** 31) / 2 ** 31);
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(aleatorio() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export function agrupar(lista, chave) {
  const mapa = new Map();
  for (const item of lista) {
    const k = typeof chave === 'function' ? chave(item) : item[chave];
    if (!mapa.has(k)) mapa.set(k, []);
    mapa.get(k).push(item);
  }
  return mapa;
}

export function debounce(fn, espera = 250) {
  let t;
  const envolvida = (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), espera);
  };
  envolvida.cancelar = () => clearTimeout(t);
  return envolvida;
}

export const plural = (n, singular, pluralForma = singular + 's') => `${formatarNumero(n)} ${n === 1 ? singular : pluralForma}`;

export function baixarArquivo(nome, conteudo, tipo = 'application/json') {
  const blob = conteudo instanceof Blob ? conteudo : new Blob([conteudo], { type: tipo });
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), { href: url, download: nome });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
