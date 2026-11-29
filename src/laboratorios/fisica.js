import { criarLab, eixos, curva, ponto, PALETA, formatar } from './base.js';

const G = 9.8;

export function lancamento(alvo) {
  const lab = criarLab(alvo, {
    id: 'lancamento', titulo: 'Lançamento oblíquo', altura: 340, animado: true,
    descricao: 'Sem resistência do ar, o movimento horizontal é uniforme e o vertical é uniformemente variado. Teste: 30° e 60° dão o mesmo alcance!',
    alternativo: 'Trajetória parabólica de um projétil lançado com velocidade e ângulo ajustáveis',
    estadoInicial: { t: 0 },
    controles: [
      { id: 'v0', rotulo: 'Velocidade inicial', min: 5, max: 40, passo: 1, valor: 20, unidade: 'm/s', casas: 0 },
      { id: 'ang', rotulo: 'Ângulo', min: 5, max: 85, passo: 1, valor: 45, unidade: '°', casas: 0 },
      { id: 'g', rotulo: 'Gravidade', min: 1.6, max: 24.8, passo: .1, valor: 9.8, unidade: 'm/s²', casas: 1 }
    ],
    acoes: [{ id: 'reiniciar', rotulo: 'Relançar', icone: 'reiniciar' }],
    leituras: [{ id: 'alc', rotulo: 'Alcance' }, { id: 'hmax', rotulo: 'Altura máxima' }, { id: 'tv', rotulo: 'Tempo de voo' }],
    calcular: ({ v0, ang, g }) => {
      const r = (ang * Math.PI) / 180;
      return { alc: `${formatar((v0 ** 2 * Math.sin(2 * r)) / g)} m`, hmax: `${formatar((v0 * Math.sin(r)) ** 2 / (2 * g))} m`, tv: `${formatar((2 * v0 * Math.sin(r)) / g)} s` };
    },
    aoMudar(e) { e.t = 0; },
    aoAcao(_, e, { tocar }) { e.t = 0; tocar(true); },
    passo(e, dt) {
      const r = (e.ang * Math.PI) / 180;
      const tv = (2 * e.v0 * Math.sin(r)) / e.g;
      e.t = e.t + dt * 1.2 > tv + .8 ? 0 : e.t + dt * 1.2;
    },
    desenhar(ctx, { v0, ang, g, t }, dims) {
      const r = (ang * Math.PI) / 180;
      const vx = v0 * Math.cos(r), vy = v0 * Math.sin(r);
      const xMax = Math.max(10, ((v0 ** 2) / g) * 1.12);
      const yMax = Math.max(5, ((v0 ** 2) / (2 * g)) * 1.15);
      const gr = eixos(ctx, dims, { xMin: 0, xMax, yMin: 0, yMax, passoX: Math.ceil(xMax / 8), passoY: Math.ceil(yMax / 5), rotuloX: 'x (m)', rotuloY: 'y (m)' });
      const tv = (2 * vy) / g;
      ctx.save(); ctx.setLineDash([4, 5]);
      curva(ctx, (x) => (x / vx) <= tv ? vy * (x / vx) - (g * (x / vx) ** 2) / 2 : NaN, gr, 0, vx * tv, 'rgba(98,241,223,.45)', 1.6);
      ctx.restore();
      const tt = Math.min(t, tv);
      const x = vx * tt, y = vy * tt - (g * tt * tt) / 2;
      ponto(ctx, gr.X(x), gr.Y(Math.max(0, y)), 7, PALETA.laranja);
      const vyAtual = vy - g * tt;
      ctx.strokeStyle = PALETA.laranjaClaro; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(gr.X(x), gr.Y(Math.max(0, y))); ctx.lineTo(gr.X(x) + vx * 2, gr.Y(Math.max(0, y)) - vyAtual * 2); ctx.stroke();
    }
  });
  return lab.limpar;
}

