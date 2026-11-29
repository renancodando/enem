// Laboratórios extras de Matemática e Física. Mesmo motor (criarLab): controles → cálculo → desenho. RNCWEB
import { criarLab, eixos, curva, ponto, PALETA, formatar } from './base.js';

export const txt = (ctx, s, x, y, c = PALETA.texto, t = 12, alinhar = 'left') => { ctx.fillStyle = c; ctx.font = `${t}px Sora, sans-serif`; ctx.textAlign = alinhar; ctx.fillText(s, x, y); ctx.textAlign = 'left'; };
export function barras(ctx, itens, { w, h }, max = Math.max(...itens.map((i) => i.valor), 1e-9)) {
  const larg = Math.min(90, (w - 40) / itens.length - 16), base = h - 34;
  itens.forEach((it, i) => {
    const x = 30 + i * ((w - 40) / itens.length) + 8;
    const alt = Math.max(0, (base - 30) * (it.valor / max));
    ctx.fillStyle = 'rgba(120,220,210,.08)'; ctx.fillRect(x, 30, larg, base - 30);
    ctx.fillStyle = it.cor ?? PALETA.ciano; ctx.fillRect(x, base - alt, larg, alt);
    txt(ctx, it.rotulo, x + larg / 2, h - 14, PALETA.texto2, 11, 'center');
    txt(ctx, it.texto ?? formatar(it.valor), x + larg / 2, base - alt - 6, PALETA.texto, 11, 'center');
  });
}
const lab = (alvo, cfg) => criarLab(alvo, cfg).limpar;
const rad = (g) => (g * Math.PI) / 180;

export const trigonometria = (alvo) => lab(alvo, {
  id: 'trigonometria', titulo: 'Ciclo trigonométrico', altura: 340,
  descricao: 'O seno é a projeção no eixo vertical; o cosseno, no horizontal. Gire o ângulo e compare com a tabela dos ângulos notáveis.',
  alternativo: 'Círculo de raio 1 com o ângulo escolhido e as projeções de seno e cosseno',
  controles: [{ id: 'a', rotulo: 'Ângulo', min: 0, max: 360, passo: 1, valor: 30, unidade: '°', casas: 0 }],
  leituras: [{ id: 's', rotulo: 'sen θ' }, { id: 'c', rotulo: 'cos θ' }, { id: 't', rotulo: 'tg θ' }, { id: 'q', rotulo: 'Quadrante' }],
  calcular: ({ a }) => ({ s: formatar(Math.sin(rad(a)), 3), c: formatar(Math.cos(rad(a)), 3), t: Math.abs(Math.cos(rad(a))) < 1e-9 ? 'não existe' : formatar(Math.tan(rad(a)), 3), q: a % 90 === 0 ? 'sobre um eixo' : `${Math.floor(a / 90) + 1}º` }),
  desenhar(ctx, { a }, { w, h }) {
    const r = Math.min(w, h) / 2 - 30, cx = w / 2, cy = h / 2;
    ctx.strokeStyle = PALETA.eixo; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx - r - 14, cy); ctx.lineTo(cx + r + 14, cy); ctx.moveTo(cx, cy - r - 14); ctx.lineTo(cx, cy + r + 14); ctx.stroke();
    ctx.strokeStyle = PALETA.ciano; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    const px = cx + r * Math.cos(rad(a)), py = cy - r * Math.sin(rad(a));
    ctx.strokeStyle = PALETA.texto; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.stroke();
    ctx.setLineDash([4, 4]); ctx.strokeStyle = PALETA.laranja; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, cy); ctx.stroke();
    ctx.strokeStyle = PALETA.verde; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(cx, py); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = PALETA.laranjaClaro; ctx.beginPath(); ctx.arc(cx, cy, 22, 0, -rad(a), true); ctx.stroke();
    ponto(ctx, px, py, 5, PALETA.laranja);
    txt(ctx, 'sen', px + 6, (py + cy) / 2, PALETA.laranja); txt(ctx, 'cos', (px + cx) / 2, py - 8, PALETA.verde);
  }
});

export const exponencial = (alvo) => lab(alvo, {
  id: 'exponencial', titulo: 'Função exponencial e logaritmo', altura: 340,
  descricao: 'f(x) = a · bˣ. Com b > 1 a curva cresce multiplicando; com 0 < b < 1, decai. O logaritmo responde: “b elevado a quanto dá y?”.',
  alternativo: 'Gráfico da função exponencial escolhida',
  controles: [{ id: 'a', rotulo: 'a (valor inicial)', min: 0.5, max: 5, passo: 0.5, valor: 1, casas: 1 }, { id: 'b', rotulo: 'b (base)', min: 0.2, max: 3, passo: 0.1, valor: 2, casas: 1 }, { id: 'x', rotulo: 'x', min: -3, max: 5, passo: 1, valor: 3, casas: 0 }],
  leituras: [{ id: 'y', rotulo: 'f(x)' }, { id: 'tipo', rotulo: 'Comportamento' }, { id: 'log', rotulo: 'log_b (f(x)/a)' }],
  calcular: ({ a, b, x }) => ({ y: formatar(a * b ** x, 3), tipo: b > 1 ? 'crescimento' : b < 1 ? 'decaimento' : 'constante', log: b === 1 ? '—' : formatar(Math.log((a * b ** x) / a) / Math.log(b), 2) }),
  desenhar(ctx, { a, b, x }, dims) {
    const g = eixos(ctx, dims, { xMin: -3, xMax: 5, yMin: 0, yMax: 20, passoX: 1, passoY: 4 });
    curva(ctx, (t) => a * b ** t, g, -3, 5);
    ponto(ctx, g.X(x), g.Y(Math.min(20, a * b ** x)), 5, PALETA.laranja, `(${x}; ${formatar(a * b ** x, 2)})`);
  }
});

