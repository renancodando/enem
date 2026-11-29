import { criarLab, eixos, curva, ponto, PALETA, formatar } from './base.js';

export function gases(alvo) {
  const N = 70;
  const lab = criarLab(alvo, {
    id: 'gases', titulo: 'Gases ideais: PV = nRT', altura: 320, animado: true,
    descricao: 'Aqueça o gás e as partículas ficam mais rápidas; diminua o volume e elas batem mais nas paredes. Pressão é isso: colisões.',
    alternativo: 'Partículas de gás em um recipiente com volume e temperatura ajustáveis',
    estadoInicial: { particulas: [] },
    controles: [
      { id: 'T', rotulo: 'Temperatura', min: 100, max: 800, passo: 10, valor: 300, unidade: 'K', casas: 0 },
      { id: 'V', rotulo: 'Volume', min: 5, max: 30, passo: 1, valor: 20, unidade: 'L', casas: 0 },
      { id: 'n', rotulo: 'Quantidade', min: .1, max: 2, passo: .1, valor: 1, unidade: 'mol', casas: 1 }
    ],
    leituras: [{ id: 'P', rotulo: 'Pressão' }, { id: 'tc', rotulo: 'Temperatura (°C)' }],
    calcular: ({ T, V, n }) => ({ P: `${formatar((n * .082 * T) / V)} atm`, tc: `${formatar(T - 273, 0)} °C` }),
    aoMudar(e) {
      if (!e.particulas.length) e.particulas = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), a: Math.random() * Math.PI * 2 }));
    },
    passo(e, dt) {
      const v = Math.sqrt(e.T / 300) * .35;
      const largura = e.V / 30;
      for (const p of e.particulas.slice(0, Math.round(N * e.n / 2))) {
        p.x += Math.cos(p.a) * v * dt; p.y += Math.sin(p.a) * v * dt;
        if (p.x < 0 || p.x > largura) { p.a = Math.PI - p.a; p.x = Math.min(Math.max(p.x, 0), largura); }
        if (p.y < 0 || p.y > 1) { p.a = -p.a; p.y = Math.min(Math.max(p.y, 0), 1); }
      }
    },
    desenhar(ctx, e, { w, h }) {
      const largura = (e.V / 30) * (w - 40);
      const quente = Math.min(1, (e.T - 100) / 700);
      ctx.strokeStyle = PALETA.ciano; ctx.lineWidth = 2;
      ctx.strokeRect(20, 16, largura, h - 32);
      ctx.fillStyle = `rgba(245,154,54,${.05 + quente * .12})`; ctx.fillRect(20, 16, largura, h - 32);
      ctx.fillStyle = PALETA.texto2; ctx.fillRect(20 + largura, 16, 8, h - 32);
      const r = Math.round(98 + quente * 157), g = Math.round(241 - quente * 50), b = Math.round(223 - quente * 160);
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      const largN = e.V / 30;
      for (const p of e.particulas.slice(0, Math.round(N * e.n / 2))) {
        ctx.beginPath(); ctx.arc(20 + (Math.min(p.x, largN) / largN) * largura, 16 + p.y * (h - 32), 3.4, 0, Math.PI * 2); ctx.fill();
      }
    }
  });
  return lab.limpar;
}

