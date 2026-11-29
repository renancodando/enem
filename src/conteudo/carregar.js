// Carregamento sob demanda: cada disciplina vira um pedaço separado no build. RNCWEB
import { INDICE } from './indice.gerado.js';

const modulosAulas = import.meta.glob('./aulas/*.js');
const modulosQuestoes = import.meta.glob('./questoes/*.js');
const modulosMapas = import.meta.glob('./mapas/*.js');

const cache = new Map();

async function carregarModulo(mapa, caminho) {
  if (!mapa[caminho]) return [];
  if (!cache.has(caminho)) cache.set(caminho, mapa[caminho]().then((m) => m.default));
  return cache.get(caminho);
}

export const metaAula = (id) => INDICE.aulas.find((a) => a.id === id);

export async function carregarAula(id) {
  const meta = metaAula(id);
  if (!meta) return null;
  const aulas = await carregarModulo(modulosAulas, `./aulas/${meta.arquivo}.js`);
  return aulas.find((a) => a.id === id) ?? null;
}

export async function carregarAulasDoArquivo(arquivo) {
  return carregarModulo(modulosAulas, `./aulas/${arquivo}.js`);
}

const geradores = () => import('./geradores/index.js');

// geradas só entram quando pedidas: busca global e páginas de aula ficam com as autorais escritas à mão
export async function carregarQuestoes(disciplinas = INDICE.arquivosQuestoes, { geradas = false } = {}) {
  const listas = await Promise.all(disciplinas.filter((d) => INDICE.arquivosQuestoes.includes(d)).map((d) => carregarModulo(modulosQuestoes, `./questoes/${d}.js`)));
  if (!geradas) return listas.flat();
  const g = await geradores();
  const extras = [];
  for (const d of disciplinas) extras.push(...(await g.questoesGeradasSemTravar(d)));
  return [...listas.flat(), ...extras];
}

export async function carregarQuestoesPorId(ids) {
  const escritas = ids.filter((id) => !id.startsWith('g-'));
  const prefixos = new Set(escritas.map((id) => id.split('-')[0]));
  const todas = await carregarQuestoes(INDICE.arquivosQuestoes.filter((d) => prefixos.has(PREFIXO_QUESTAO[d] ?? d)));
  const mapa = new Map(todas.map((q) => [q.id, q]));
  if (escritas.length < ids.length) {
    const g = await geradores();
    for (const id of ids) if (id.startsWith('g-')) { const q = g.questaoGeradaPorId(id); if (q) mapa.set(id, q); }
  }
  return ids.map((id) => mapa.get(id)).filter(Boolean);
}

// prefixo do id da questão → arquivo, pra não carregar o banco inteiro quando só precisamos de algumas
export const PREFIXO_QUESTAO = {
  matematica: 'mt', fisica: 'fi', quimica: 'qu', biologia: 'bi', historia: 'hi', geografia: 'ge',
  filosofia: 'fl', sociologia: 'so', portugues: 'pt', literatura: 'li', ingles: 'in', espanhol: 'es', artes: 'ar', 'educacao-fisica': 'ef', tic: 'ti'
};

export async function carregarMapa(id) {
  const meta = INDICE.mapas.find((m) => m.id === id);
  if (!meta) return null;
  return (await carregarModulo(modulosMapas, `./mapas/${meta.arquivo}.js`)).find((m) => m.id === id) ?? null;
}

export async function carregarMapas() {
  const listas = await Promise.all(Object.keys(modulosMapas).map((c) => carregarModulo(modulosMapas, c)));
  return listas.flat();
}

export async function carregarTodoConteudo(aoProgredir) {
  const tarefas = [
    ...Object.keys(modulosAulas).map((c) => () => carregarModulo(modulosAulas, c)),
    ...Object.keys(modulosQuestoes).map((c) => () => carregarModulo(modulosQuestoes, c)),
    ...Object.keys(modulosMapas).map((c) => () => carregarModulo(modulosMapas, c)),
    () => import('./redacao/temas.js'), () => import('./redacao/repertorio.js'), () => import('./redacao/modelos.js'),
    () => import('./glossario.js'), () => import('./linha-tempo.js'), () => import('./elementos.js'), () => import('./flashcards.js')
  ];
  let feitas = 0;
  for (const tarefa of tarefas) {
    await tarefa();
    aoProgredir?.(++feitas / tarefas.length);
  }
}

export const pacotesDisponiveis = () => ({
  aulas: Object.keys(modulosAulas).map((c) => c.replace('./aulas/', '').replace('.js', '')),
  questoes: Object.keys(modulosQuestoes).map((c) => c.replace('./questoes/', '').replace('.js', ''))
});

export async function baixarPacote(tipo, nome) {
  if (tipo === 'aulas') return carregarModulo(modulosAulas, `./aulas/${nome}.js`);
  if (tipo === 'questoes') return carregarModulo(modulosQuestoes, `./questoes/${nome}.js`);
  return null;
}
// RNCWEB