export const progressoes = (alvo) => lab(alvo, {
  id: 'progressoes', titulo: 'PA × PG', altura: 300,
  descricao: 'A PA soma a razão a cada termo; a PG multiplica. Compare os 8 primeiros termos.',
  alternativo: 'Barras com os termos de uma progressão aritmética e de uma geométrica',
  controles: [{ id: 'a1', rotulo: '1º termo', min: 1, max: 10, passo: 1, valor: 2, casas: 0 }, { id: 'r', rotulo: 'Razão da PA', min: 1, max: 10, passo: 1, valor: 3, casas: 0 }, { id: 'q', rotulo: 'Razão da PG', min: 1, max: 3, passo: 0.1, valor: 1.5, casas: 1 }],
  leituras: [{ id: 'pa', rotulo: '8º termo da PA' }, { id: 'pg', rotulo: '8º termo da PG' }, { id: 'spa', rotulo: 'Soma da PA (8)' }],
  calcular: ({ a1, r, q }) => ({ pa: formatar(a1 + 7 * r), pg: formatar(a1 * q ** 7, 2), spa: formatar(((a1 + a1 + 7 * r) * 8) / 2) }),
  desenhar(ctx, { a1, r, q }, { w, h }) {
    const pa = Array.from({ length: 8 }, (_, i) => a1 + i * r), pg = Array.from({ length: 8 }, (_, i) => a1 * q ** i);
    const max = Math.max(...pa, ...pg), base = h - 30, passo = (w - 40) / 8;
    pa.forEach((v, i) => {
      const x = 24 + i * passo;
      ctx.fillStyle = PALETA.ciano; ctx.fillRect(x, base - (base - 20) * (v / max), passo * 0.38, (base - 20) * (v / max));
      ctx.fillStyle = PALETA.laranja; ctx.fillRect(x + passo * 0.42, base - (base - 20) * (pg[i] / max), passo * 0.38, (base - 20) * (pg[i] / max));
      txt(ctx, `a${i + 1}`, x + passo * 0.4, h - 12, PALETA.texto2, 11, 'center');
    });
    txt(ctx, '■ PA', 24, 16, PALETA.ciano); txt(ctx, '■ PG', 80, 16, PALETA.laranja);
  }
});

export const combinatoria = (alvo) => lab(alvo, {
  id: 'combinatoria', titulo: 'Arranjo × combinação', altura: 260,
  descricao: 'Escolher p de n elementos: quando a ordem importa (pódio), é arranjo; quando não importa (comissão), combinação. A diferença é dividir por p!.',
  alternativo: 'Elementos disponíveis com os escolhidos destacados e barras comparando arranjo e combinação',
  controles: [{ id: 'n', rotulo: 'n (disponíveis)', min: 2, max: 12, passo: 1, valor: 8, casas: 0 }, { id: 'p', rotulo: 'p (escolhidos)', min: 1, max: 6, passo: 1, valor: 3, casas: 0 }],
  leituras: [{ id: 'arr', rotulo: 'Arranjo A(n,p)' }, { id: 'comb', rotulo: 'Combinação C(n,p)' }, { id: 'fat', rotulo: 'p!' }],
  calcular: ({ n, p }) => {
    const k = Math.min(n, p), fat = (m) => (m <= 1 ? 1 : m * fat(m - 1));
    const A = fat(n) / fat(n - k);
    return { arr: formatar(A), comb: formatar(A / fat(k)), fat: formatar(fat(k)) };
  },
  desenhar(ctx, { n, p }, { w, h }) {
    const k = Math.min(n, p), raio = Math.min(16, (w - 40) / n / 2 - 2);
    for (let i = 0; i < n; i++) { ctx.fillStyle = i < k ? PALETA.laranja : 'rgba(120,220,210,.25)'; ctx.beginPath(); ctx.arc(30 + raio + i * (raio * 2 + 4), 40, raio, 0, Math.PI * 2); ctx.fill(); }
    const fat = (m) => (m <= 1 ? 1 : m * fat(m - 1)), A = fat(n) / fat(n - k), C = A / fat(k);
    barras(ctx, [{ rotulo: 'Arranjo', valor: Math.log10(A + 1), texto: formatar(A), cor: PALETA.laranja }, { rotulo: 'Combinação', valor: Math.log10(C + 1), texto: formatar(C) }], { w, h: h - 10 }, Math.log10(A + 1));
    txt(ctx, 'escala logarítmica', w - 12, h - 2, PALETA.texto2, 10, 'right');
  }
});

export const solidos = (alvo) => lab(alvo, {
  id: 'solidos', titulo: 'Cilindro × cone', altura: 280,
  descricao: 'Mesma base e mesma altura: o cone tem exatamente um terço do volume do cilindro.',
  alternativo: 'Desenho de um cilindro e de um cone com o mesmo raio e altura',
  controles: [{ id: 'r', rotulo: 'Raio (m)', min: 0.5, max: 4, passo: 0.5, valor: 2, casas: 1 }, { id: 'hh', rotulo: 'Altura (m)', min: 1, max: 8, passo: 0.5, valor: 5, casas: 1 }],
  leituras: [{ id: 'vc', rotulo: 'Volume do cilindro' }, { id: 'vk', rotulo: 'Volume do cone' }, { id: 'l', rotulo: 'Cilindro em litros' }],
  calcular: ({ r, hh }) => ({ vc: `${formatar(Math.PI * r * r * hh, 2)} m³`, vk: `${formatar((Math.PI * r * r * hh) / 3, 2)} m³`, l: `${formatar(Math.PI * r * r * hh * 1000, 0)} L` }),
  desenhar(ctx, { r, hh }, { w, h }) {
    const e = Math.min((w / 2 - 40) / 8, (h - 50) / 8), R = r * e, H = hh * e, base = h - 26;
    [[w * 0.28, true], [w * 0.72, false]].forEach(([cx, cil]) => {
      ctx.strokeStyle = cil ? PALETA.ciano : PALETA.laranja; ctx.fillStyle = cil ? 'rgba(47,211,193,.15)' : 'rgba(245,154,54,.15)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(cx, base, R, R * 0.3, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath();
      if (cil) { ctx.moveTo(cx - R, base); ctx.lineTo(cx - R, base - H); ctx.moveTo(cx + R, base); ctx.lineTo(cx + R, base - H); ctx.stroke(); ctx.beginPath(); ctx.ellipse(cx, base - H, R, R * 0.3, 0, 0, Math.PI * 2); }
      else { ctx.moveTo(cx - R, base); ctx.lineTo(cx, base - H); ctx.lineTo(cx + R, base); }
      ctx.stroke();
      txt(ctx, cil ? 'cilindro' : 'cone', cx, 16, PALETA.texto2, 12, 'center');
    });
  }
});

