import { obter, salvar, todos } from '../nucleo/banco.js';
import { emitir } from '../nucleo/eventos.js';
import { hoje, somarDias, idAleatorio } from '../nucleo/util.js';
import { INDICE } from '../conteudo/indice.gerado.js';
import { AREAS } from '../conteudo/catalogo.js';
import { registrarAcao, XP } from './registro.js';

export async function progressoAula(aulaId) {
  return (await obter('aulas', aulaId)) ?? { aulaId, iniciadaEm: null, concluidaEm: null, secoesVistas: [], tempoMs: 0, favorita: false, ultimaSecao: 0 };
}

export async function marcarSecaoVista(aulaId, indice) {
  const p = await progressoAula(aulaId);
  p.iniciadaEm ??= Date.now();
  if (!p.secoesVistas.includes(indice)) p.secoesVistas.push(indice);
  p.ultimaSecao = indice;
  await salvar('aulas', p);
  return p;
}

// intervalos clássicos de revisão: 1, 7 e 30 dias depois de concluir
const INTERVALOS_REVISAO = [1, 7, 30];

export async function concluirAula(meta) {
  const p = await progressoAula(meta.id);
  if (p.concluidaEm) return p;
  p.iniciadaEm ??= Date.now();
  p.concluidaEm = Date.now();
  await salvar('aulas', p);
  for (const [i, dias] of INTERVALOS_REVISAO.entries()) {
    await salvar('revisoes', { id: idAleatorio('rv'), aulaId: meta.id, titulo: meta.tituloCurto ?? meta.titulo, disciplina: meta.disciplina, data: somarDias(hoje(), dias), etapa: i + 1, feita: false });
  }
  await registrarAcao('aula', { xp: XP.aulaConcluida, descricao: `Concluiu a aula “${meta.titulo}”`, refId: meta.id, disciplina: meta.disciplina, area: meta.area });
  emitir('aula:concluida', meta);
  return p;
}

export async function alternarFavoritaAula(aulaId) {
  const p = await progressoAula(aulaId);
  p.favorita = !p.favorita;
  await salvar('aulas', p);
  return p.favorita;
}

export async function mapaProgressoAulas() {
  const lista = await todos('aulas');
  return new Map(lista.map((p) => [p.aulaId, p]));
}

export async function progressoPorArea() {
  const mapa = await mapaProgressoAulas();
  const resultado = {};
  for (const area of AREAS) {
    const aulas = INDICE.aulas.filter((a) => a.area === area.id);
    const concluidas = aulas.filter((a) => mapa.get(a.id)?.concluidaEm).length;
    resultado[area.id] = aulas.length ? concluidas / aulas.length : 0;
  }
  return resultado;
}

export function aulaLiberada(meta, mapa) {
  return (meta.prerequisitos ?? []).every((id) => mapa.get(id)?.concluidaEm || !INDICE.aulas.some((a) => a.id === id));
}

export async function proximaAulaRecomendada() {
  const { itensDoDia } = await import('./plano.js');
  const itens = await itensDoDia(hoje());
  const doPlano = itens.find((i) => i.tipo === 'aula' && !i.concluido);
  if (doPlano) return INDICE.aulas.find((a) => a.id === doPlano.refId) ?? null;
  const mapa = await mapaProgressoAulas();
  const emAndamento = [...mapa.values()].filter((p) => p.iniciadaEm && !p.concluidaEm).sort((a, b) => b.iniciadaEm - a.iniciadaEm)[0];
  if (emAndamento) return INDICE.aulas.find((a) => a.id === emAndamento.aulaId) ?? null;
  return INDICE.aulas.find((a) => !mapa.get(a.id)?.concluidaEm && aulaLiberada(a, mapa)) ?? null;
}
// RNCWEB
