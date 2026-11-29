// Planejador adaptativo sem IA: distribuição ponderada (stride scheduling) por nível declarado, desempenho real e peso de cada disciplina na prova.
import { obter, salvar, salvarVarios, todos, remover } from '../nucleo/banco.js';
import { emitir } from '../nucleo/eventos.js';
import { hoje, somarDias, deDia, diferencaDias } from '../nucleo/util.js';
import { INDICE } from '../conteudo/indice.gerado.js';
import { nomeDisciplina, DISCIPLINAS } from '../conteudo/catalogo.js';
import { topicoPorId } from '../conteudo/topicos.js';
import { obterPerfil } from './perfil.js';
import { registrarAcao, XP } from './registro.js';

const HORIZONTE_DIAS = 21;

// fração aproximada de questões de cada disciplina dentro da sua área na prova
export const PESO_DISCIPLINA = {
  portugues: .5, literatura: .18, ingles: .11, espanhol: .11, artes: .1, 'educacao-fisica': .05, tic: .06,
  historia: .4, geografia: .34, filosofia: .13, sociologia: .13,
  biologia: .36, quimica: .32, fisica: .32,
  matematica: 1, redacao: .8
};

export function pesoArea(area, perfil, desempenho = {}) {
  const nivel = perfil.niveis?.[area] ?? 3;
  let peso = 6 - nivel;
  const taxa = desempenho[area];
  if (taxa != null && taxa < .5) peso += 1.5;
  else if (taxa != null && taxa > .8) peso -= .5;
  return Math.max(.5, peso);
}

function minutosDoDia(perfil, dia) {
  return perfil.minutosPorDia?.[deDia(dia).getDay()] ?? 0;
}

// função pura: dá pra testar sem banco
export function gerarItens({ perfil, aulas, excluidas = new Set(), desempenho = {}, inicio, dias = HORIZONTE_DIAS, ultimoSimulado = null, ultimaRedacao = null }) {
  const filas = new Map();
  for (const a of aulas) {
    if (excluidas.has(a.id)) continue;
    if (!filas.has(a.disciplina)) filas.set(a.disciplina, []);
    filas.get(a.disciplina).push(a);
  }
  const pesoDisc = (d) => pesoArea(DISCIPLINAS[d]?.area, perfil, desempenho) * (PESO_DISCIPLINA[d] ?? .2);
  // começa “meio passo” à frente: disciplinas de maior peso entram primeiro e as áreas se intercalam desde o 1º dia
  const passo = new Map([...filas.keys()].map((d) => [d, 0.5 / pesoDisc(d)]));
  const proximaDisciplina = (evitar) => {
    let melhor = null;
    for (const [d, fila] of filas) {
      if (!fila.length) continue;
      if (evitar.has(d) && [...filas].some(([o, f]) => f.length && !evitar.has(o))) continue;
      if (!melhor || passo.get(d) < passo.get(melhor)) melhor = d;
    }
    if (melhor) passo.set(melhor, passo.get(melhor) + 1 / pesoDisc(melhor));
    return melhor;
  };

  const semanaRedacao = perfil.minutosPorDia.indexOf(Math.max(...perfil.minutosPorDia));
  const itens = [];
  let diasDesdeSimulado = ultimoSimulado ? diferencaDias(ultimoSimulado, inicio) : 14;
  let diasDesdeRedacao = ultimaRedacao ? diferencaDias(ultimaRedacao, inicio) : 7;
  const fracas = Object.entries(desempenho).filter(([, v]) => v < .6).sort((a, b) => a[1] - b[1]).map(([k]) => k);

  for (let i = 0; i < dias; i++) {
    const dia = somarDias(inicio, i);
    let restante = minutosDoDia(perfil, dia);
    diasDesdeSimulado++;
    diasDesdeRedacao++;
    if (restante < 15) continue;
    let n = 0;
    const add = (item) => {
      itens.push({ id: `pl-${dia}-${n++}`, data: dia, concluido: false, origem: 'auto', ...item });
      restante -= item.duracaoMin;
    };

    if (diasDesdeSimulado >= 14 && restante >= 180) {
      add({ tipo: 'simulado', refId: 'personalizado', titulo: 'Simulado de treino', disciplina: '', rotuloDisciplina: 'Todas as áreas', area: '', duracaoMin: Math.min(restante, 270) });
      diasDesdeSimulado = 0;
    }
    if (diasDesdeRedacao >= 7 && (deDia(dia).getDay() === semanaRedacao || diasDesdeRedacao > 9) && restante >= 60) {
      add({ tipo: 'redacao', refId: 'escrever', titulo: 'Redação completa', disciplina: 'redacao', area: 'redacao', duracaoMin: 70 });
      diasDesdeRedacao = 0;
    }
    if (restante >= 45) add({ tipo: 'flashcards', refId: 'revisao', titulo: 'Revisão espaçada', disciplina: '', rotuloDisciplina: 'Flashcards e aulas', area: '', duracaoMin: 15 });

    const usadas = new Set();
    let guarda = 0;
    while (restante >= 25 && guarda++ < 8) {
      const d = proximaDisciplina(usadas);
      if (!d) {
        const alvo = fracas[(i + n) % Math.max(1, fracas.length)];
        add({ tipo: 'questoes', refId: alvo ? `area:${alvo}` : 'misto', titulo: 'Bateria de questões', disciplina: '', rotuloDisciplina: alvo ? `foco em ${alvo}` : 'misto', area: alvo ?? '', duracaoMin: Math.min(40, restante) });
        continue;
      }
      const aula = filas.get(d)[0];
      if (aula.duracaoMin > restante + 15) {
        add({ tipo: 'questoes', refId: `disciplina:${d}`, titulo: `Questões de ${nomeDisciplina(d)}`, disciplina: d, area: DISCIPLINAS[d].area, duracaoMin: Math.min(30, restante) });
        break;
      }
      filas.get(d).shift();
      usadas.add(d);
      add({ tipo: 'aula', refId: aula.id, titulo: aula.tituloCurto, disciplina: d, area: aula.area, duracaoMin: aula.duracaoMin });
      if (restante >= 20 && aula.nQuestoes) {
        add({ tipo: 'questoes', refId: `topico:${aula.topico}`, titulo: `Exercícios: ${aula.tituloCurto}`, disciplina: d, area: aula.area, duracaoMin: 20 });
      }
    }
  }
  return itens;
}