export const pitagoras = (alvo) => lab(alvo, {
  id: 'pitagoras', titulo: 'Teorema de Pitágoras', altura: 320,
  descricao: 'A área do quadrado sobre a hipotenusa é igual à soma das áreas dos quadrados sobre os catetos.',
  alternativo: 'Triângulo retângulo com quadrados construídos sobre cada lado',
  controles: [{ id: 'a', rotulo: 'Cateto a', min: 1, max: 8, passo: 1, valor: 3, casas: 0 }, { id: 'b', rotulo: 'Cateto b', min: 1, max: 8, passo: 1, valor: 4, casas: 0 }],
  leituras: [{ id: 'c', rotulo: 'Hipotenusa' }, { id: 'areas', rotulo: 'a² + b² = c²' }],
  calcular: ({ a, b }) => ({ c: formatar(Math.hypot(a, b), 3), areas: `${a * a} + ${b * b} = ${a * a + b * b}` }),
  desenhar(ctx, { a, b }, { w, h }) {
    // extensão total da figura: (2a + b) na horizontal e (a + 2b) na vertical — centraliza sem cortar o quadrado da hipotenusa
    const e = Math.min((w - 20) / (2 * a + b), (h - 20) / (a + 2 * b));
    const ox = (w - (2 * a + b) * e) / 2 + a * e, oy = (h - (a + 2 * b) * e) / 2 + (a + b) * e;
    const P = [[ox, oy], [ox + b * e, oy], [ox, oy - a * e]];
    const quad = (p1, p2, c) => { const dx = p2[0] - p1[0], dy = p2[1] - p1[1]; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(...p1); ctx.lineTo(...p2); ctx.lineTo(p2[0] - dy, p2[1] + dx); ctx.lineTo(p1[0] - dy, p1[1] + dx); ctx.closePath(); ctx.fill(); };
    quad(P[0], P[1], 'rgba(47,211,193,.3)'); quad(P[2], P[0], 'rgba(69,217,143,.3)'); quad(P[1], P[2], 'rgba(245,154,54,.3)');
    ctx.strokeStyle = PALETA.texto; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(...P[0]); ctx.lineTo(...P[1]); ctx.lineTo(...P[2]); ctx.closePath(); ctx.stroke();
  }
});

export const distancia = (alvo) => lab(alvo, {
  id: 'distancia-pontos', titulo: 'Geometria analítica: distância e reta', altura: 340,
  descricao: 'Mova os pontos A e B. A distância é Pitágoras com Δx e Δy; o coeficiente angular é Δy ÷ Δx.',
  alternativo: 'Plano cartesiano com dois pontos, o segmento entre eles e o ponto médio',
  controles: [{ id: 'x1', rotulo: 'xA', min: -6, max: 6, passo: 1, valor: -3, casas: 0 }, { id: 'y1', rotulo: 'yA', min: -6, max: 6, passo: 1, valor: -2, casas: 0 }, { id: 'x2', rotulo: 'xB', min: -6, max: 6, passo: 1, valor: 3, casas: 0 }, { id: 'y2', rotulo: 'yB', min: -6, max: 6, passo: 1, valor: 6, casas: 0 }],
  leituras: [{ id: 'd', rotulo: 'Distância AB' }, { id: 'm', rotulo: 'Ponto médio' }, { id: 'k', rotulo: 'Coeficiente angular' }],
  calcular: ({ x1, y1, x2, y2 }) => ({ d: formatar(Math.hypot(x2 - x1, y2 - y1), 3), m: `(${formatar((x1 + x2) / 2)}; ${formatar((y1 + y2) / 2)})`, k: x1 === x2 ? 'reta vertical' : formatar((y2 - y1) / (x2 - x1), 3) }),
  desenhar(ctx, { x1, y1, x2, y2 }, dims) {
    const g = eixos(ctx, dims, { xMin: -7, xMax: 7, yMin: -7, yMax: 7, passoX: 1, passoY: 1 });
    ctx.setLineDash([4, 4]); ctx.strokeStyle = PALETA.texto2; ctx.beginPath(); ctx.moveTo(g.X(x1), g.Y(y1)); ctx.lineTo(g.X(x2), g.Y(y1)); ctx.lineTo(g.X(x2), g.Y(y2)); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = PALETA.ciano; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(g.X(x1), g.Y(y1)); ctx.lineTo(g.X(x2), g.Y(y2)); ctx.stroke();
    ponto(ctx, g.X(x1), g.Y(y1), 5, PALETA.laranja, 'A'); ponto(ctx, g.X(x2), g.Y(y2), 5, PALETA.laranja, 'B'); ponto(ctx, g.X((x1 + x2) / 2), g.Y((y1 + y2) / 2), 4, PALETA.verde, 'M');
  }
});

