// Pomodoro global: continua rodando enquanto o estudante navega, com um mini relógio flutuante.
import { emitir } from '../nucleo/eventos.js';
import { formatarRelogio } from '../nucleo/util.js';
import { totalAtivoAcumulado, registrarTempoConfirmado } from './cronometro.js';

const CHAVE = 'enem-uniao:pomodoro';
let estado = { fase: 'parado', fim: 0, restanteMs: 0, pausado: false, focoMin: 25, pausaMin: 5, pausaLongaMin: 15, ciclos: 0, ativoNoInicio: 0, inicioBloco: 0 };
let intervalo = null;
let widget = null;

try { Object.assign(estado, JSON.parse(localStorage.getItem(CHAVE) || '{}'), { fase: 'parado', pausado: false }); } catch { /* sem storage */ }

const persistir = () => { try { localStorage.setItem(CHAVE, JSON.stringify({ focoMin: estado.focoMin, pausaMin: estado.pausaMin, pausaLongaMin: estado.pausaLongaMin, ciclos: estado.ciclos })); } catch { /* ignora */ } };

export const estadoPomodoro = () => ({ ...estado, restante: estado.pausado ? estado.restanteMs : Math.max(0, estado.fim - Date.now()) });

function bip() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.frequency.value = 660;
    g.gain.setValueAtTime(.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(.2, ctx.currentTime + .02);
    g.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + .6);
    o.start(); o.stop(ctx.currentTime + .65);
  } catch { /* sem áudio */ }
}

function pintarWidget() {
  if (estado.fase === 'parado') { widget?.remove(); widget = null; return; }
  if (!widget) {
    widget = document.createElement('a');
    widget.href = '#/materiais/pomodoro';
    widget.className = 'pomodoro-flutuante';
    widget.setAttribute('aria-label', 'Pomodoro em andamento');
    document.body.append(widget);
  }
  const { restante } = estadoPomodoro();
  widget.dataset.fase = estado.fase;
  widget.textContent = `${estado.fase === 'foco' ? 'Foco' : 'Pausa'} · ${formatarRelogio(restante)}${estado.pausado ? ' (pausado)' : ''}`;
}

async function terminarFase() {
  bip();
  if (estado.fase === 'foco') {
    estado.ciclos++;
    persistir();
    const blocoMs = estado.focoMin * 60_000;
    const jaContado = totalAtivoAcumulado() - estado.ativoNoInicio;
    const fora = Math.max(0, blocoMs - jaContado);
    const { abrirDialogo } = await import('../nucleo/interface.js');
    const { valor } = await abrirDialogo({
      titulo: 'Bloco de foco concluído!',
      corpo: `<p style="color:var(--texto-2)">Você completou ${estado.ciclos} ${estado.ciclos === 1 ? 'bloco' : 'blocos'}. A plataforma já registrou ${Math.round(jaContado / 60_000)} min de estudo ativo neste bloco.</p>
        ${fora >= 60_000 ? `<p>Os outros <strong>${Math.round(fora / 60_000)} min</strong> você passou estudando fora da plataforma (livro, caderno, lista impressa)? Só registre se for verdade — o histórico é seu.</p>` : ''}`,
      acoes: fora >= 60_000
        ? [{ rotulo: 'Não registrar', valor: 'n', classe: 'botao-fantasma' }, { rotulo: `Sim, registrar ${Math.round(fora / 60_000)} min`, valor: 's', classe: 'botao-primario' }]
        : [{ rotulo: 'Começar a pausa', valor: 'n', classe: 'botao-primario' }]
    });
    if (valor === 's') await registrarTempoConfirmado(fora, { titulo: 'Pomodoro com material próprio' });
    iniciarFase(estado.ciclos % 4 === 0 ? 'pausa-longa' : 'pausa');
  } else iniciarFase('foco');
}

function tique() {
  if (estado.pausado || estado.fase === 'parado') return pintarWidget();
  if (Date.now() >= estado.fim) {
    clearInterval(intervalo);
    intervalo = null;
    terminarFase();
    return;
  }
  pintarWidget();
  emitir('pomodoro:tique', estadoPomodoro());
}

function iniciarFase(fase) {
  const min = fase === 'foco' ? estado.focoMin : fase === 'pausa-longa' ? estado.pausaLongaMin : estado.pausaMin;
  estado.fase = fase === 'foco' ? 'foco' : 'pausa';
  estado.fim = Date.now() + min * 60_000;
  estado.pausado = false;
  estado.inicioBloco = Date.now();
  estado.ativoNoInicio = totalAtivoAcumulado();
  clearInterval(intervalo);
  intervalo = setInterval(tique, 1000);
  tique();
  emitir('pomodoro:tique', estadoPomodoro());
}

export function iniciarPomodoro(config = {}) {
  Object.assign(estado, config);
  persistir();
  iniciarFase('foco');
}

export function pausarRetomar() {
  if (estado.fase === 'parado') return;
  if (estado.pausado) { estado.fim = Date.now() + estado.restanteMs; estado.pausado = false; }
  else { estado.restanteMs = Math.max(0, estado.fim - Date.now()); estado.pausado = true; }
  tique();
  emitir('pomodoro:tique', estadoPomodoro());
}

export function pararPomodoro() {
  clearInterval(intervalo);
  intervalo = null;
  estado.fase = 'parado';
  pintarWidget();
  emitir('pomodoro:tique', estadoPomodoro());
}

export function pularFase() {
  if (estado.fase === 'parado') return;
  clearInterval(intervalo);
  if (estado.fase === 'foco') iniciarFase('pausa'); else iniciarFase('foco');
}
// RNCWEB
