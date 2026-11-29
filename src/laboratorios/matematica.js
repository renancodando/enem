import { criarLab, eixos, curva, ponto, PALETA, formatar } from './base.js';

const real = (v) => `R$ ${v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function porcentagem(alvo) {
  const lab = criarLab(alvo, {
    id: 'porcentagem', titulo: 'Porcentagem e fator multiplicativo', altura: 260,
    descricao: 'Cada quadradinho é 1%. Mude a porcentagem e o valor e veja a parte, o aumento e o desconto usando o fator.',
    alternativo: 'Grade de 100 quadrados com a porcentagem escolhida destacada e barras comparando valor original, com aumento e com desconto',
    controles: [
      { id: 'p', rotulo: 'Porcentagem', min: 0, max: 100, passo: 1, valor: 15, unidade: '%', casas: 0 },
      { id: 'v', rotulo: 'Valor', min: 10, max: 1000, passo: 10, valor: 240, casas: 0 }
    ],
    leituras: [
      { id: 'parte', rotulo: 'Parte (p% do valor)' },
      { id: 'aumento', rotulo: 'Com aumento' },
      { id: 'desconto', rotulo: 'Com desconto' },
      { id: 'fatores', rotulo: 'Fatores' }
    ],
    calcular: ({ p, v }) => ({
      parte: real(v * p / 100),
      aumento: real(v * (1 + p / 100)),
      desconto: real(v * (1 - p / 100)),
      fatores: `× ${formatar(1 + p / 100)} / × ${formatar(1 - p / 100)}`
    }),
    desenhar(ctx, { p, v }, { w, h }) {
      const lado = Math.min(h - 30, w * .42);
      const cel = lado / 10;
      const x0 = 16, y0 = (h - lado) / 2;
      for (let i = 0; i < 100; i++) {
        const lin = Math.floor(i / 10), col = i % 10;
        ctx.fillStyle = i < p ? PALETA.ciano : 'rgba(120,220,210,.12)';
        ctx.fillRect(x0 + col * cel + 1.5, y0 + lin * cel + 1.5, cel - 3, cel - 3);
      }
      const bx = x0 + lado + 30, largura = w - bx - 20;
      const max = v * 2;
      const barras = [['original', v, PALETA.texto2], [`+${p}%`, v * (1 + p / 100), PALETA.laranja], [`−${p}%`, v * (1 - p / 100), PALETA.ciano]];
      const alturaBarra = Math.min(34, (h - 60) / 3 - 14);
      barras.forEach(([rot, val, c], i) => {
        const y = y0 + i * (alturaBarra + 24) + 18;
        ctx.fillStyle = 'rgba(120,220,210,.08)';
        ctx.fillRect(bx, y, largura, alturaBarra);
        ctx.fillStyle = c;
        ctx.fillRect(bx, y, largura * (val / max), alturaBarra);
        ctx.fillStyle = PALETA.texto;
        ctx.font = '12px Sora, sans-serif';
        ctx.fillText(`${rot}: ${real(val)}`, bx, y - 6);
      });
    }
  });
  return lab.limpar;
}

export function funcaoAfim(alvo) {
  const lab = criarLab(alvo, {
    id: 'funcao-afim', titulo: 'Função afim: f(x) = ax + b', altura: 360,
    descricao: 'O coeficiente <strong>a</strong> é a taxa de variação (inclinação); <strong>b</strong> é onde a reta corta o eixo y.',
    alternativo: 'Gráfico de uma reta no plano cartesiano que muda conforme os coeficientes a e b',
    controles: [
      { id: 'a', rotulo: 'a (inclinação)', min: -5, max: 5, passo: .1, valor: 2, casas: 1 },
      { id: 'b', rotulo: 'b (coef. linear)', min: -8, max: 8, passo: .5, valor: -3, casas: 1 }
    ],
    leituras: [{ id: 'lei', rotulo: 'Lei' }, { id: 'raiz', rotulo: 'Raiz (f(x) = 0)' }, { id: 'tipo', rotulo: 'Comportamento' }],
    calcular: ({ a, b }) => ({
      lei: `f(x) = ${formatar(a, 1)}x ${b >= 0 ? '+' : '−'} ${formatar(Math.abs(b), 1)}`,
      raiz: a === 0 ? (b === 0 ? 'todo x' : 'não tem') : `x = ${formatar(-b / a)}`,
      tipo: a > 0 ? 'crescente' : a < 0 ? 'decrescente' : 'constante'
    }),
    desenhar(ctx, { a, b }, dims) {
      const g = eixos(ctx, dims, { xMin: -8, xMax: 8, yMin: -10, yMax: 10, passoX: 2, passoY: 2 });
      curva(ctx, (x) => a * x + b, g, -8, 8);
      ponto(ctx, g.X(0), g.Y(b), 5, PALETA.laranja, `(0, ${formatar(b, 1)})`);
      if (a !== 0 && Math.abs(-b / a) <= 8) ponto(ctx, g.X(-b / a), g.Y(0), 5, PALETA.verde, 'raiz');
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = PALETA.laranjaClaro;
      ctx.beginPath(); ctx.moveTo(g.X(1), g.Y(a + b)); ctx.lineTo(g.X(2), g.Y(a + b)); ctx.lineTo(g.X(2), g.Y(2 * a + b)); ctx.stroke();
      ctx.fillStyle = PALETA.laranjaClaro;
      ctx.font = '11px Sora, sans-serif';
      ctx.fillText(`Δy = a = ${formatar(a, 1)}`, g.X(2) + 6, g.Y(1.5 * a + b));
      ctx.restore();
    }
  });
  return lab.limpar;
}

export function funcaoQuadratica(alvo) {
  const lab = criarLab(alvo, {
    id: 'funcao-quadratica', titulo: 'Função quadrática: f(x) = ax² + bx + c', altura: 360,
    descricao: 'Veja como cada coeficiente mexe na parábola, no vértice e nas raízes.',
    alternativo: 'Parábola no plano cartesiano com vértice e raízes destacados',
    controles: [
      { id: 'a', rotulo: 'a', min: -3, max: 3, passo: .1, valor: 1, casas: 1 },
      { id: 'b', rotulo: 'b', min: -8, max: 8, passo: .5, valor: -2, casas: 1 },
      { id: 'c', rotulo: 'c', min: -8, max: 8, passo: .5, valor: -3, casas: 1 }
    ],
    leituras: [{ id: 'delta', rotulo: 'Δ = b² − 4ac' }, { id: 'raizes', rotulo: 'Raízes' }, { id: 'vertice', rotulo: 'Vértice' }, { id: 'conc', rotulo: 'Concavidade' }],
    calcular: ({ a, b, c }) => {
      if (a === 0) return { delta: '—', raizes: 'a = 0: vira função afim', vertice: '—', conc: '—' };
      const d = b * b - 4 * a * c;
      const xv = -b / (2 * a), yv = -d / (4 * a);
      const raizes = d < 0 ? 'não há raízes reais' : d === 0 ? `x = ${formatar(xv)}` : `x₁ = ${formatar((-b - Math.sqrt(d)) / (2 * a))}, x₂ = ${formatar((-b + Math.sqrt(d)) / (2 * a))}`;
      return { delta: formatar(d), raizes, vertice: `(${formatar(xv)}, ${formatar(yv)})`, conc: a > 0 ? 'para cima (mínimo)' : 'para baixo (máximo)' };
    },
    desenhar(ctx, { a, b, c }, dims) {
      const g = eixos(ctx, dims, { xMin: -8, xMax: 8, yMin: -10, yMax: 10, passoX: 2, passoY: 2 });
      curva(ctx, (x) => a * x * x + b * x + c, g, -8, 8);
      if (a !== 0) {
        const d = b * b - 4 * a * c;
        const xv = -b / (2 * a), yv = -d / (4 * a);
        if (Math.abs(xv) <= 8 && Math.abs(yv) <= 10) ponto(ctx, g.X(xv), g.Y(yv), 5, PALETA.laranja, 'V');
        if (d >= 0) for (const r of [(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)]) if (Math.abs(r) <= 8) ponto(ctx, g.X(r), g.Y(0), 4.5, PALETA.verde);
      }
      if (Math.abs(c) <= 10) ponto(ctx, g.X(0), g.Y(c), 4, PALETA.azul);
    }
  });
  return lab.limpar;
}

export function juros(alvo) {
  const lab = criarLab(alvo, {
    id: 'juros', titulo: 'Juros simples × juros compostos', altura: 340,
    descricao: 'No simples, os juros de cada mês são sempre sobre o capital inicial (reta). No composto, juros rendem juros (curva exponencial).',
    alternativo: 'Gráfico comparando o montante de juros simples, em linha reta, com juros compostos, em curva crescente',
    controles: [
      { id: 'c', rotulo: 'Capital (R$)', min: 100, max: 10000, passo: 100, valor: 1000, casas: 0 },
      { id: 'i', rotulo: 'Taxa ao mês', min: .1, max: 10, passo: .1, valor: 2, unidade: '%', casas: 1 },
      { id: 't', rotulo: 'Tempo (meses)', min: 1, max: 120, passo: 1, valor: 36, casas: 0 }
    ],
    leituras: [{ id: 'ms', rotulo: 'Montante simples' }, { id: 'mc', rotulo: 'Montante composto' }, { id: 'dif', rotulo: 'Diferença' }],
    calcular: ({ c, i, t }) => {
      const ms = c * (1 + (i / 100) * t);
      const mc = c * (1 + i / 100) ** t;
      return { ms: real(ms), mc: real(mc), dif: real(mc - ms) };
    },
    desenhar(ctx, { c, i, t }, dims) {
      const max = c * (1 + i / 100) ** t * 1.1;
      const passoY = Math.pow(10, Math.floor(Math.log10(max / 4)));
      const g = eixos(ctx, dims, { xMin: 0, xMax: t, yMin: 0, yMax: max, passoX: Math.max(1, Math.round(t / 8)), passoY: Math.ceil(max / 5 / passoY) * passoY, margem: 52, rotuloX: 'meses', rotuloY: 'R$' });
      curva(ctx, (x) => c * (1 + (i / 100) * x), g, 0, t, PALETA.laranja);
      curva(ctx, (x) => c * (1 + i / 100) ** x, g, 0, t, PALETA.ciano);
      ctx.font = '12px Sora, sans-serif';
      ctx.fillStyle = PALETA.laranja; ctx.fillText('simples', dims.w - 120, 24);
      ctx.fillStyle = PALETA.ciano; ctx.fillText('composto', dims.w - 120, 42);
    }
  });
  return lab.limpar;
}

export function estatistica(alvo) {
  const lab = criarLab(alvo, {
    id: 'estatistica', titulo: 'Média, mediana, moda e desvio padrão', altura: 300,
    descricao: 'Digite os dados separados por espaço ou ponto e vírgula. Repare como um valor muito discrepante puxa a média mas quase não mexe na mediana.',
    alternativo: 'Diagrama de pontos dos dados com marcações da média e da mediana',
    estadoInicial: { dados: [6, 7, 7, 8, 5, 9, 7, 10, 6] },
    extraHtml: '<label class="campo lab-extra"><span>Dados</span><input class="entrada" data-dados value="6; 7; 7; 8; 5; 9; 7; 10; 6" inputmode="decimal"></label>',
    leituras: [{ id: 'n', rotulo: 'n' }, { id: 'media', rotulo: 'Média' }, { id: 'mediana', rotulo: 'Mediana' }, { id: 'moda', rotulo: 'Moda' }, { id: 'dp', rotulo: 'Desvio padrão (pop.)' }, { id: 'amp', rotulo: 'Amplitude' }],
    calcular: ({ dados }) => {
      if (!dados.length) return { n: 0, media: '—', mediana: '—', moda: '—', dp: '—', amp: '—' };
      const s = [...dados].sort((a, b) => a - b);
      const n = s.length;
      const media = s.reduce((a, b) => a + b, 0) / n;
      const mediana = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
      const freq = new Map();
      s.forEach((v) => freq.set(v, (freq.get(v) ?? 0) + 1));
      const maxF = Math.max(...freq.values());
      const modas = [...freq].filter(([, f]) => f === maxF).map(([v]) => v);
      const dp = Math.sqrt(s.reduce((acc, v) => acc + (v - media) ** 2, 0) / n);
      return { n, media, mediana, moda: maxF === 1 ? 'amodal' : modas.map((m) => formatar(m)).join(', '), dp, amp: s[n - 1] - s[0] };
    },
    desenhar(ctx, { dados }, dims) {
      if (!dados.length) return;
      const min = Math.min(...dados), max = Math.max(...dados);
      const folga = Math.max(1, (max - min) * .1);
      const g = eixos(ctx, dims, { xMin: Math.floor(min - folga), xMax: Math.ceil(max + folga), yMin: 0, yMax: 6, passoX: Math.max(1, Math.ceil((max - min) / 10)), passoY: 1, rotuloY: 'freq.' });
      const contagem = new Map();
      for (const v of dados) {
        const k = contagem.get(v) ?? 0;
        contagem.set(v, k + 1);
        ponto(ctx, g.X(v), g.Y(Math.min(5.6, k + .5)), 6, PALETA.ciano);
      }
      const media = dados.reduce((a, b) => a + b, 0) / dados.length;
      const s = [...dados].sort((a, b) => a - b);
      const n = s.length;
      const mediana = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
      for (const [v, c, r] of [[media, PALETA.laranja, 'média'], [mediana, PALETA.verde, 'mediana']]) {
        ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(g.X(v), g.Y(0)); ctx.lineTo(g.X(v), g.Y(6)); ctx.stroke();
        ctx.setLineDash([]); ctx.fillStyle = c; ctx.font = '12px Sora, sans-serif';
        ctx.fillText(r, g.X(v) + 5, r === 'média' ? 22 : 40);
      }
    }
  });
  alvo.querySelector('[data-dados]').addEventListener('input', (e) => {
    lab.estado.dados = e.target.value.split(/[;\s]+/).filter(Boolean).map((v) => Number(v.replace(',', '.'))).filter(Number.isFinite).slice(0, 200);
    lab.atualizarLeituras();
    lab.desenhar();
  });
  return lab.limpar;
}

export function probabilidade(alvo) {
  const lab = criarLab(alvo, {
    id: 'probabilidade', titulo: 'Lei dos grandes números com dados', altura: 320, animado: true, autoIniciar: false,
    descricao: 'Lance um dado muitas vezes: a frequência relativa de cada face se aproxima de 1/6 ≈ 16,7%. Em poucos lançamentos, tudo pode acontecer.',
    alternativo: 'Gráfico de barras com a frequência relativa de cada face do dado após muitos lançamentos',
    estadoInicial: { contagem: [0, 0, 0, 0, 0, 0], total: 0 },
    controles: [{ id: 'vel', rotulo: 'Lançamentos por quadro', min: 1, max: 200, passo: 1, valor: 20, casas: 0 }],
    acoes: [{ id: 'um', rotulo: 'Lançar 1', icone: 'play' }, { id: 'zerar', rotulo: 'Zerar', icone: 'reiniciar' }],
    leituras: [{ id: 'total', rotulo: 'Lançamentos' }, { id: 'desvio', rotulo: 'Maior desvio de 16,7%' }],
    calcularAoVivo: true,
    calcular: ({ contagem, total }) => ({
      total: total.toLocaleString('pt-BR'),
      desvio: total ? `${formatar(Math.max(...contagem.map((c) => Math.abs(c / total - 1 / 6))) * 100)} p.p.` : '—'
    }),
    passo(e) { for (let i = 0; i < e.vel; i++) { e.contagem[Math.floor(Math.random() * 6)]++; e.total++; } },
    aoAcao(id, e) {
      if (id === 'um') { e.contagem[Math.floor(Math.random() * 6)]++; e.total++; }
      if (id === 'zerar') { e.contagem = [0, 0, 0, 0, 0, 0]; e.total = 0; }
    },
    desenhar(ctx, { contagem, total }, dims) {
      const g = eixos(ctx, dims, { xMin: 0, xMax: 7, yMin: 0, yMax: .5, passoX: 1, passoY: .1, rotuloX: 'face', rotuloY: 'freq. relativa' });
      ctx.strokeStyle = PALETA.laranja; ctx.setLineDash([6, 4]); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(g.X(0), g.Y(1 / 6)); ctx.lineTo(g.X(7), g.Y(1 / 6)); ctx.stroke(); ctx.setLineDash([]);
      const larg = (g.X(1) - g.X(0)) * .6;
      contagem.forEach((c, i) => {
        const f = total ? c / total : 0;
        ctx.fillStyle = PALETA.ciano;
        ctx.fillRect(g.X(i + 1) - larg / 2, g.Y(f), larg, g.Y(0) - g.Y(f));
      });
    }
  });
  return lab.limpar;
}
// RNCWEB