export const circulo = (alvo) => lab(alvo, {
  id: 'circulo', titulo: 'Círculo: comprimento e área', altura: 260,
  descricao: 'Dobrar o raio dobra o comprimento da circunferência, mas quadruplica a área.',
  alternativo: 'Círculo com raio e diâmetro marcados',
  controles: [{ id: 'r', rotulo: 'Raio', min: 1, max: 10, passo: 0.5, valor: 4, casas: 1 }, { id: 'pi', rotulo: 'Valor de π', tipo: 'selecao', valor: '3.14', opcoes: [['3', 'π = 3 (comum no Enem)'], ['3.14', 'π = 3,14'], [String(Math.PI), 'π real']] }],
  leituras: [{ id: 'c', rotulo: 'Comprimento 2πr' }, { id: 'a', rotulo: 'Área πr²' }],
  calcular: ({ r, pi }) => ({ c: formatar(2 * Number(pi) * r, 2), a: formatar(Number(pi) * r * r, 2) }),
  desenhar(ctx, { r }, { w, h }) {
    const R = ((Math.min(w, h) / 2 - 20) * r) / 10;
    ctx.fillStyle = 'rgba(47,211,193,.15)'; ctx.strokeStyle = PALETA.ciano; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(w / 2, h / 2, R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = PALETA.laranja; ctx.beginPath(); ctx.moveTo(w / 2, h / 2); ctx.lineTo(w / 2 + R, h / 2); ctx.stroke(); txt(ctx, 'r', w / 2 + R / 2, h / 2 - 6, PALETA.laranja, 13, 'center');
  }
});

export const muv = (alvo) => lab(alvo, {
  id: 'muv', titulo: 'MUV: gráficos de posição e velocidade', altura: 340,
  descricao: 'No MUV a velocidade varia linearmente (reta) e a posição, de forma quadrática (parábola). A área sob v × t é o deslocamento.',
  alternativo: 'Gráficos de velocidade e posição em função do tempo',
  controles: [{ id: 'v0', rotulo: 'v₀ (m/s)', min: -10, max: 10, passo: 1, valor: 2, casas: 0 }, { id: 'a', rotulo: 'a (m/s²)', min: -4, max: 4, passo: 0.5, valor: 1.5, casas: 1 }, { id: 't', rotulo: 'Instante t (s)', min: 0, max: 10, passo: 0.5, valor: 4, casas: 1 }],
  leituras: [{ id: 'v', rotulo: 'v(t)' }, { id: 's', rotulo: 'Δs até t' }, { id: 'p', rotulo: 'Inversão do sentido' }],
  calcular: ({ v0, a, t }) => ({ v: `${formatar(v0 + a * t, 2)} m/s`, s: `${formatar(v0 * t + (a * t * t) / 2, 2)} m`, p: a !== 0 && -v0 / a > 0 ? `t = ${formatar(-v0 / a, 2)} s` : 'não há' }),
  desenhar(ctx, { v0, a, t }, dims) {
    const g = eixos(ctx, dims, { xMin: 0, xMax: 10, yMin: -40, yMax: 80, passoX: 1, passoY: 20, rotuloX: 't', rotuloY: '' });
    curva(ctx, (x) => v0 + a * x, g, 0, 10, PALETA.ciano);
    curva(ctx, (x) => v0 * x + (a * x * x) / 2, g, 0, 10, PALETA.laranja);
    ponto(ctx, g.X(t), g.Y(v0 + a * t), 4, PALETA.ciano); ponto(ctx, g.X(t), g.Y(v0 * t + (a * t * t) / 2), 4, PALETA.laranja);
    txt(ctx, '— v(t)', g.X(0.3), 18, PALETA.ciano); txt(ctx, '— Δs(t)', g.X(2.3), 18, PALETA.laranja);
  }
});

export const queda = (alvo) => lab(alvo, {
  id: 'queda-livre', titulo: 'Queda livre e conservação de energia', altura: 320, animado: true, autoIniciar: false,
  descricao: 'Sem resistência do ar, o tempo de queda não depende da massa. Toda a energia potencial vira cinética.',
  alternativo: 'Objeto caindo de uma altura com marcadores de tempo',
  controles: [{ id: 'h0', rotulo: 'Altura (m)', min: 5, max: 80, passo: 5, valor: 45, casas: 0 }, { id: 'g', rotulo: 'Gravidade', tipo: 'selecao', valor: '10', opcoes: [['10', 'Terra (10 m/s²)'], ['1.6', 'Lua (1,6 m/s²)'], ['3.7', 'Marte (3,7 m/s²)']] }],
  estadoInicial: { tq: 0 },
  leituras: [{ id: 'tempo', rotulo: 'Tempo de queda' }, { id: 'v', rotulo: 'Velocidade final' }],
  calcular: ({ h0, g }) => ({ tempo: `${formatar(Math.sqrt((2 * h0) / Number(g)), 2)} s`, v: `${formatar(Math.sqrt(2 * Number(g) * h0), 2)} m/s` }),
  aoMudar: (e) => { e.tq = 0; },
  passo(e, dt) { const T = Math.sqrt((2 * e.h0) / Number(e.g)); e.tq = e.tq + dt > T + 0.8 ? 0 : e.tq + dt; },
  desenhar(ctx, { h0, g, tq }, { w, h }) {
    const topo = 24, base = h - 24, T = Math.sqrt((2 * h0) / Number(g)), tt = Math.min(tq, T);
    const y = topo + ((base - topo) * (Number(g) * tt * tt) / 2) / h0;
    ctx.fillStyle = 'rgba(120,220,210,.1)'; ctx.fillRect(w / 2 - 40, base, 80, 6);
    for (let k = 1; k * 0.5 <= T; k++) { const yy = topo + ((base - topo) * (Number(g) * (k * 0.5) ** 2) / 2) / h0; ctx.strokeStyle = PALETA.grade; ctx.beginPath(); ctx.moveTo(w / 2 - 60, yy); ctx.lineTo(w / 2 + 60, yy); ctx.stroke(); txt(ctx, `${formatar(k * 0.5, 1)} s`, w / 2 + 66, yy + 4, PALETA.texto2, 10); }
    ponto(ctx, w / 2, Math.min(y, base - 6), 9, PALETA.laranja);
    txt(ctx, `${h0} m`, 14, topo + 10, PALETA.texto2);
  }
});

export const pressaoHidro = (alvo) => lab(alvo, {
  id: 'pressao-hidrostatica', titulo: 'Pressão hidrostática (Stevin)', altura: 300,
  descricao: 'A pressão cresce linearmente com a profundidade: p = p₀ + d·g·h. Em água, +1 atm a cada ~10 m.',
  alternativo: 'Tanque de líquido com um mergulhador na profundidade escolhida',
  controles: [{ id: 'hh', rotulo: 'Profundidade (m)', min: 0, max: 50, passo: 1, valor: 20, casas: 0 }, { id: 'd', rotulo: 'Líquido', tipo: 'selecao', valor: '1000', opcoes: [['1000', 'Água doce'], ['1025', 'Água do mar'], ['800', 'Óleo'], ['13600', 'Mercúrio']] }],
  leituras: [{ id: 'pl', rotulo: 'Pressão do líquido' }, { id: 'pt', rotulo: 'Pressão total' }, { id: 'atm', rotulo: 'Em atmosferas' }],
  calcular: ({ hh, d }) => { const pl = Number(d) * 10 * hh; return { pl: `${formatar(pl / 1000, 1)} kPa`, pt: `${formatar((pl + 1e5) / 1000, 1)} kPa`, atm: `${formatar((pl + 1e5) / 1e5, 2)} atm` }; },
  desenhar(ctx, { hh, d }, { w, h }) {
    const topo = 20, fundo = h - 16, y = topo + ((fundo - topo) * hh) / 50;
    const grad = ctx.createLinearGradient(0, topo, 0, fundo); grad.addColorStop(0, 'rgba(47,211,193,.12)'); grad.addColorStop(1, Number(d) > 2000 ? 'rgba(200,200,210,.6)' : 'rgba(47,211,193,.5)');
    ctx.fillStyle = grad; ctx.fillRect(30, topo, w - 60, fundo - topo);
    ponto(ctx, w / 2, y, 8, PALETA.laranja, `${hh} m`);
    for (let k = 0; k <= 50; k += 10) txt(ctx, `${k} m`, 26, topo + ((fundo - topo) * k) / 50 + 4, PALETA.texto2, 10, 'right');
  }
});

export const empuxo = (alvo) => lab(alvo, {
  id: 'empuxo', titulo: 'Empuxo e flutuação', altura: 280,
  descricao: 'Um corpo flutua quando sua densidade média é menor que a do líquido. A fração submersa é d_corpo ÷ d_líquido.',
  alternativo: 'Bloco num recipiente com a parte submersa proporcional às densidades',
  controles: [{ id: 'dc', rotulo: 'Densidade do corpo (kg/m³)', min: 100, max: 2000, passo: 50, valor: 600, casas: 0 }, { id: 'dl', rotulo: 'Densidade do líquido (kg/m³)', min: 700, max: 1400, passo: 25, valor: 1000, casas: 0 }],
  leituras: [{ id: 'f', rotulo: 'Fração submersa' }, { id: 's', rotulo: 'Situação' }],
  calcular: ({ dc, dl }) => ({ f: dc >= dl ? '100%' : `${formatar((dc / dl) * 100, 1)}%`, s: dc < dl ? 'flutua' : dc === dl ? 'equilíbrio em qualquer profundidade' : 'afunda' }),
  desenhar(ctx, { dc, dl }, { w, h }) {
    const nivel = h * 0.4, lado = Math.min(90, h * 0.32);
    ctx.fillStyle = 'rgba(47,211,193,.3)'; ctx.fillRect(20, nivel, w - 40, h - nivel - 10);
    const sub = Math.min(1, dc / dl), y = dc < dl ? nivel - lado * (1 - sub) : h - 10 - lado;
    ctx.fillStyle = PALETA.laranja; ctx.fillRect(w / 2 - lado / 2, y, lado, lado);
    ctx.strokeStyle = PALETA.texto; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(20, nivel); ctx.lineTo(w - 20, nivel); ctx.stroke(); ctx.setLineDash([]);
  }
});

export const termometros = (alvo) => lab(alvo, {
  id: 'escalas-termometricas', titulo: 'Escalas termométricas', altura: 300,
  descricao: 'Celsius, Fahrenheit e Kelvin lado a lado. Kelvin não tem graus negativos: o zero absoluto é 0 K.',
  alternativo: 'Três termômetros marcando a mesma temperatura em escalas diferentes',
  controles: [{ id: 'c', rotulo: 'Temperatura (°C)', min: -273, max: 200, passo: 1, valor: 37, unidade: '°C', casas: 0 }],
  leituras: [{ id: 'f', rotulo: 'Fahrenheit' }, { id: 'k', rotulo: 'Kelvin' }],
  calcular: ({ c }) => ({ f: `${formatar((c * 9) / 5 + 32, 1)} °F`, k: `${formatar(c + 273.15, 2)} K` }),
  desenhar(ctx, { c }, { w, h }) {
    const topo = 24, base = h - 40, frac = (c + 273) / 473;
    [['°C', c], ['°F', (c * 9) / 5 + 32], ['K', c + 273.15]].forEach(([u, v], i) => {
      const x = w * (0.25 + i * 0.25);
      ctx.fillStyle = 'rgba(120,220,210,.12)'; ctx.fillRect(x - 8, topo, 16, base - topo);
      ctx.fillStyle = i === 1 ? PALETA.laranja : i === 2 ? PALETA.verde : PALETA.ciano; ctx.fillRect(x - 8, base - (base - topo) * frac, 16, (base - topo) * frac);
      ctx.beginPath(); ctx.arc(x, base + 10, 14, 0, Math.PI * 2); ctx.fill();
      txt(ctx, `${formatar(v, 1)} ${u}`, x, topo - 8, PALETA.texto, 12, 'center');
    });
  }
});

export const calorimetria = (alvo) => lab(alvo, {
  id: 'calorimetria', titulo: 'Trocas de calor: misturando água', altura: 260,
  descricao: 'O calor que a água quente perde é igual ao que a fria ganha: m₁c(T₁ − Tf) = m₂c(Tf − T₂).',
  alternativo: 'Barras com as temperaturas das duas porções de água e da mistura',
  controles: [{ id: 'm1', rotulo: 'Massa quente (g)', min: 50, max: 1000, passo: 50, valor: 300, casas: 0 }, { id: 't1', rotulo: 'Temperatura quente (°C)', min: 30, max: 100, passo: 1, valor: 80, casas: 0 }, { id: 'm2', rotulo: 'Massa fria (g)', min: 50, max: 1000, passo: 50, valor: 200, casas: 0 }, { id: 't2', rotulo: 'Temperatura fria (°C)', min: 0, max: 30, passo: 1, valor: 20, casas: 0 }],
  leituras: [{ id: 'tf', rotulo: 'Temperatura final' }, { id: 'q', rotulo: 'Calor trocado' }],
  calcular: ({ m1, t1, m2, t2 }) => { const tf = (m1 * t1 + m2 * t2) / (m1 + m2); return { tf: `${formatar(tf, 1)} °C`, q: `${formatar(m1 * (t1 - tf), 0)} cal` }; },
  desenhar(ctx, { m1, t1, m2, t2 }, dims) {
    const tf = (m1 * t1 + m2 * t2) / (m1 + m2);
    barras(ctx, [{ rotulo: 'quente', valor: t1, cor: PALETA.laranja, texto: `${t1} °C` }, { rotulo: 'mistura', valor: tf, cor: PALETA.verde, texto: `${formatar(tf, 1)} °C` }, { rotulo: 'fria', valor: t2, texto: `${t2} °C` }], dims, 100);
  }
});

export const consumoEnergia = (alvo) => lab(alvo, {
  id: 'consumo-energia', titulo: 'Consumo de energia em casa', altura: 260,
  descricao: 'E = P × Δt. Potência em kW vezes horas de uso dá kWh — a unidade da conta de luz.',
  alternativo: 'Barras com o consumo mensal de cada aparelho',
  controles: [{ id: 'ch', rotulo: 'Chuveiro (min/dia)', min: 0, max: 120, passo: 5, valor: 40, casas: 0 }, { id: 'ar', rotulo: 'Ar-condicionado (h/dia)', min: 0, max: 12, passo: 1, valor: 4, casas: 0 }, { id: 'tv', rotulo: 'TV (h/dia)', min: 0, max: 12, passo: 1, valor: 5, casas: 0 }, { id: 'tar', rotulo: 'Tarifa (R$/kWh)', min: 0.5, max: 1.2, passo: 0.05, valor: 0.8, casas: 2 }],
  leituras: [{ id: 'kwh', rotulo: 'Total no mês' }, { id: 'custo', rotulo: 'Custo estimado' }],
  calcular: ({ ch, ar, tv, tar }) => { const k = 5.5 * (ch / 60) * 30 + 1.2 * ar * 30 + 0.1 * tv * 30; return { kwh: `${formatar(k, 1)} kWh`, custo: `R$ ${formatar(k * tar, 2)}` }; },
  desenhar(ctx, { ch, ar, tv }, dims) {
    barras(ctx, [{ rotulo: 'chuveiro 5.500 W', valor: 5.5 * (ch / 60) * 30, cor: PALETA.laranja }, { rotulo: 'ar 1.200 W', valor: 1.2 * ar * 30 }, { rotulo: 'TV 100 W', valor: 0.1 * tv * 30, cor: PALETA.verde }].map((b) => ({ ...b, texto: `${formatar(b.valor, 1)} kWh` })), dims);
  }
});

export const transformador = (alvo) => lab(alvo, {
  id: 'transformador', titulo: 'Transformador', altura: 260,
  descricao: 'U₁/U₂ = N₁/N₂. Mais espiras no secundário elevam a tensão; menos espiras a reduzem. Só funciona com corrente alternada.',
  alternativo: 'Núcleo de ferro com duas bobinas de números de espiras diferentes',
  controles: [{ id: 'u1', rotulo: 'Tensão de entrada (V)', min: 10, max: 500, passo: 10, valor: 220, casas: 0 }, { id: 'n1', rotulo: 'Espiras primário', min: 10, max: 1000, passo: 10, valor: 500, casas: 0 }, { id: 'n2', rotulo: 'Espiras secundário', min: 10, max: 1000, passo: 10, valor: 50, casas: 0 }],
  leituras: [{ id: 'u2', rotulo: 'Tensão de saída' }, { id: 'tipo', rotulo: 'Tipo' }],
  calcular: ({ u1, n1, n2 }) => ({ u2: `${formatar((u1 * n2) / n1, 1)} V`, tipo: n2 > n1 ? 'elevador' : n2 < n1 ? 'abaixador' : 'isolador (1:1)' }),
  desenhar(ctx, { n1, n2 }, { w, h }) {
    ctx.strokeStyle = PALETA.texto2; ctx.lineWidth = 14; ctx.strokeRect(w * 0.3, 40, w * 0.4, h - 80);
    [[w * 0.3, n1, PALETA.ciano], [w * 0.7, n2, PALETA.laranja]].forEach(([x, n, c]) => {
      const voltas = Math.max(2, Math.round(n / 40)); ctx.strokeStyle = c; ctx.lineWidth = 2;
      for (let i = 0; i < voltas; i++) { const y = 54 + ((h - 108) * i) / voltas; ctx.beginPath(); ctx.ellipse(x, y, 16, 4, 0, 0, Math.PI * 2); ctx.stroke(); }
      txt(ctx, `${n} espiras`, x, h - 14, c, 12, 'center');
    });
  }
});

export const gravitacao = (alvo) => lab(alvo, {
  id: 'gravitacao', titulo: 'Gravitação: o inverso do quadrado', altura: 300,
  descricao: 'F = G·M·m/d². Dobrar a distância divide a força por 4; triplicar, por 9.',
  alternativo: 'Gráfico da força gravitacional em função da distância',
  controles: [{ id: 'd', rotulo: 'Distância (× raio da Terra)', min: 1, max: 10, passo: 0.5, valor: 2, casas: 1 }],
  leituras: [{ id: 'f', rotulo: 'Força (em relação à superfície)' }, { id: 'g', rotulo: 'g local aproximado' }],
  calcular: ({ d }) => ({ f: `${formatar(100 / (d * d), 1)}%`, g: `${formatar(9.8 / (d * d), 2)} m/s²` }),
  desenhar(ctx, { d }, dims) {
    const g = eixos(ctx, dims, { xMin: 0, xMax: 10, yMin: 0, yMax: 1.1, passoX: 1, passoY: 0.25, rotuloX: 'd', rotuloY: 'F' });
    curva(ctx, (x) => 1 / (x * x), g, 1, 10);
    ponto(ctx, g.X(d), g.Y(1 / (d * d)), 5, PALETA.laranja, `${formatar(100 / (d * d), 1)}%`);
  }
});

export const refracao = (alvo) => lab(alvo, {
  id: 'refracao', titulo: 'Refração: lei de Snell', altura: 320,
  descricao: 'n₁·sen θ₁ = n₂·sen θ₂. Indo para um meio mais refringente, a luz se aproxima da normal. Acima do ângulo limite, há reflexão total.',
  alternativo: 'Raio de luz passando de um meio para outro com mudança de direção',
  controles: [{ id: 'a', rotulo: 'Ângulo de incidência', min: 0, max: 89, passo: 1, valor: 40, unidade: '°', casas: 0 }, { id: 'n1', rotulo: 'Meio 1', tipo: 'selecao', valor: '1', opcoes: [['1', 'Ar (1,00)'], ['1.33', 'Água (1,33)'], ['1.5', 'Vidro (1,50)']] }, { id: 'n2', rotulo: 'Meio 2', tipo: 'selecao', valor: '1.33', opcoes: [['1', 'Ar (1,00)'], ['1.33', 'Água (1,33)'], ['1.5', 'Vidro (1,50)'], ['2.42', 'Diamante (2,42)']] }],
  leituras: [{ id: 'r', rotulo: 'Ângulo de refração' }, { id: 'lim', rotulo: 'Ângulo limite' }],
  calcular: ({ a, n1, n2 }) => { const s = (Number(n1) * Math.sin(rad(a))) / Number(n2); return { r: s > 1 ? 'reflexão total' : `${formatar((Math.asin(s) * 180) / Math.PI, 1)}°`, lim: Number(n1) > Number(n2) ? `${formatar((Math.asin(Number(n2) / Number(n1)) * 180) / Math.PI, 1)}°` : 'não há' }; },
  desenhar(ctx, { a, n1, n2 }, { w, h }) {
    const cx = w / 2, cy = h / 2, L = Math.min(w, h) / 2 - 10;
    ctx.fillStyle = 'rgba(47,211,193,.08)'; ctx.fillRect(0, cy, w, h - cy);
    ctx.strokeStyle = PALETA.eixo; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(cx, 10); ctx.lineTo(cx, h - 10); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = PALETA.texto2; ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();
    ctx.strokeStyle = PALETA.laranja; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(cx - L * Math.sin(rad(a)), cy - L * Math.cos(rad(a))); ctx.lineTo(cx, cy); ctx.stroke();
    const s = (Number(n1) * Math.sin(rad(a))) / Number(n2);
    ctx.strokeStyle = PALETA.ciano; ctx.beginPath(); ctx.moveTo(cx, cy);
    if (s <= 1) { const b = Math.asin(s); ctx.lineTo(cx + L * Math.sin(b), cy + L * Math.cos(b)); } else ctx.lineTo(cx + L * Math.sin(rad(a)), cy - L * Math.cos(rad(a)));
    ctx.stroke(); ctx.lineWidth = 1;
    txt(ctx, `n₁ = ${n1}`, 12, 20, PALETA.texto2); txt(ctx, `n₂ = ${n2}`, 12, h - 12, PALETA.texto2);
  }
});

export const alavanca = (alvo) => lab(alvo, {
  id: 'alavanca', titulo: 'Alavanca e momento de força', altura: 260,
  descricao: 'Equilíbrio: F₁·d₁ = F₂·d₂. Um braço maior permite equilibrar uma carga pesada com menos força.',
  alternativo: 'Gangorra com duas cargas a distâncias diferentes do apoio',
  controles: [{ id: 'p1', rotulo: 'Peso à esquerda (N)', min: 100, max: 1000, passo: 50, valor: 600, casas: 0 }, { id: 'd1', rotulo: 'Distância esquerda (m)', min: 0.5, max: 3, passo: 0.25, valor: 1, casas: 2 }, { id: 'd2', rotulo: 'Distância direita (m)', min: 0.5, max: 3, passo: 0.25, valor: 3, casas: 2 }],
  leituras: [{ id: 'f', rotulo: 'Força para equilibrar' }, { id: 'm', rotulo: 'Momento' }],
  calcular: ({ p1, d1, d2 }) => ({ f: `${formatar((p1 * d1) / d2, 1)} N`, m: `${formatar(p1 * d1, 1)} N·m` }),
  desenhar(ctx, { p1, d1, d2 }, { w, h }) {
    const cx = w / 2, y = h * 0.55, e = (w / 2 - 30) / 3;
    ctx.fillStyle = PALETA.texto2; ctx.beginPath(); ctx.moveTo(cx, y); ctx.lineTo(cx - 16, y + 30); ctx.lineTo(cx + 16, y + 30); ctx.fill();
    ctx.strokeStyle = PALETA.texto; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx - 3 * e, y); ctx.lineTo(cx + 3 * e, y); ctx.stroke(); ctx.lineWidth = 1;
    const ta = (n) => 14 + Math.sqrt(n) * 1.2;
    ctx.fillStyle = PALETA.laranja; ctx.fillRect(cx - d1 * e - ta(p1) / 2, y - ta(p1) - 3, ta(p1), ta(p1));
    const f = (p1 * d1) / d2; ctx.fillStyle = PALETA.ciano; ctx.fillRect(cx + d2 * e - ta(f) / 2, y - ta(f) - 3, ta(f), ta(f));
    txt(ctx, `${p1} N`, cx - d1 * e, y + 22, PALETA.laranja, 11, 'center'); txt(ctx, `${formatar(f, 0)} N`, cx + d2 * e, y + 22, PALETA.ciano, 11, 'center');
  }
});

