// Base dos laboratórios: canvas nítido em qualquer DPR, loop que dorme fora da tela e controles acessíveis. RNCWEB
import '../estilos/laboratorios.css';
import { escapar } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { movimentoReduzido } from '../nucleo/preferencias.js';
import { obter, salvar } from '../nucleo/banco.js';
import { hoje } from '../nucleo/util.js';
import { registrarAcao, XP } from '../servicos/registro.js';

export const cor = (nome) => getComputedStyle(document.documentElement).getPropertyValue(nome).trim() || '#2fd3c1';

export const PALETA = {
  ciano: '#2fd3c1', cianoClaro: '#62f1df', laranja: '#f59a36', laranjaClaro: '#ffbf5f',
  texto: '#eaf5f3', texto2: '#a9c0bc', grade: 'rgba(120, 220, 210, .12)', eixo: 'rgba(200, 235, 230, .45)', verde: '#45d98f', vermelho: '#ff7a73', azul: '#6fc8f2'
};

const fmt = (v, casas = 2) => (Number.isInteger(v) ? String(v) : v.toFixed(casas)).replace('.', ',');

async function registrarUso(id, titulo) {
  const dia = hoje();
  const atual = (await obter('laboratorios', id)) ?? { labId: id, usos: 0, ultimoDia: null, primeiroUso: Date.now() };
  if (atual.ultimoDia === dia) return;
  atual.usos++;
  atual.ultimoDia = dia;
  await salvar('laboratorios', atual);
  await registrarAcao('laboratorio', { xp: XP.laboratorio, descricao: `Explorou o laboratório “${titulo}”`, refId: id });
}