export function ph(alvo) {
  const lab = criarLab(alvo, {
    id: 'ph', titulo: 'Neutralização e pH (ácido forte + base forte)', altura: 280,
    descricao: 'Misture HCl e NaOH de mesma concentração. pH = −log[H⁺]. Perto da neutralização, uma gota muda o pH em várias unidades — por isso o “salto” da curva de titulação.',
    alternativo: 'Curva de titulação mostrando o pH em função do volume de base adicionado',
    controles: [
      { id: 'c', rotulo: 'Concentração das soluções', min: .01, max: 1, passo: .01, valor: .1, unidade: 'mol/L', casas: 2 },
      { id: 'va', rotulo: 'Volume de ácido', min: 10, max: 100, passo: 5, valor: 50, unidade: 'mL', casas: 0 },
      { id: 'vb', rotulo: 'Volume de base adicionado', min: 0, max: 100, passo: .5, valor: 25, unidade: 'mL', casas: 1 }
    ],
    leituras: [{ id: 'ph', rotulo: 'pH' }, { id: 'meio', rotulo: 'Meio' }],
    calcular: ({ c, va, vb }) => { const v = phMistura(c, va, vb); return { ph: formatar(v), meio: v < 6.95 ? 'ácido' : v > 7.05 ? 'básico' : 'neutro' }; },
    desenhar(ctx, { c, va, vb }, dims) {
      const g = eixos(ctx, dims, { xMin: 0, xMax: 100, yMin: 0, yMax: 14, passoX: 10, passoY: 2, rotuloX: 'mL de base', rotuloY: 'pH' });
      curva(ctx, (x) => phMistura(c, va, x), g, 0, 100, PALETA.ciano, 2.4, 600);
      ponto(ctx, g.X(vb), g.Y(phMistura(c, va, vb)), 6, PALETA.laranja);
      ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(g.X(0), g.Y(7)); ctx.lineTo(g.X(100), g.Y(7)); ctx.stroke(); ctx.setLineDash([]);
    }
  });
  return lab.limpar;
}

function phMistura(c, va, vb) {
  const molA = c * va / 1000, molB = c * vb / 1000, vt = (va + vb) / 1000;
  const ex = molA - molB;
  if (Math.abs(ex) < 1e-12) return 7;
  const conc = Math.abs(ex) / vt;
  const h = ex > 0 ? (conc + Math.sqrt(conc * conc + 4e-14)) / 2 : 1e-14 / ((conc + Math.sqrt(conc * conc + 4e-14)) / 2);
  return -Math.log10(h);
}