export const mcu = (alvo) => lab(alvo, {
  id: 'mcu', titulo: 'Movimento circular uniforme', altura: 300, animado: true,
  descricao: 'v = 2πR/T e a aceleração centrípeta a = v²/R aponta sempre para o centro.',
  alternativo: 'Ponto girando numa circunferência com vetores velocidade e aceleração',
  controles: [{ id: 'r', rotulo: 'Raio (m)', min: 1, max: 10, passo: 0.5, valor: 4, casas: 1 }, { id: 't', rotulo: 'Período (s)', min: 1, max: 10, passo: 0.5, valor: 4, casas: 1 }],
  estadoInicial: { ang: 0 },
  leituras: [{ id: 'v', rotulo: 'Velocidade linear' }, { id: 'f', rotulo: 'Frequência' }, { id: 'ac', rotulo: 'Aceleração centrípeta' }],
  calcular: ({ r, t }) => { const v = (2 * Math.PI * r) / t; return { v: `${formatar(v, 2)} m/s`, f: `${formatar(1 / t, 3)} Hz`, ac: `${formatar((v * v) / r, 2)} m/s²` }; },
  passo(e, dt) { e.ang = (e.ang + (2 * Math.PI * dt) / e.t) % (2 * Math.PI); },
  desenhar(ctx, { r, ang }, { w, h }) {
    const R = ((Math.min(w, h) / 2 - 24) * r) / 10, cx = w / 2, cy = h / 2, x = cx + R * Math.cos(ang), y = cy - R * Math.sin(ang);
    ctx.strokeStyle = PALETA.grade; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = PALETA.verde; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 30 * Math.sin(ang), y - 30 * Math.cos(ang)); ctx.stroke();
    ctx.strokeStyle = PALETA.laranja; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (cx - x) * 0.35, y + (cy - y) * 0.35); ctx.stroke(); ctx.lineWidth = 1;
    ponto(ctx, x, y, 7, PALETA.ciano); txt(ctx, 'v', 12, 18, PALETA.verde); txt(ctx, 'a_c', 30, 18, PALETA.laranja);
  }
});

