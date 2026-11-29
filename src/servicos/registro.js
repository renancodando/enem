// Tudo que o estudante faz passa por aqui: XP, diário agregado e histórico. Nada de número inventado. RNCWEB
import { obter, salvar, todos } from '../nucleo/banco.js';
import { emitir } from '../nucleo/eventos.js';
import { hoje, somarDias } from '../nucleo/util.js';

export const XP = {
  minutosEstudo: 1,          // por minuto ativo
  questaoCerta: 10,
  questaoErrada: 3,
  aulaConcluida: 50,
  revisaoAula: 20,
  cartao: 2,
  simulado: 100,
  redacao: 60,
  itemPlano: 10,
  laboratorio: 15
};

let fila = Promise.resolve();

// serializa escrita no diário pra cronômetro e resposta de questão não se atropelarem
export function atualizarDiario(dia, alterar) {
  fila = fila.then(async () => {
    const atual = (await obter('diario', dia)) ?? { dia, ativoMs: 0, xp: 0, porDisciplina: {}, porArea: {}, contadores: {} };
    alterar(atual);
    await salvar('diario', atual);
    return atual;
  }).catch((e) => console.error('diário', e));
  return fila;
}

export async function registrarAcao(tipo, { xp = 0, descricao = '', refId = null, duracaoMs = 0, disciplina, area, quantidade = 1 } = {}) {
  const dia = hoje();
  await atualizarDiario(dia, (d) => {
    d.xp += xp;
    d.contadores[tipo] = (d.contadores[tipo] ?? 0) + quantidade;
  });
  if (descricao) {
    await salvar('atividades', { data: Date.now(), dia, tipo, descricao, refId, duracaoMs, xp, disciplina, area });
  }
  emitir('progresso:atualizado', { tipo, xp });
  const { verificarConquistas } = await import('./conquistas.js');
  verificarConquistas();
}

export async function registrarTempo(ms, { disciplina, area } = {}) {
  if (ms <= 0) return;
  const dia = hoje();
  let xpGanho = 0;
  await atualizarDiario(dia, (d) => {
    const antes = Math.floor(d.ativoMs / 60_000);
    d.ativoMs += ms;
    xpGanho = (Math.floor(d.ativoMs / 60_000) - antes) * XP.minutosEstudo;
    d.xp += xpGanho;
    if (disciplina) d.porDisciplina[disciplina] = (d.porDisciplina[disciplina] ?? 0) + ms;
    if (area) d.porArea[area] = (d.porArea[area] ?? 0) + ms;
  });
  if (xpGanho) emitir('progresso:atualizado', { tipo: 'tempo', xp: xpGanho });
}

export const nivelDoXp = (xp) => Math.floor(Math.sqrt(xp / 80)) + 1;
export const xpDoNivel = (nivel) => 80 * (nivel - 1) ** 2;

export function calcularSequencia(diasComEstudo, referencia = hoje()) {
  const conjunto = new Set(diasComEstudo);
  let dia = conjunto.has(referencia) ? referencia : somarDias(referencia, -1);
  let n = 0;
  while (conjunto.has(dia)) {
    n++;
    dia = somarDias(dia, -1);
  }
  return n;
}

export function calcularMaiorSequencia(diasComEstudo) {
  const ordenados = [...new Set(diasComEstudo)].sort();
  let maior = 0, atual = 0, anterior = null;
  for (const d of ordenados) {
    atual = anterior && somarDias(anterior, 1) === d ? atual + 1 : 1;
    maior = Math.max(maior, atual);
    anterior = d;
  }
  return maior;
}

// conta como dia estudado quem teve pelo menos 5 min ativos ou alguma ação que deu XP
export const diaValido = (d) => d.ativoMs >= 300_000 || Object.keys(d.contadores ?? {}).length > 0;

export async function obterResumo() {
  const diarios = await todos('diario');
  const xp = diarios.reduce((s, d) => s + d.xp, 0);
  const totais = {};
  for (const d of diarios) for (const [k, v] of Object.entries(d.contadores ?? {})) totais[k] = (totais[k] ?? 0) + v;
  const diasValidos = diarios.filter(diaValido).map((d) => d.dia);
  const dHoje = diarios.find((d) => d.dia === hoje());
  return {
    xp,
    nivel: nivelDoXp(xp),
    sequencia: calcularSequencia(diasValidos),
    maiorSequencia: calcularMaiorSequencia(diasValidos),
    ativoTotalMs: diarios.reduce((s, d) => s + d.ativoMs, 0),
    hojeMs: dHoje?.ativoMs ?? 0,
    diasEstudados: diasValidos.length,
    totais,
    diarios
  };
}