export function criarLab(alvo, cfg) {
  const { id, titulo, descricao, controles = [], leituras = [], acoes = [], altura = 340, animado = false, extraHtml = '', alternativo = '' } = cfg;
  const estado = Object.fromEntries(controles.map((c) => [c.id, c.valor]));
  Object.assign(estado, cfg.estadoInicial ?? {});
  alvo.classList.add('lab');
  alvo.innerHTML = `
    <div class="lab-cabecalho">
      <div><p class="lab-rotulo">${icone('frasco')}Laboratório</p><h3>${escapar(titulo)}</h3>${descricao ? `<p class="lab-descricao">${descricao}</p>` : ''}</div>
      ${animado ? `<button type="button" class="botao botao-pequeno" data-lab-play aria-pressed="false">${icone('play')}<span>Iniciar</span></button>` : ''}
    </div>
    <div class="lab-palco" style="--altura:${altura}px"><canvas role="img" aria-label="${escapar(alternativo || titulo)}"></canvas></div>
    ${extraHtml}
    <div class="lab-leituras" aria-live="polite">${leituras.map((l) => `<div class="lab-leitura"><span>${escapar(l.rotulo)}</span><strong data-leitura="${l.id}">—</strong></div>`).join('')}</div>
    <div class="lab-controles">
      ${controles.map((c) => c.opcoes
        ? `<label class="campo"><span>${escapar(c.rotulo)}</span><select class="selecao" data-controle="${c.id}">${c.opcoes.map(([v, r]) => `<option value="${escapar(v)}" ${String(v) === String(c.valor) ? 'selected' : ''}>${escapar(r)}</option>`).join('')}</select></label>`
        : `<label class="campo lab-deslizante"><span>${escapar(c.rotulo)} <output data-saida="${c.id}">${fmt(c.valor, c.casas ?? 2)}${c.unidade ? ` ${c.unidade}` : ''}</output></span><input type="range" data-controle="${c.id}" min="${c.min}" max="${c.max}" step="${c.passo ?? 1}" value="${c.valor}"></label>`).join('')}
    </div>
    ${acoes.length ? `<div class="lab-acoes">${acoes.map((a) => `<button type="button" class="botao botao-pequeno botao-fantasma" data-lab-acao="${a.id}">${a.icone ? icone(a.icone) : ''}${escapar(a.rotulo)}</button>`).join('')}</div>` : ''}`;

  const canvas = alvo.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const dims = { w: 0, h: 0, dpr: 1 };
  let rodando = false;
  let visivel = true;
  let quadro = 0;
  let ultimo = 0;
  let usado = false;

  const marcarUso = () => {
    if (usado) return;
    usado = true;
    registrarUso(id, titulo).catch(() => {});
  };

  function redimensionar() {
    const r = canvas.parentElement.getBoundingClientRect();
    dims.dpr = Math.min(devicePixelRatio || 1, 2);
    dims.w = Math.max(200, r.width);
    dims.h = Math.max(160, r.height);
    canvas.width = Math.round(dims.w * dims.dpr);
    canvas.height = Math.round(dims.h * dims.dpr);
    canvas.style.width = `${dims.w}px`;
    canvas.style.height = `${dims.h}px`;
    ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
    desenhar();
  }

  function atualizarLeituras() {
    const valores = cfg.calcular?.(estado) ?? {};
    for (const [k, v] of Object.entries(valores)) {
      const el = alvo.querySelector(`[data-leitura="${k}"]`);
      if (el) el.textContent = typeof v === 'number' ? fmt(v) : v;
    }
  }

  function desenhar(t = performance.now()) {
    ctx.clearRect(0, 0, dims.w, dims.h);
    cfg.desenhar(ctx, estado, dims, t);
  }

  function laco(agora) {
    quadro = 0;
    if (!rodando || !visivel || document.hidden) return;
    const dt = Math.min(.05, (agora - (ultimo || agora)) / 1000);
    ultimo = agora;
    cfg.passo?.(estado, dt);
    desenhar(agora);
    if (cfg.calcularAoVivo) atualizarLeituras();
    quadro = requestAnimationFrame(laco);
  }

  function tocar(ligar) {
    rodando = ligar;
    const b = alvo.querySelector('[data-lab-play]');
    if (b) {
      b.setAttribute('aria-pressed', String(ligar));
      b.innerHTML = `${icone(ligar ? 'pausa' : 'play')}<span>${ligar ? 'Pausar' : 'Iniciar'}</span>`;
    }
    if (ligar && !quadro) { ultimo = 0; quadro = requestAnimationFrame(laco); }
    if (ligar) marcarUso();
  }

  alvo.addEventListener('input', (e) => {
    const c = e.target.closest('[data-controle]');
    if (!c) return;
    const def = controles.find((x) => x.id === c.dataset.controle);
    estado[def.id] = def.opcoes ? c.value : Number(c.value);
    const saida = alvo.querySelector(`[data-saida="${def.id}"]`);
    if (saida) saida.textContent = `${fmt(estado[def.id], def.casas ?? 2)}${def.unidade ? ` ${def.unidade}` : ''}`;
    cfg.aoMudar?.(estado, def.id);
    atualizarLeituras();
    if (!rodando) desenhar();
    marcarUso();
  });
  alvo.addEventListener('click', (e) => {
    if (e.target.closest('[data-lab-play]')) return tocar(!rodando);
    const a = e.target.closest('[data-lab-acao]');
    if (a) {
      cfg.aoAcao?.(a.dataset.labAcao, estado, { tocar, redesenhar: () => { atualizarLeituras(); desenhar(); } });
      atualizarLeituras();
      if (!rodando) desenhar();
      marcarUso();
    }
  });

  const ro = new ResizeObserver(redimensionar);
  ro.observe(canvas.parentElement);
  const io = new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting;
    if (visivel && rodando && !quadro) quadro = requestAnimationFrame(laco);
  });
  io.observe(alvo);
  const aoVisibilidade = () => { if (!document.hidden && rodando && !quadro) { ultimo = 0; quadro = requestAnimationFrame(laco); } };
  document.addEventListener('visibilitychange', aoVisibilidade);

  cfg.aoMudar?.(estado);
  atualizarLeituras();
  redimensionar();
  if (animado && cfg.autoIniciar !== false && !movimentoReduzido()) tocar(true);

  return {
    estado, desenhar, atualizarLeituras, tocar,
    limpar() {
      rodando = false;
      cancelAnimationFrame(quadro);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', aoVisibilidade);
    }
  };
}