export const rendimento = (alvo) => lab(alvo, {
  id: 'rendimento', titulo: 'Rendimento de máquinas', altura: 240,
  descricao: 'Nenhuma máquina real aproveita 100% da energia: parte sempre se dissipa, principalmente como calor.',
  alternativo: 'Barras com energia recebida, útil e dissipada',
  controles: [{ id: 'm', rotulo: 'Máquina', tipo: 'selecao', valor: '0.3', opcoes: [['0.3', 'Motor a combustão (~30%)'], ['0.9', 'Motor elétrico (~90%)'], ['0.05', 'Lâmpada incandescente (~5%)'], ['0.4', 'Lâmpada LED (~40%)'], ['0.2', 'Painel solar (~20%)']] }, { id: 'e', rotulo: 'Energia recebida (J)', min: 100, max: 2000, passo: 100, valor: 1000, casas: 0 }],
  leituras: [{ id: 'u', rotulo: 'Energia útil' }, { id: 'd', rotulo: 'Dissipada' }],
  calcular: ({ m, e }) => ({ u: `${formatar(e * Number(m), 0)} J`, d: `${formatar(e * (1 - Number(m)), 0)} J` }),
  desenhar(ctx, { m, e }, dims) { barras(ctx, [{ rotulo: 'recebida', valor: e, cor: PALETA.texto2 }, { rotulo: 'útil', valor: e * Number(m), cor: PALETA.verde }, { rotulo: 'dissipada', valor: e * (1 - Number(m)), cor: PALETA.laranja }], dims, e); }
});