export function pendulo(alvo) {
  const lab = criarLab(alvo, {
    id: 'pendulo', titulo: 'Pêndulo simples e energia', altura: 340, animado: true,
    descricao: 'Para pequenas amplitudes, o período só depende do comprimento e da gravidade — não da massa. A energia troca de forma entre potencial e cinética.',
    alternativo: 'Pêndulo oscilando com barras de energia cinética e potencial',
    estadoInicial: { theta: 0, omega: 0, tempo: 0 },
    controles: [
      { id: 'L', rotulo: 'Comprimento', min: .2, max: 3, passo: .1, valor: 1.2, unidade: 'm', casas: 1 },
      { id: 'amp', rotulo: 'Amplitude', min: 5, max: 60, passo: 1, valor: 20, unidade: '°', casas: 0 },
      { id: 'g', rotulo: 'Gravidade', min: 1.6, max: 24.8, passo: .1, valor: 9.8, unidade: 'm/s²', casas: 1 }
    ],
    leituras: [{ id: 'T', rotulo: 'Período (pequenas oscilações)' }, { id: 'f', rotulo: 'Frequência' }],
    calcular: ({ L, g }) => {
      const T = 2 * Math.PI * Math.sqrt(L / g);
      return { T: `${formatar(T)} s`, f: `${formatar(1 / T)} Hz` };
    },
    aoMudar(e) { e.theta = (e.amp * Math.PI) / 180; e.omega = 0; },
    passo(e, dt) {
      const sub = 8;
      for (let i = 0; i < sub; i++) {
        const a = -(e.g / e.L) * Math.sin(e.theta);
        e.omega += a * (dt / sub);
        e.theta += e.omega * (dt / sub);
      }
    },
    desenhar(ctx, { L, theta, g, amp }, { w, h }) {
      const ox = w * .4, oy = 24;
      const escala = (h - 70) / 3.1;
      const px = ox + Math.sin(theta) * L * escala, py = oy + Math.cos(theta) * L * escala;
      ctx.strokeStyle = PALETA.eixo; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(ox - 40, oy); ctx.lineTo(ox + 40, oy); ctx.stroke();
      ctx.strokeStyle = PALETA.texto2; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(px, py); ctx.stroke();
      ponto(ctx, px, py, 13, PALETA.laranja);
      const hMax = L * (1 - Math.cos((amp * Math.PI) / 180));
      const hAt = L * (1 - Math.cos(theta));
      const total = g * hMax || 1;
      const ep = (g * hAt) / total, ec = Math.max(0, 1 - ep);
      const bx = w * .78, bh = h - 80;
      [['Ec', ec, PALETA.ciano], ['Ep', ep, PALETA.laranja]].forEach(([r, v, c], i) => {
        const x = bx + i * 44;
        ctx.fillStyle = 'rgba(120,220,210,.1)'; ctx.fillRect(x, 30, 30, bh);
        ctx.fillStyle = c; ctx.fillRect(x, 30 + bh * (1 - v), 30, bh * v);
        ctx.fillStyle = PALETA.texto; ctx.font = '12px Sora, sans-serif'; ctx.fillText(r, x + 6, 30 + bh + 18);
      });
    }
  });
  return lab.limpar;
}