export function linkDoItem(item) {
  switch (item.tipo) {
    case 'aula': return `#/aula/${item.refId}`;
    case 'questoes': {
      const [tipo, valor] = String(item.refId).split(':');
      return valor ? `#/questoes?${tipo}=${encodeURIComponent(valor)}` : '#/questoes';
    }
    case 'flashcards': return '#/revisao';
    case 'redacao': return '#/redacao/escrever';
    case 'simulado': return '#/simulados';
    case 'revisao': return `#/aula/${item.refId}`;
    default: return '#/plano';
  }
}

async function desempenhoPorArea() {
  const tentativas = await todos('tentativas');
  const porArea = {};
  for (const t of tentativas) {
    if (!t.area) continue;
    porArea[t.area] ??= [0, 0];
    porArea[t.area][0] += t.correta ? 1 : 0;
    porArea[t.area][1] += 1;
  }
  const r = {};
  for (const [a, [c, n]] of Object.entries(porArea)) if (n >= 5) r[a] = c / n;
  return r;
}

let regeneracaoAtual = null;

// trava simples: Início pede plano e recomendação em paralelo, não pode gerar duas vezes
export function regenerarPlano(opcoes = {}) {
  const anterior = regeneracaoAtual ?? Promise.resolve();
  if (regeneracaoAtual && !opcoes.forcar) return regeneracaoAtual;
  const esta = anterior.catch(() => {}).then(() => regenerar(opcoes)).finally(() => { if (regeneracaoAtual === esta) regeneracaoAtual = null; });
  regeneracaoAtual = esta;
  return esta;
}