export const resistividade = (alvo) => lab(alvo, {
  id: 'resistividade', titulo: 'Resistência de um fio (2ª lei de Ohm)', altura: 220,
  descricao: 'R = ρ·L/A: fios mais longos resistem mais; fios mais grossos, menos. Por isso o chuveiro usa fios grossos.',
  alternativo: 'Fio com comprimento e espessura variáveis',
  controles: [{ id: 'mat', rotulo: 'Material', tipo: 'selecao', valor: '1.7e-8', opcoes: [['1.7e-8', 'Cobre'], ['2.8e-8', 'Alumínio'], ['1.1e-6', 'Níquel-cromo']] }, { id: 'l', rotulo: 'Comprimento (m)', min: 1, max: 100, passo: 1, valor: 20, casas: 0 }, { id: 'a', rotulo: 'Seção (mm²)', min: 0.5, max: 10, passo: 0.5, valor: 2.5, casas: 1 }],
  leituras: [{ id: 'r', rotulo: 'Resistência' }],
  calcular: ({ mat, l, a }) => ({ r: `${formatar((Number(mat) * l) / (a * 1e-6), 4)} Ω` }),
  desenhar(ctx, { l, a }, { w, h }) { const larg = 30 + ((w - 60) * l) / 100, esp = 2 + a * 3; ctx.fillStyle = PALETA.laranja; ctx.fillRect(30, h / 2 - esp / 2, larg, esp); txt(ctx, `${l} m · ${formatar(a, 1)} mm²`, 30, h / 2 - esp / 2 - 10, PALETA.texto2); }
});