export function circuito(alvo) {
  const lab = criarLab(alvo, {
    id: 'circuito', titulo: 'Lei de Ohm: resistores em série e em paralelo', altura: 300,
    descricao: 'Em série a corrente é a mesma e as resistências somam. Em paralelo a tensão é a mesma e a resistência equivalente fica menor que a menor delas.',
    alternativo: 'Esquema de circuito com fonte e dois resistores ligados em série ou em paralelo',
    controles: [
      { id: 'modo', rotulo: 'Ligação', valor: 'serie', opcoes: [['serie', 'Série'], ['paralelo', 'Paralelo']] },
      { id: 'U', rotulo: 'Tensão da fonte', min: 1, max: 220, passo: 1, valor: 12, unidade: 'V', casas: 0 },
      { id: 'r1', rotulo: 'R₁', min: 1, max: 100, passo: 1, valor: 4, unidade: 'Ω', casas: 0 },
      { id: 'r2', rotulo: 'R₂', min: 1, max: 100, passo: 1, valor: 12, unidade: 'Ω', casas: 0 }
    ],
    leituras: [{ id: 'req', rotulo: 'R equivalente' }, { id: 'i', rotulo: 'Corrente total' }, { id: 'p', rotulo: 'Potência total' }, { id: 'det', rotulo: 'Em cada resistor' }],
    calcular: ({ modo, U, r1, r2 }) => {
      const req = modo === 'serie' ? r1 + r2 : (r1 * r2) / (r1 + r2);
      const i = U / req;
      const det = modo === 'serie' ? `U₁ = ${formatar(i * r1)} V, U₂ = ${formatar(i * r2)} V` : `i₁ = ${formatar(U / r1)} A, i₂ = ${formatar(U / r2)} A`;
      return { req: `${formatar(req)} Ω`, i: `${formatar(i)} A`, p: `${formatar(U * i)} W`, det };
    },
    desenhar(ctx, { modo }, { w, h }) {
      ctx.strokeStyle = PALETA.ciano; ctx.lineWidth = 3; ctx.lineJoin = 'round';
      const x0 = w * .15, x1 = w * .85, y0 = h * .2, y1 = h * .8;
      const resistor = (x, y, horizontal, rot) => {
        ctx.save(); ctx.strokeStyle = PALETA.laranja; ctx.beginPath();
        const n = 6, comp = 70, amp = 9;
        for (let k = 0; k <= n; k++) {
          const t = (k / n) * comp - comp / 2;
          const d = k === 0 || k === n ? 0 : (k % 2 ? amp : -amp);
          if (horizontal) (k ? ctx.lineTo : ctx.moveTo).call(ctx, x + t, y + d); else (k ? ctx.lineTo : ctx.moveTo).call(ctx, x + d, y + t);
        }
        ctx.stroke(); ctx.fillStyle = PALETA.texto; ctx.font = '13px Sora, sans-serif'; ctx.fillText(rot, horizontal ? x - 8 : x + 16, horizontal ? y - 16 : y + 4);
        ctx.restore();
      };
      ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x0, y0);
      if (modo === 'serie') {
        const xm1 = x0 + (x1 - x0) * .33, xm2 = x0 + (x1 - x0) * .66;
        ctx.lineTo(xm1 - 35, y0); ctx.moveTo(xm1 + 35, y0); ctx.lineTo(xm2 - 35, y0); ctx.moveTo(xm2 + 35, y0); ctx.lineTo(x1, y0); ctx.lineTo(x1, y1); ctx.lineTo(x0, y1); ctx.stroke();
        resistor(xm1, y0, true, 'R₁'); resistor(xm2, y0, true, 'R₂');
      } else {
        const xa = x0 + (x1 - x0) * .45, xb = x1;
        ctx.lineTo(xb, y0); ctx.moveTo(xa, y0); ctx.lineTo(xa, (y0 + y1) / 2 - 35); ctx.moveTo(xa, (y0 + y1) / 2 + 35); ctx.lineTo(xa, y1);
        ctx.moveTo(xb, y0); ctx.lineTo(xb, (y0 + y1) / 2 - 35); ctx.moveTo(xb, (y0 + y1) / 2 + 35); ctx.lineTo(xb, y1); ctx.lineTo(x0, y1); ctx.stroke();
        resistor(xa, (y0 + y1) / 2, false, 'R₁'); resistor(xb, (y0 + y1) / 2, false, 'R₂');
      }
      ctx.fillStyle = '#020f0e'; ctx.fillRect(x0 - 14, (y0 + y1) / 2 - 12, 28, 24);
      ctx.strokeStyle = PALETA.texto; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x0 - 14, (y0 + y1) / 2 - 6); ctx.lineTo(x0 + 14, (y0 + y1) / 2 - 6); ctx.stroke();
      ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0 - 7, (y0 + y1) / 2 + 6); ctx.lineTo(x0 + 7, (y0 + y1) / 2 + 6); ctx.stroke();
      ctx.fillStyle = PALETA.texto; ctx.font = '13px Sora, sans-serif'; ctx.fillText('U', x0 - 34, (y0 + y1) / 2 + 4);
    }
  });
  return lab.limpar;
}