// eixos cartesianos com grade — usado por vários labs
export function eixos(ctx, { w, h }, { xMin, xMax, yMin, yMax, passoX = 1, passoY = 1, margem = 34, rotuloX = 'x', rotuloY = 'y' }) {
  const X = (x) => margem + ((x - xMin) / (xMax - xMin)) * (w - margem - 12);
  const Y = (y) => h - margem - ((y - yMin) / (yMax - yMin)) * (h - margem - 12);
  ctx.save();
  ctx.lineWidth = 1;
  ctx.strokeStyle = PALETA.grade;
  ctx.fillStyle = PALETA.texto2;
  ctx.font = '11px Sora, sans-serif';
  ctx.textAlign = 'center';
  for (let x = Math.ceil(xMin / passoX) * passoX; x <= xMax + 1e-9; x += passoX) {
    ctx.beginPath(); ctx.moveTo(X(x), Y(yMin)); ctx.lineTo(X(x), Y(yMax)); ctx.stroke();
    ctx.fillText(fmt(+x.toFixed(4), 1), X(x), h - margem + 15);
  }
  ctx.textAlign = 'right';
  for (let y = Math.ceil(yMin / passoY) * passoY; y <= yMax + 1e-9; y += passoY) {
    ctx.beginPath(); ctx.moveTo(X(xMin), Y(y)); ctx.lineTo(X(xMax), Y(y)); ctx.stroke();
    ctx.fillText(fmt(+y.toFixed(4), 1), margem - 6, Y(y) + 4);
  }
  ctx.strokeStyle = PALETA.eixo;
  ctx.lineWidth = 1.4;
  if (yMin <= 0 && yMax >= 0) { ctx.beginPath(); ctx.moveTo(X(xMin), Y(0)); ctx.lineTo(X(xMax), Y(0)); ctx.stroke(); }
  if (xMin <= 0 && xMax >= 0) { ctx.beginPath(); ctx.moveTo(X(0), Y(yMin)); ctx.lineTo(X(0), Y(yMax)); ctx.stroke(); }
  ctx.fillStyle = PALETA.texto;
  ctx.textAlign = 'right';
  ctx.fillText(rotuloX, w - 14, Y(Math.max(yMin, Math.min(0, yMax))) - 6);
  ctx.textAlign = 'left';
  ctx.fillText(rotuloY, X(Math.max(xMin, Math.min(0, xMax))) + 6, 18);
  ctx.restore();
  return { X, Y };
}

export function curva(ctx, f, { X, Y }, xMin, xMax, corLinha = PALETA.ciano, largura = 2.4, amostras = 400) {
  ctx.save();
  ctx.strokeStyle = corLinha;
  ctx.lineWidth = largura;
  ctx.beginPath();
  let iniciou = false;
  for (let i = 0; i <= amostras; i++) {
    const x = xMin + ((xMax - xMin) * i) / amostras;
    const y = f(x);
    if (!Number.isFinite(y) || Math.abs(y) > 1e6) { iniciou = false; continue; }
    if (!iniciou) { ctx.moveTo(X(x), Y(y)); iniciou = true; } else ctx.lineTo(X(x), Y(y));
  }
  ctx.stroke();
  ctx.restore();
}

export function ponto(ctx, x, y, raio = 5, corP = PALETA.laranja, rotulo = '') {
  ctx.save();
  ctx.fillStyle = corP;
  ctx.beginPath(); ctx.arc(x, y, raio, 0, Math.PI * 2); ctx.fill();
  if (rotulo) {
    ctx.fillStyle = PALETA.texto;
    ctx.font = '12px Sora, sans-serif';
    ctx.fillText(rotulo, x + 8, y - 8);
  }
  ctx.restore();
}

export const formatar = fmt;
