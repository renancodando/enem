// Cronômetro de estudo ativo: só conta com aba visível, janela em foco e sinal de vida recente do estudante.
import { emitir } from '../nucleo/eventos.js';
import { salvar } from '../nucleo/banco.js';
import { hoje, idAleatorio } from '../nucleo/util.js';
import { registrarTempo } from './registro.js';

// tolerância de inatividade por tipo: ler um parágrafo denso ou pensar numa questão leva tempo sem mexer no mouse
const LIMITE_INATIVIDADE = {
  aula: 180_000,
  questoes: 300_000,
  simulado: 420_000,
  redacao: 240_000,
  flashcards: 120_000,
  revisao: 150_000,
  laboratorio: 150_000,
  padrao: 150_000
};
const PASSO_MS = 1000;
const SALVAR_A_CADA_MS = 20_000;

let contexto = null;
let ultimaAtividade = Date.now();
let ultimoTique = 0;
let intervalo = null;
let pendenteMs = 0;
let sessao = null;
let estado = 'parado';
let ouvintesInstalados = false;
let acumuladoGlobalMs = 0;

const marcarAtividade = () => { ultimaAtividade = Date.now(); };

function instalarOuvintes() {
  if (ouvintesInstalados) return;
  ouvintesInstalados = true;
  const opcoes = { passive: true, capture: true };
  for (const ev of ['pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll', 'input']) addEventListener(ev, marcarAtividade, opcoes);
  let ultimoMovimento = 0;
  addEventListener('pointermove', () => {
    const agora = Date.now();
    if (agora - ultimoMovimento > 2000) { ultimoMovimento = agora; marcarAtividade(); }
  }, opcoes);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) descarregar();
    else marcarAtividade();
    tique();
  });
  addEventListener('pagehide', descarregar);
  addEventListener('blur', () => tique());
}

export const estaAtivo = () => {
  if (!contexto || document.hidden) return false;
  if (typeof document.hasFocus === 'function' && !document.hasFocus()) return false;
  const limite = LIMITE_INATIVIDADE[contexto.tipo] ?? LIMITE_INATIVIDADE.padrao;
  return Date.now() - ultimaAtividade < limite;
};

function tique() {
  const agora = performance.now();
  const delta = Math.min(agora - ultimoTique, PASSO_MS * 3);
  ultimoTique = agora;
  const ativo = estaAtivo();
  const novoEstado = !contexto ? 'parado' : ativo ? 'ativo' : document.hidden ? 'oculto' : 'pausado';
  if (ativo && delta > 0) {
    pendenteMs += delta;
    acumuladoGlobalMs += delta;
    sessao.ativoMs += delta;
  }
  if (novoEstado !== estado || ativo) {
    estado = novoEstado;
    emitir('cronometro:tique', { estado, sessaoMs: sessao?.ativoMs ?? 0, contexto });
  }
  if (pendenteMs >= SALVAR_A_CADA_MS) descarregar();
}

async function descarregar() {
  if (!sessao || pendenteMs < 1000) return;
  const ms = pendenteMs;
  pendenteMs = 0;
  sessao.fim = Date.now();
  const copia = { ...sessao };
  await Promise.all([
    registrarTempo(ms, contexto ?? copia),
    salvar('sessoes', copia)
  ]);
}

// chamado pelas páginas de estudo ao montar; a limpeza da página chama parar()
export function iniciarCronometro({ tipo, refId = null, disciplina = null, area = null, titulo = '' }) {
  instalarOuvintes();
  if (contexto) pararCronometro();
  contexto = { tipo, refId, disciplina, area, titulo };
  sessao = { id: idAleatorio('s'), dia: hoje(), inicio: Date.now(), fim: Date.now(), ativoMs: 0, tipo, refId, disciplina, area, titulo };
  marcarAtividade();
  ultimoTique = performance.now();
  intervalo = setInterval(tique, PASSO_MS);
  tique();
  return pararCronometro;
}

export function pararCronometro() {
  if (!contexto) return 0;
  clearInterval(intervalo);
  tique();
  const total = sessao.ativoMs;
  descarregar();
  contexto = null;
  sessao = null;
  estado = 'parado';
  emitir('cronometro:tique', { estado, sessaoMs: 0, contexto: null });
  return total;
}

export const tempoDaSessao = () => sessao?.ativoMs ?? 0;
// usado pelo pomodoro para não contar duas vezes o tempo que o cronômetro já registrou
export const totalAtivoAcumulado = () => acumuladoGlobalMs;
export const contextoAtual = () => contexto;

// pomodoro com material físico: o tempo só entra depois que o estudante confirma que estudou
export async function registrarTempoConfirmado(ms, dados) {
  await registrarTempo(ms, dados);
  await salvar('sessoes', { id: idAleatorio('p'), dia: hoje(), inicio: Date.now() - ms, fim: Date.now(), ativoMs: ms, tipo: 'pomodoro', ...dados });
}
// RNCWEB