export function ondas(alvo) {
  const lab = criarLab(alvo, {
    id: 'ondas', titulo: 'Ondas: v = λ · f e superposição', altura: 320, animado: true,
    descricao: 'Mude frequência e comprimento de onda; a velocidade é o produto dos dois. Ligue a segunda onda para ver interferência construtiva e destrutiva.',
    alternativo: 'Ondas senoidais se propagando e sua soma (superposição)',
    estadoInicial: { t: 0 },
    controles: [
      { id: 'f', rotulo: 'Frequência', min: .2, max: 3, passo: .1, valor: 1, unidade: 'Hz', casas: 1 },
      { id: 'lam', rotulo: 'Comprimento de onda λ', min: .5, max: 6, passo: .1, valor: 3, unidade: 'm', casas: 1 },
      { id: 'A', rotulo: 'Amplitude', min: .2, max: 1.5, passo: .1, valor: 1, unidade: 'm', casas: 1 },
      { id: 'fase', rotulo: 'Defasagem da 2ª onda', min: 0, max: 360, passo: 15, valor: 0, unidade: '°', casas: 0 },
      { id: 'dupla', rotulo: 'Segunda onda', valor: 'nao', opcoes: [['nao', 'Desligada'], ['sim', 'Ligada']] }
    ],
    leituras: [{ id: 'v', rotulo: 'Velocidade v = λf' }, { id: 'T', rotulo: 'Período T = 1/f' }, { id: 'int', rotulo: 'Interferência' }],
    calcular: ({ f, lam, fase, dupla }) => ({
      v: `${formatar(lam * f)} m/s`, T: `${formatar(1 / f)} s`,
      int: dupla === 'nao' ? '—' : fase % 360 === 0 ? 'construtiva' : fase % 360 === 180 ? 'destrutiva' : 'parcial'
    }),
    passo(e, dt) { e.t += dt; },
    desenhar(ctx, { f, lam, A, fase, dupla, t }, dims) {
      const g = eixos(ctx, dims, { xMin: 0, xMax: 12, yMin: -3.2, yMax: 3.2, passoX: 1, passoY: 1, rotuloX: 'x (m)', rotuloY: 'y (m)' });
      const k = (2 * Math.PI) / lam, w = 2 * Math.PI * f, ph = (fase * Math.PI) / 180;
      const y1 = (x) => A * Math.sin(k * x - w * t);
      const y2 = (x) => A * Math.sin(k * x - w * t + ph);
      if (dupla === 'sim') {
        curva(ctx, y1, g, 0, 12, 'rgba(98,241,223,.45)', 1.5);
        curva(ctx, y2, g, 0, 12, 'rgba(255,191,95,.5)', 1.5);
        curva(ctx, (x) => y1(x) + y2(x), g, 0, 12, PALETA.texto, 2.6);
      } else curva(ctx, y1, g, 0, 12, PALETA.ciano, 2.6);
    }
  });
  return lab.limpar;
}

