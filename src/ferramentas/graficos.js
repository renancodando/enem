// Construtor de gráficos de funções com pan/zoom e tabela de valores. RNCWEB
import { html, $, escapar } from '../nucleo/html.js';
import { compilar, formatarResultado } from '../nucleo/expressao.js';
import { debounce } from '../nucleo/util.js';

const CORES = ['#2fd3c1', '#f59a36', '#6fc8f2'];

export default function montar(caixa, { consulta } = {}) {
  const funcoes = [consulta?.get('f') ?? '2x - 3', 'x^2 - 4', ''];
  const vista = { xMin: -10, xMax: 10, yMin: -8, yMax: 8 };
  caixa.innerHTML = html`
    <div class="construtor">
      <div class="lista-funcoes">${funcoes.map((f, i) => html`<label class="campo"><span style="color:${CORES[i]}">f${i + 1}(x) =</span><input class="entrada" data-f="${i}" value="${f}" placeholder="ex.: 3x^2 - 2x + 1, sen(x), 2^x" autocomplete="off" spellcheck="false"></label>`)}<p class="rotulo" data-erro></p></div>
      <div class="palco-grafico"><canvas role="img" aria-label="Gráfico das funções digitadas"></canvas><div class="controles-mapa"><button class="botao botao-icone botao-pequeno" data-zoom="0.8" aria-label="Aproximar">+</button><button class="botao botao-icone botao-pequeno" data-zoom="1.25" aria-label="Afastar">−</button><button class="botao botao-icone botao-pequeno" data-centro aria-label="Centralizar">⌂</button></div><output class="leitura-cursor"></output></div>
      <details class="cartao"><summary style="cursor:pointer;font-weight:600">Tabela de valores</summary><div data-tabela class="tabela-rolavel" style="margin-top:10px"></div></details>
      <p class="secao-intro">Trigonometria em radianos. Use ^ para potência, √( ) ou raiz( ) para raiz, log( ) para base 10 e ln( ) para natural. Arraste o gráfico para mover.</p>
    </div>`;
  const canvas = $('canvas', caixa);
  const ctx = canvas.getContext('2d');
  let compiladas = [];
  let dims = { w: 0, h: 0 };

  const recompilar = () => {
    const erros = [];
    compiladas = funcoes.map((f, i) => {
      if (!f.trim()) return null;
      try { return compilar(f); } catch (e) { erros.push(`f${i + 1}: ${e.message}`); return null; }
    });
    $('[data-erro]', caixa).textContent = erros.join(' · ');
    $('[data-tabela]', caixa).innerHTML = tabela();
  };

  function tabela() {
    const xs = Array.from({ length: 11 }, (_, i) => i - 5);
    const ativas = compiladas.map((f, i) => [f, i]).filter(([f]) => f);
    return `<table class="tabela"><thead><tr><th>x</th>${ativas.map(([, i]) => `<th>f${i + 1}(x)</th>`).join('')}</tr></thead><tbody>${xs.map((x) => `<tr><td>${x}</td>${ativas.map(([f]) => { let v; try { v = formatarResultado(f(x)); } catch { v = '—'; } return `<td class="num">${escapar(v)}</td>`; }).join('')}</tr>`).join('')}</tbody></table>`;
  }

  const X = (x) => ((x - vista.xMin) / (vista.xMax - vista.xMin)) * dims.w;
  const Y = (y) => dims.h - ((y - vista.yMin) / (vista.yMax - vista.yMin)) * dims.h;
  function passoGrade(intervalo) {
    const bruto = intervalo / 10;
    const p = 10 ** Math.floor(Math.log10(bruto));
    return [1, 2, 5, 10].map((m) => m * p).find((v) => v >= bruto);
  }

  function desenhar() {
    ctx.clearRect(0, 0, dims.w, dims.h);
    ctx.font = '11px Sora, sans-serif';
    const px = passoGrade(vista.xMax - vista.xMin), py = passoGrade(vista.yMax - vista.yMin);
    ctx.strokeStyle = 'rgba(120,220,210,.1)';
    ctx.fillStyle = 'rgba(200,230,226,.6)';
    for (let x = Math.ceil(vista.xMin / px) * px; x <= vista.xMax; x += px) { ctx.beginPath(); ctx.moveTo(X(x), 0); ctx.lineTo(X(x), dims.h); ctx.stroke(); if (Math.abs(x) > 1e-9) ctx.fillText(formatarResultado(x), X(x) + 3, Math.min(dims.h - 4, Math.max(12, Y(0) + 13))); }
    for (let y = Math.ceil(vista.yMin / py) * py; y <= vista.yMax; y += py) { ctx.beginPath(); ctx.moveTo(0, Y(y)); ctx.lineTo(dims.w, Y(y)); ctx.stroke(); if (Math.abs(y) > 1e-9) ctx.fillText(formatarResultado(y), Math.min(dims.w - 30, Math.max(4, X(0) + 4)), Y(y) - 3); }
    ctx.strokeStyle = 'rgba(220,240,236,.55)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(0, Y(0)); ctx.lineTo(dims.w, Y(0)); ctx.moveTo(X(0), 0); ctx.lineTo(X(0), dims.h); ctx.stroke();
    compiladas.forEach((f, i) => {
      if (!f) return;
      ctx.strokeStyle = CORES[i]; ctx.lineWidth = 2.4; ctx.beginPath();
      let ant = null;
      for (let p = 0; p <= dims.w; p += 1) {
        const x = vista.xMin + (p / dims.w) * (vista.xMax - vista.xMin);
        let y; try { y = f(x); } catch { y = NaN; }
        const ok = Number.isFinite(y) && Math.abs(Y(y)) < dims.h * 4;
        if (ok && ant !== null && Math.abs(Y(y) - ant) < dims.h) ctx.lineTo(p, Y(y)); else if (ok) ctx.moveTo(p, Y(y));
        ant = ok ? Y(y) : null;
      }
      ctx.stroke();
    });
  }

  function redimensionar() {
    const r = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    dims = { w: r.width, h: r.height };
    canvas.width = r.width * dpr; canvas.height = r.height * dpr;
    canvas.style.width = `${r.width}px`; canvas.style.height = `${r.height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const proporcao = r.height / r.width;
    const cx = (vista.yMin + vista.yMax) / 2, meia = ((vista.xMax - vista.xMin) * proporcao) / 2;
    vista.yMin = cx - meia; vista.yMax = cx + meia;
    desenhar();
  }

  const zoom = (fator) => {
    const cx = (vista.xMin + vista.xMax) / 2, cy = (vista.yMin + vista.yMax) / 2;
    vista.xMin = cx - (cx - vista.xMin) * fator; vista.xMax = cx + (vista.xMax - cx) * fator;
    vista.yMin = cy - (cy - vista.yMin) * fator; vista.yMax = cy + (vista.yMax - cy) * fator;
    desenhar();
  };
  let arrasto = null;
  canvas.addEventListener('pointerdown', (e) => { arrasto = { x: e.clientX, y: e.clientY }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    const x = vista.xMin + ((e.clientX - r.left) / dims.w) * (vista.xMax - vista.xMin);
    $('.leitura-cursor', caixa).textContent = `x = ${formatarResultado(+x.toFixed(3))}${compiladas.map((f, i) => { if (!f) return ''; try { return ` · f${i + 1} = ${formatarResultado(+f(x).toFixed(4))}`; } catch { return ''; } }).join('')}`;
    if (!arrasto) return;
    const dx = ((e.clientX - arrasto.x) / dims.w) * (vista.xMax - vista.xMin), dy = ((e.clientY - arrasto.y) / dims.h) * (vista.yMax - vista.yMin);
    vista.xMin -= dx; vista.xMax -= dx; vista.yMin += dy; vista.yMax += dy;
    arrasto = { x: e.clientX, y: e.clientY };
    desenhar();
  });
  canvas.addEventListener('pointerup', () => { arrasto = null; });
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoom(e.deltaY > 0 ? 1.12 : .89); }, { passive: false });
  caixa.addEventListener('click', (e) => {
    const z = e.target.closest('[data-zoom]');
    if (z) zoom(Number(z.dataset.zoom));
    if (e.target.closest('[data-centro]')) { Object.assign(vista, { xMin: -10, xMax: 10, yMin: -8, yMax: 8 }); redimensionar(); }
  });
  const aoDigitar = debounce((e) => { const i = e.target.dataset.f; if (i == null) return; funcoes[i] = e.target.value; recompilar(); desenhar(); }, 200);
  caixa.addEventListener('input', aoDigitar);
  const ro = new ResizeObserver(redimensionar);
  ro.observe(canvas.parentElement);
  recompilar();
  return () => ro.disconnect();
}