async function regenerar({ forcar = false } = {}) {
  const perfil = await obterPerfil();
  const dia = hoje();
  const meta = await obter('perfil', 'plano-meta');
  const existentes = await todos('plano');
  if (!forcar && meta?.geradoEm === dia && existentes.some((i) => i.data >= dia)) return existentes;

  const [aulasFeitas, simulados, redacoes, desempenho] = await Promise.all([todos('aulas'), todos('simulados'), todos('redacoes'), desempenhoPorArea()]);
  const excluidas = new Set(aulasFeitas.filter((a) => a.concluidaEm).map((a) => a.aulaId));
  for (const i of existentes) if (i.tipo === 'aula' && i.concluido) excluidas.add(i.refId);

  for (const i of existentes) {
    if (i.data >= dia && !i.concluido && i.origem === 'auto') await remover('plano', i.id);
    else if (i.data < dia && !i.concluido && !i.reagendado) await salvar('plano', { ...i, reagendado: true });
  }
  const concluidosFuturos = existentes.filter((i) => i.data >= dia && i.concluido);
  const ultimoSimulado = simulados.filter((s) => s.status === 'concluido').map((s) => s.fimDia).sort().pop() ?? null;
  const ultimaRedacao = redacoes.map((r) => r.dia).sort().pop() ?? null;
  const novos = gerarItens({ perfil, aulas: INDICE.aulas, excluidas, desempenho, inicio: dia, ultimoSimulado, ultimaRedacao })
    .filter((n) => !concluidosFuturos.some((c) => c.id === n.id));
  await salvarVarios('plano', novos);
  await salvar('perfil', { chave: 'plano-meta', geradoEm: dia });
  emitir('plano:atualizado');
  return todos('plano');
}

export async function itensDoDia(dia) {
  await regenerarPlano();
  return (await todos('plano', { indice: 'data', de: dia, ate: dia })).sort((a, b) => a.id.localeCompare(b.id, 'pt', { numeric: true }));
}

export async function itensEntre(de, ate) {
  await regenerarPlano();
  return todos('plano', { indice: 'data', de, ate });
}

// um item por dia, como no painel do início: o primeiro pendente (ou o primeiro, se tudo já foi feito)
export async function proximosDiasDoPlano(quantidade = 4) {
  const itens = await itensEntre(hoje(), somarDias(hoje(), HORIZONTE_DIAS));
  const porDia = new Map();
  for (const i of itens.sort((a, b) => a.id.localeCompare(b.id, 'pt', { numeric: true }))) {
    if (!porDia.has(i.data)) porDia.set(i.data, []);
    porDia.get(i.data).push(i);
  }
  return [...porDia.entries()].sort(([a], [b]) => a.localeCompare(b)).slice(0, quantidade).map(([dia, lista]) => ({
    dia,
    item: lista.find((i) => i.tipo === 'aula' && !i.concluido) ?? lista.find((i) => !i.concluido) ?? lista[0],
    total: lista.length
  }));
}

export async function alternarItemPlano(id) {
  const item = await obter('plano', id);
  if (!item) return;
  item.concluido = !item.concluido;
  item.concluidoEm = item.concluido ? Date.now() : null;
  await salvar('plano', item);
  if (item.concluido) await registrarAcao('plano', { xp: XP.itemPlano, descricao: `Concluiu no plano: ${item.titulo}`, refId: item.refId, disciplina: item.disciplina, area: item.area });
  emitir('plano:atualizado');
  return item;
}

export async function adicionarItemManual({ data, titulo, duracaoMin = 30, disciplina = '' }) {
  const item = { id: `pm-${data}-${Date.now().toString(36)}`, data, tipo: 'livre', refId: '', titulo, disciplina, area: DISCIPLINAS[disciplina]?.area ?? '', duracaoMin, concluido: false, origem: 'manual' };
  await salvar('plano', item);
  emitir('plano:atualizado');
  return item;
}

export async function removerItem(id) {
  await remover('plano', id);
  emitir('plano:atualizado');
}

// estimativa honesta: minutos de aula que faltam dividido pela disponibilidade semanal declarada
export async function estimativaConclusao() {
  const perfil = await obterPerfil();
  const feitas = new Set((await todos('aulas')).filter((a) => a.concluidaEm).map((a) => a.aulaId));
  const faltam = INDICE.aulas.filter((a) => !feitas.has(a.id));
  const minutosAula = faltam.reduce((s, a) => s + a.duracaoMin, 0) * 1.4;
  const semanal = perfil.minutosPorDia.reduce((s, m) => s + m, 0);
  if (!semanal) return { semanas: null, faltamAulas: faltam.length, data: null, cabeAntesDaProva: false };
  const semanas = minutosAula / semanal;
  const data = somarDias(hoje(), Math.ceil(semanas * 7));
  return { semanas, faltamAulas: faltam.length, data, cabeAntesDaProva: data <= perfil.dataProva, minutosSemanais: semanal };
}

export const rotuloTopico = (id) => topicoPorId(id)?.nome ?? id;
// RNCWEB