export function lentes(alvo) {
  const lab = criarLab(alvo, {
    id: 'lentes', titulo: 'Lentes: formação de imagens', altura: 320,
    descricao: 'Equação de Gauss: 1/f = 1/p + 1/p′. Aproxime o objeto do foco de uma lente convergente e veja a imagem virar virtual e ampliada (lupa).',
    alternativo: 'Diagrama de raios de uma lente com objeto e imagem',
    controles: [
      { id: 'tipo', rotulo: 'Lente', valor: 'conv', opcoes: [['conv', 'Convergente'], ['div', 'Divergente']] },
      { id: 'fAbs', rotulo: 'Distância focal |f|', min: 2, max: 10, passo: .5, valor: 5, unidade: 'cm', casas: 1 },
      { id: 'p', rotulo: 'Distância do objeto p', min: 1, max: 25, passo: .5, valor: 12, unidade: 'cm', casas: 1 }
    ],
    leituras: [{ id: 'pl', rotulo: 'Posição da imagem p′' }, { id: 'A', rotulo: 'Aumento A = −p′/p' }, { id: 'nat', rotulo: 'Natureza' }],
    calcular: ({ tipo, fAbs, p }) => {
      const f = tipo === 'conv' ? fAbs : -fAbs;
      if (Math.abs(p - f) < 1e-9) return { pl: 'no infinito', A: '—', nat: 'imagem imprópria (objeto no foco)' };
      const pl = (f * p) / (p - f);
      const A = -pl / p;
      return { pl: `${formatar(pl)} cm`, A: formatar(A), nat: `${pl > 0 ? 'real' : 'virtual'}, ${A < 0 ? 'invertida' : 'direita'}, ${Math.abs(A) > 1 ? 'maior' : Math.abs(A) < 1 ? 'menor' : 'mesmo tamanho'}` };
    },
    desenhar(ctx, { tipo, fAbs, p }, { w, h }) {
      const f = tipo === 'conv' ? fAbs : -fAbs;
      const cx = w / 2, cy = h / 2, esc = (w - 40) / 54;
      const X = (x) => cx + x * esc;
      const alturaObj = 3;
      ctx.strokeStyle = PALETA.eixo; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(10, cy); ctx.lineTo(w - 10, cy); ctx.stroke();
      ctx.strokeStyle = PALETA.ciano; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx, cy - h * .4); ctx.lineTo(cx, cy + h * .4); ctx.stroke();
      for (const s of [-1, 1]) ponto(ctx, X(s * fAbs), cy, 3.5, PALETA.texto2, s < 0 ? 'F' : 'F′');
      const Ypx = (y) => cy - y * esc;
      ctx.strokeStyle = PALETA.laranja; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(X(-p), cy); ctx.lineTo(X(-p), Ypx(alturaObj)); ctx.stroke();
      if (Math.abs(p - f) < 1e-9) return;
      const pl = (f * p) / (p - f), A = -pl / p;
      const xi = X(pl), yi = Ypx(alturaObj * A);
      const topoObj = [X(-p), Ypx(alturaObj)];
      const naLente = [cx, Ypx(alturaObj)];
      const foco = [X(f), cy];
      const estender = (a, b, ate) => [ate, a[1] + ((b[1] - a[1]) / ((b[0] - a[0]) || 1e-6)) * (ate - a[0])];
      ctx.strokeStyle = 'rgba(255,191,95,.85)'; ctx.lineWidth = 1.4;
      const saida1 = estender(naLente, foco, w);
      ctx.beginPath(); ctx.moveTo(...topoObj); ctx.lineTo(...naLente); ctx.lineTo(...saida1); ctx.stroke();
      const saida2 = estender(topoObj, [cx, cy], w);
      ctx.beginPath(); ctx.moveTo(...topoObj); ctx.lineTo(...saida2); ctx.stroke();
      if (pl < 0) {
        ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(255,191,95,.45)';
        ctx.beginPath(); ctx.moveTo(...naLente); ctx.lineTo(xi, yi); ctx.moveTo(cx, cy); ctx.lineTo(xi, yi); ctx.stroke();
      }
      ctx.setLineDash(pl < 0 ? [5, 4] : []);
      ctx.strokeStyle = pl < 0 ? 'rgba(98,241,223,.7)' : PALETA.cianoClaro; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(xi, cy); ctx.lineTo(xi, yi); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = PALETA.texto; ctx.font = '12px Sora, sans-serif';
      ctx.fillText('objeto', X(-p) - 20, Ypx(alturaObj) - 8);
      ctx.fillText('imagem', xi - 22, yi + (A < 0 ? 16 : -8));
    }
  });
  return lab.limpar;
}