export function genetica(alvo) {
  const lab = criarLab(alvo, {
    id: 'genetica', titulo: 'Quadro de Punnett (monoibridismo)', altura: 200,
    descricao: 'Escolha os genótipos dos pais. Cada pai envia um alelo por gameta; o quadro mostra todas as combinações igualmente prováveis.',
    alternativo: 'Gráfico de pizza com as proporções genotípicas e quadro de Punnett',
    extraHtml: '<div class="lab-extra" data-punnett></div>',
    controles: [
      { id: 'p1', rotulo: 'Pai 1', valor: 'Aa', opcoes: [['AA', 'AA (dominante homozigoto)'], ['Aa', 'Aa (heterozigoto)'], ['aa', 'aa (recessivo)']] },
      { id: 'p2', rotulo: 'Pai 2', valor: 'Aa', opcoes: [['AA', 'AA (dominante homozigoto)'], ['Aa', 'Aa (heterozigoto)'], ['aa', 'aa (recessivo)']] }
    ],
    leituras: [{ id: 'geno', rotulo: 'Proporção genotípica' }, { id: 'feno', rotulo: 'Fenótipo dominante : recessivo' }],
    calcular: ({ p1, p2 }) => {
      const f = filhos(p1, p2);
      const c = (g) => f.filter((x) => x === g).length;
      return { geno: `AA ${c('AA')}/4 · Aa ${c('Aa')}/4 · aa ${c('aa')}/4`, feno: `${4 - c('aa')} : ${c('aa')}` };
    },
    aoMudar({ p1, p2 }) {
      const caixa = alvo.querySelector('[data-punnett]');
      if (!caixa) return;
      caixa.innerHTML = `<table class="punnett"><thead><tr><th></th>${[...p2].map((g) => `<th>${g}</th>`).join('')}</tr></thead><tbody>${[...p1].map((a) => `<tr><th>${a}</th>${[...p2].map((b) => `<td>${ordenar(a + b)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    },
    desenhar(ctx, { p1, p2 }, { w, h }) {
      const f = filhos(p1, p2);
      const fatias = [['AA', PALETA.ciano], ['Aa', PALETA.cianoClaro], ['aa', PALETA.laranja]];
      const cx = w / 2, cy = h / 2, r = Math.min(w, h) / 2 - 16;
      let a0 = -Math.PI / 2;
      for (const [g, c] of fatias) {
        const n = f.filter((x) => x === g).length;
        if (!n) continue;
        const a1 = a0 + (n / 4) * Math.PI * 2;
        ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, a0, a1); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#022624'; ctx.font = '600 13px Sora, sans-serif';
        const m = (a0 + a1) / 2;
        ctx.fillText(`${g} ${n * 25}%`, cx + Math.cos(m) * r * .55 - 24, cy + Math.sin(m) * r * .55 + 4);
        a0 = a1;
      }
    }
  });
  return lab.limpar;
}

const ordenar = (g) => [...g].sort((a, b) => (a === a.toUpperCase() ? -1 : 1) - (b === b.toUpperCase() ? -1 : 1)).join('');
const filhos = (p1, p2) => [...p1].flatMap((a) => [...p2].map((b) => ordenar(a + b)));

export function presaPredador(alvo) {
  const lab = criarLab(alvo, {
    id: 'presa-predador', titulo: 'Dinâmica presa–predador (Lotka–Volterra)', altura: 320,
    descricao: 'Mais presas → predadores aumentam → presas caem → predadores caem → presas se recuperam. O ciclo se repete com um atraso entre as curvas.',
    alternativo: 'Gráfico de duas populações oscilando ao longo do tempo, presas e predadores',
    controles: [
      { id: 'a', rotulo: 'Natalidade das presas', min: .2, max: 1.5, passo: .05, valor: .8, casas: 2 },
      { id: 'b', rotulo: 'Taxa de predação', min: .005, max: .05, passo: .001, valor: .02, casas: 3 },
      { id: 'd', rotulo: 'Mortalidade dos predadores', min: .2, max: 1.2, passo: .05, valor: .6, casas: 2 },
      { id: 'presas0', rotulo: 'Presas iniciais', min: 10, max: 120, passo: 5, valor: 50, casas: 0 }
    ],
    leituras: [{ id: 'eq', rotulo: 'Equilíbrio (presas, predadores)' }],
    calcular: ({ a, b, d }) => { const c = b * .5; return { eq: `(${formatar(d / c, 0)}, ${formatar(a / b, 0)})` }; },
    desenhar(ctx, { a, b, d, presas0 }, dims) {
      const c = b * .5, dt = .02, passos = 3000;
      let x = presas0, y = 15;
      const px = [], py = [];
      for (let i = 0; i < passos; i++) {
        const dx = a * x - b * x * y, dy = c * x * y - d * y;
        x = Math.max(0, x + dx * dt); y = Math.max(0, y + dy * dt);
        if (i % 6 === 0) { px.push(x); py.push(y); }
      }
      const max = Math.max(...px, ...py) * 1.1;
      const tMax = passos * dt;
      const g = eixos(ctx, dims, { xMin: 0, xMax: tMax, yMin: 0, yMax: max, passoX: 10, passoY: Math.ceil(max / 5 / 10) * 10 || 10, rotuloX: 'tempo', rotuloY: 'indivíduos' });
      const linha = (serie, cor) => curva(ctx, (t) => serie[Math.min(serie.length - 1, Math.round((t / tMax) * (serie.length - 1)))], g, 0, tMax, cor, 2.2, serie.length);
      linha(px, PALETA.ciano); linha(py, PALETA.laranja);
      ctx.font = '12px Sora, sans-serif';
      ctx.fillStyle = PALETA.ciano; ctx.fillText('presas', dims.w - 110, 22);
      ctx.fillStyle = PALETA.laranja; ctx.fillText('predadores', dims.w - 110, 40);
    }
  });
  return lab.limpar;
}
// RNCWEB