export function planoInclinado(alvo) {
  const lab = criarLab(alvo, {
    id: 'plano-inclinado', titulo: 'Plano inclinado com atrito', altura: 300,
    descricao: 'O peso se divide em componente paralela (P·senθ) e normal (P·cosθ). O bloco só desliza se P·senθ vencer o atrito estático máximo μ·N.',
    alternativo: 'Bloco sobre um plano inclinado com vetores de força',
    controles: [
      { id: 'm', rotulo: 'Massa', min: 1, max: 50, passo: 1, valor: 10, unidade: 'kg', casas: 0 },
      { id: 'th', rotulo: 'Inclinação θ', min: 0, max: 60, passo: 1, valor: 25, unidade: '°', casas: 0 },
      { id: 'mu', rotulo: 'Coef. de atrito μ', min: 0, max: 1, passo: .05, valor: .3, casas: 2 }
    ],
    leituras: [{ id: 'px', rotulo: 'P·senθ' }, { id: 'n', rotulo: 'Normal N' }, { id: 'fat', rotulo: 'Atrito máximo μN' }, { id: 'a', rotulo: 'Aceleração' }],
    calcular: ({ m, th, mu }) => {
      const r = (th * Math.PI) / 180, P = m * G;
      const px = P * Math.sin(r), n = P * Math.cos(r), fat = mu * n;
      const a = px > fat ? (px - fat) / m : 0;
      return { px: `${formatar(px)} N`, n: `${formatar(n)} N`, fat: `${formatar(fat)} N`, a: a ? `${formatar(a)} m/s²` : 'em repouso' };
    },
    desenhar(ctx, { th, m, mu }, { w, h }) {
      const r = (th * Math.PI) / 180;
      const base = w * .72, x0 = w * .12, y0 = h - 26;
      const topoY = Math.max(16, y0 - Math.tan(r) * base);
      const ang = Math.atan2(y0 - topoY, base);
      ctx.fillStyle = 'rgba(47,211,193,.12)'; ctx.strokeStyle = PALETA.ciano; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + base, y0); ctx.lineTo(x0, topoY); ctx.closePath(); ctx.fill(); ctx.stroke();
      const t = .42, bx = x0 + base * t, by = topoY + (y0 - topoY) * t;
      ctx.save(); ctx.translate(bx, by); ctx.rotate(ang);
      ctx.fillStyle = PALETA.laranja; ctx.fillRect(-22, -36, 44, 36);
      ctx.restore();
      const n = [Math.sin(ang), -Math.cos(ang)], d = [Math.cos(ang), Math.sin(ang)];
      const c = [bx + n[0] * 18, by + n[1] * 18];
      const P = m * G, esc = 110 / (50 * G);
      const seta = (vx, vy, cor, rot) => {
        ctx.strokeStyle = cor; ctx.fillStyle = cor; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(...c); ctx.lineTo(c[0] + vx, c[1] + vy); ctx.stroke();
        ctx.font = '12px Sora, sans-serif'; ctx.fillText(rot, c[0] + vx + 4, c[1] + vy + 4);
      };
      seta(0, P * esc, PALETA.texto, 'P');
      const N = P * Math.cos(r);
      seta(n[0] * N * esc, n[1] * N * esc, PALETA.azul, 'N');
      const fat = Math.min(mu * N, P * Math.sin(r));
      if (fat > 0) seta(-d[0] * fat * esc, -d[1] * fat * esc, PALETA.verde, 'Fat');
    }
  });
  return lab.limpar;
}
// RNCWEB
