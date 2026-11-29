// Laboratórios extras de Química, Biologia e Geografia.
import { criarLab, eixos, curva, ponto, PALETA, formatar } from './base.js';
import { txt, barras } from './extras-exatas.js';
import { distribuicaoPauling, ELEMENTOS } from '../conteudo/elementos.js';

const lab = (alvo, cfg) => criarLab(alvo, cfg).limpar;

export const diluicao = (alvo) => lab(alvo, {
  id: 'diluicao', titulo: 'Diluição de soluções', altura: 260,
  descricao: 'Ao acrescentar água, a quantidade de soluto não muda: C₁·V₁ = C₂·V₂. A cor fica mais clara porque a concentração cai.',
  alternativo: 'Dois béqueres com intensidades de cor proporcionais às concentrações',
  controles: [{ id: 'c1', rotulo: 'Concentração inicial (g/L)', min: 10, max: 200, passo: 10, valor: 100, casas: 0 }, { id: 'v1', rotulo: 'Volume inicial (mL)', min: 50, max: 500, passo: 50, valor: 100, casas: 0 }, { id: 'v2', rotulo: 'Volume final (mL)', min: 50, max: 2000, passo: 50, valor: 400, casas: 0 }],
  leituras: [{ id: 'c2', rotulo: 'Concentração final' }, { id: 'm', rotulo: 'Massa de soluto' }, { id: 'agua', rotulo: 'Água adicionada' }],
  calcular: ({ c1, v1, v2 }) => { const vf = Math.max(v1, v2); return { c2: `${formatar((c1 * v1) / vf, 2)} g/L`, m: `${formatar((c1 * v1) / 1000, 2)} g`, agua: `${formatar(vf - v1, 0)} mL` }; },
  desenhar(ctx, { c1, v1, v2 }, { w, h }) {
    const vf = Math.max(v1, v2);
    [[w * 0.3, v1, c1, 'antes'], [w * 0.7, vf, (c1 * v1) / vf, 'depois']].forEach(([cx, v, c, rot]) => {
      const alt = (h - 60) * (v / 2000), larg = 90, base = h - 28;
      ctx.strokeStyle = PALETA.texto2; ctx.lineWidth = 2; ctx.strokeRect(cx - larg / 2, 20, larg, base - 20);
      ctx.fillStyle = `rgba(245,154,54,${0.08 + (0.85 * c) / 200})`; ctx.fillRect(cx - larg / 2 + 2, base - alt, larg - 4, alt);
      txt(ctx, `${rot}: ${formatar(c, 1)} g/L`, cx, h - 8, PALETA.texto, 11, 'center');
    });
  }
});

export const meiaVida = (alvo) => lab(alvo, {
  id: 'meia-vida', titulo: 'Decaimento radioativo e meia-vida', altura: 320,
  descricao: 'A cada meia-vida, resta metade dos núcleos. Depois de n meias-vidas, sobra (1/2)ⁿ da amostra.',
  alternativo: 'Curva exponencial decrescente da massa restante ao longo do tempo',
  controles: [{ id: 'mv', rotulo: 'Meia-vida (anos)', min: 1, max: 30, passo: 1, valor: 8, casas: 0 }, { id: 't', rotulo: 'Tempo decorrido (anos)', min: 0, max: 120, passo: 1, valor: 24, casas: 0 }, { id: 'm0', rotulo: 'Massa inicial (g)', min: 10, max: 200, passo: 10, valor: 100, casas: 0 }],
  leituras: [{ id: 'n', rotulo: 'Meias-vidas' }, { id: 'm', rotulo: 'Massa restante' }, { id: 'p', rotulo: 'Fração restante' }],
  calcular: ({ mv, t, m0 }) => ({ n: formatar(t / mv, 2), m: `${formatar(m0 * 0.5 ** (t / mv), 2)} g`, p: `${formatar(100 * 0.5 ** (t / mv), 2)}%` }),
  desenhar(ctx, { mv, t, m0 }, dims) {
    const g = eixos(ctx, dims, { xMin: 0, xMax: 120, yMin: 0, yMax: m0, passoX: 20, passoY: m0 / 4, rotuloX: 't', rotuloY: 'm' });
    curva(ctx, (x) => m0 * 0.5 ** (x / mv), g, 0, 120);
    for (let k = 1; k * mv <= 120 && k <= 6; k++) ponto(ctx, g.X(k * mv), g.Y(m0 / 2 ** k), 3, PALETA.texto2);
    ponto(ctx, g.X(t), g.Y(m0 * 0.5 ** (t / mv)), 5, PALETA.laranja);
  }
});

export const distribuicao = (alvo) => lab(alvo, {
  id: 'distribuicao-eletronica', titulo: 'Distribuição eletrônica (Linus Pauling)', altura: 300,
  descricao: 'Os elétrons ocupam subníveis em ordem crescente de energia (diagonais de Pauling). As camadas K, L, M… aparecem como anéis.',
  alternativo: 'Modelo de camadas com o número de elétrons em cada uma',
  controles: [{ id: 'z', rotulo: 'Número atômico (Z)', min: 1, max: 56, passo: 1, valor: 11, casas: 0 }],
  leituras: [{ id: 'el', rotulo: 'Elemento' }, { id: 'd', rotulo: 'Distribuição' }, { id: 'c', rotulo: 'Por camada' }, { id: 'v', rotulo: 'Camada de valência' }],
  calcular: ({ z }) => { const d = distribuicaoPauling(z), e = ELEMENTOS.find((x) => x.z === z); return { el: `${e?.nome ?? ''} (${e?.simbolo ?? ''})`, d: d.texto, c: d.camadas.map(([k, n]) => `${k}=${n}`).join(' '), v: `${d.camadas.at(-1)[1]} elétron(s)` }; },
  desenhar(ctx, { z }, { w, h }) {
    const d = distribuicaoPauling(z), cx = w / 2, cy = h / 2, passo = Math.min(w, h) / 2 / (d.camadas.length + 1.2);
    ctx.fillStyle = PALETA.laranja; ctx.beginPath(); ctx.arc(cx, cy, passo * 0.55, 0, Math.PI * 2); ctx.fill();
    txt(ctx, `+${z}`, cx, cy + 4, '#1a1a1a', 12, 'center');
    d.camadas.forEach(([letra, n], i) => {
      const r = passo * (i + 1.2); ctx.strokeStyle = PALETA.grade; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      for (let k = 0; k < n; k++) { const a = (2 * Math.PI * k) / n; ponto(ctx, cx + r * Math.cos(a), cy + r * Math.sin(a), 3.2, PALETA.ciano); }
      txt(ctx, letra, cx + r + 4, cy - 4, PALETA.texto2, 10);
    });
  }
});

export const piramideEnergia = (alvo) => lab(alvo, {
  id: 'piramide-energia', titulo: 'Pirâmide de energia', altura: 280,
  descricao: 'Só uma pequena parte da energia passa de um nível trófico para o seguinte (em média, cerca de 10%). O resto é gasto na respiração ou fica nos restos.',
  alternativo: 'Pirâmide com a energia disponível em cada nível trófico',
  controles: [{ id: 'e', rotulo: 'Energia dos produtores (kcal)', min: 1000, max: 100000, passo: 1000, valor: 10000, casas: 0 }, { id: 'ef', rotulo: 'Eficiência de transferência', min: 5, max: 20, passo: 1, valor: 10, unidade: '%', casas: 0 }],
  leituras: [{ id: 'c1', rotulo: 'Consumidor primário' }, { id: 'c3', rotulo: 'Consumidor terciário' }],
  calcular: ({ e, ef }) => ({ c1: `${formatar((e * ef) / 100, 0)} kcal`, c3: `${formatar(e * (ef / 100) ** 3, 1)} kcal` }),
  desenhar(ctx, { e, ef }, { w, h }) {
    const niveis = ['Produtores', 'Cons. primários', 'Cons. secundários', 'Cons. terciários'], alt = (h - 20) / 4;
    niveis.forEach((n, i) => {
      const val = e * (ef / 100) ** i, larg = Math.max(20, (w - 40) * Math.pow(val / e, 0.35));
      const y = h - 10 - (i + 1) * alt;
      ctx.fillStyle = [PALETA.verde, PALETA.ciano, PALETA.laranjaClaro, PALETA.laranja][i]; ctx.fillRect(w / 2 - larg / 2, y + 2, larg, alt - 4);
      const rotulo = `${n}: ${val.toLocaleString('pt-BR', { maximumFractionDigits: val < 10 ? 1 : 0 })} kcal`;
      ctx.font = '11px Sora, sans-serif';
      // rótulo dentro da barra só quando cabe; senão vai para o lado, em vez de ser cortado
      if (ctx.measureText(rotulo).width + 12 < larg) txt(ctx, rotulo, w / 2, y + alt / 2 + 4, '#14211f', 11, 'center');
      else txt(ctx, rotulo, w / 2 + larg / 2 + 8, y + alt / 2 + 4, PALETA.texto, 11);
    });
  }
});

export const populacao = (alvo) => lab(alvo, {
  id: 'crescimento-populacional', titulo: 'Crescimento populacional: exponencial × logístico', altura: 320,
  descricao: 'Sem limites, a população cresce de forma exponencial. Com recursos limitados, ela se estabiliza perto da capacidade de suporte (K).',
  alternativo: 'Curvas de crescimento exponencial e logístico',
  controles: [{ id: 'r', rotulo: 'Taxa de crescimento (r)', min: 0.1, max: 1, passo: 0.05, valor: 0.4, casas: 2 }, { id: 'k', rotulo: 'Capacidade de suporte (K)', min: 200, max: 1000, passo: 50, valor: 600, casas: 0 }],
  leituras: [{ id: 'exp', rotulo: 'Exponencial em t = 10' }, { id: 'log', rotulo: 'Logística em t = 10' }],
  calcular: ({ r, k }) => { const n0 = 10; return { exp: formatar(n0 * Math.exp(r * 10), 0), log: formatar(k / (1 + ((k - n0) / n0) * Math.exp(-r * 10)), 0) }; },
  desenhar(ctx, { r, k }, dims) {
    const n0 = 10, g = eixos(ctx, dims, { xMin: 0, xMax: 20, yMin: 0, yMax: 1100, passoX: 2, passoY: 200, rotuloX: 't', rotuloY: 'N' });
    curva(ctx, (t) => n0 * Math.exp(r * t), g, 0, 20, PALETA.laranja);
    curva(ctx, (t) => k / (1 + ((k - n0) / n0) * Math.exp(-r * t)), g, 0, 20, PALETA.ciano);
    ctx.setLineDash([4, 4]); ctx.strokeStyle = PALETA.texto2; ctx.beginPath(); ctx.moveTo(g.X(0), g.Y(k)); ctx.lineTo(g.X(20), g.Y(k)); ctx.stroke(); ctx.setLineDash([]);
    txt(ctx, 'K', g.X(20) - 12, g.Y(k) - 6, PALETA.texto2); txt(ctx, '— exponencial', g.X(0.5), 18, PALETA.laranja); txt(ctx, '— logística', g.X(6), 18, PALETA.ciano);
  }
});

export const hardyWeinberg = (alvo) => lab(alvo, {
  id: 'hardy-weinberg', titulo: 'Equilíbrio de Hardy-Weinberg', altura: 260,
  descricao: 'Numa população em equilíbrio, as frequências dos genótipos são p², 2pq e q², com p + q = 1.',
  alternativo: 'Barras com as frequências dos genótipos AA, Aa e aa',
  controles: [{ id: 'p', rotulo: 'Frequência do alelo A (p)', min: 0, max: 1, passo: 0.05, valor: 0.7, casas: 2 }],
  leituras: [{ id: 'q', rotulo: 'q (alelo a)' }, { id: 'aa', rotulo: 'Fenótipo recessivo (q²)' }, { id: 'het', rotulo: 'Portadores (2pq)' }],
  calcular: ({ p }) => ({ q: formatar(1 - p, 2), aa: `${formatar((1 - p) ** 2 * 100, 1)}%`, het: `${formatar(2 * p * (1 - p) * 100, 1)}%` }),
  desenhar(ctx, { p }, dims) { const q = 1 - p; barras(ctx, [{ rotulo: 'AA (p²)', valor: p * p, cor: PALETA.ciano }, { rotulo: 'Aa (2pq)', valor: 2 * p * q, cor: PALETA.verde }, { rotulo: 'aa (q²)', valor: q * q, cor: PALETA.laranja }].map((b) => ({ ...b, texto: `${formatar(b.valor * 100, 1)}%` })), dims, 1); }
});

export const fusos = (alvo) => lab(alvo, {
  id: 'fusos-horarios', titulo: 'Fusos horários', altura: 220,
  descricao: 'A Terra gira 15° por hora. A leste de um lugar, o relógio está adiantado; a oeste, atrasado.',
  alternativo: 'Faixa com fusos horários e as horas correspondentes',
  controles: [{ id: 'h', rotulo: 'Hora em Brasília (UTC−3)', min: 0, max: 23, passo: 1, valor: 12, casas: 0 }, { id: 'f', rotulo: 'Fuso de destino (UTC)', min: -10, max: 12, passo: 1, valor: 9, casas: 0 }],
  leituras: [{ id: 'hd', rotulo: 'Hora no destino' }, { id: 'dif', rotulo: 'Diferença' }, { id: 'long', rotulo: 'Meridiano central' }],
  calcular: ({ h, f }) => { const d = f + 3, hd = (((h + d) % 24) + 24) % 24; return { hd: `${String(hd).padStart(2, '0')}h${h + d >= 24 ? ' (dia seguinte)' : h + d < 0 ? ' (dia anterior)' : ''}`, dif: `${d >= 0 ? '+' : ''}${d} h`, long: `${Math.abs(f * 15)}° ${f >= 0 ? 'L' : 'O'}` }; },
  desenhar(ctx, { h, f }, { w, h: alt }) {
    const fusosVis = [-10, -8, -6, -5, -3, 0, 1, 3, 5, 8, 9, 12], larg = (w - 20) / fusosVis.length;
    fusosVis.forEach((z, i) => {
      const x = 10 + i * larg, hora = (((h + z + 3) % 24) + 24) % 24, dia = hora >= 6 && hora < 18;
      ctx.fillStyle = z === f ? PALETA.laranja : z === -3 ? PALETA.ciano : dia ? 'rgba(255,191,95,.2)' : 'rgba(120,220,210,.08)';
      ctx.fillRect(x + 2, 30, larg - 4, alt - 70);
      txt(ctx, `${String(hora).padStart(2, '0')}h`, x + larg / 2, alt / 2, PALETA.texto, 12, 'center');
      txt(ctx, `UTC${z >= 0 ? '+' : ''}${z}`, x + larg / 2, alt - 22, PALETA.texto2, 10, 'center');
    });
  }
});

export const escalaMapa = (alvo) => lab(alvo, {
  id: 'escala-cartografica', titulo: 'Escala cartográfica', altura: 200,
  descricao: 'Escala 1 : N significa que 1 cm no mapa vale N cm no terreno. Quanto maior N, menor a escala e menos detalhe.',
  alternativo: 'Régua do mapa com a distância medida e sua correspondência real',
  controles: [{ id: 'n', rotulo: 'Escala 1 :', min: 10000, max: 5000000, passo: 10000, valor: 500000, casas: 0 }, { id: 'cm', rotulo: 'Medida no mapa (cm)', min: 0.5, max: 15, passo: 0.5, valor: 6, casas: 1 }],
  leituras: [{ id: 'real', rotulo: 'Distância real' }, { id: 'cmkm', rotulo: '1 cm no mapa =' }, { id: 'tipo', rotulo: 'Escala' }],
  calcular: ({ n, cm }) => ({ real: `${formatar((cm * n) / 100000, 2)} km`, cmkm: `${formatar(n / 100000, 2)} km`, tipo: n <= 100000 ? 'grande (mais detalhe)' : n >= 1000000 ? 'pequena (menos detalhe)' : 'média' }),
  desenhar(ctx, { n, cm }, { w, h }) {
    const px = (w - 40) / 15; ctx.strokeStyle = PALETA.texto2;
    for (let i = 0; i <= 15; i++) { ctx.beginPath(); ctx.moveTo(20 + i * px, h / 2); ctx.lineTo(20 + i * px, h / 2 - (i % 5 ? 6 : 12)); ctx.stroke(); }
    ctx.fillStyle = PALETA.laranja; ctx.fillRect(20, h / 2 + 4, cm * px, 8);
    txt(ctx, `${formatar(cm, 1)} cm → ${formatar((cm * n) / 100000, 1)} km`, 20, h / 2 + 34, PALETA.texto);
  }
});

export const balancoEnergetico = (alvo) => lab(alvo, {
  id: 'efeito-estufa', titulo: 'Balanço de energia e efeito estufa', altura: 260,
  descricao: 'Modelo simplificado de uma camada: o albedo reflete parte da luz solar e a atmosfera devolve parte do calor emitido. Sem efeito estufa, a Terra seria muito mais fria.',
  alternativo: 'Barras comparando a temperatura média sem e com efeito estufa',
  controles: [{ id: 'alb', rotulo: 'Albedo (refletividade)', min: 0.1, max: 0.6, passo: 0.01, valor: 0.3, casas: 2 }, { id: 'eps', rotulo: 'Absorção da atmosfera (ε)', min: 0, max: 1, passo: 0.01, valor: 0.78, casas: 2 }],
  leituras: [{ id: 'sem', rotulo: 'Sem efeito estufa' }, { id: 'com', rotulo: 'Com a atmosfera' }],
  calcular: ({ alb, eps }) => { const t0 = ((1361 * (1 - alb)) / (4 * 5.67e-8)) ** 0.25; return { sem: `${formatar(t0 - 273.15, 1)} °C`, com: `${formatar(t0 / (1 - eps / 2) ** 0.25 - 273.15, 1)} °C` }; },
  desenhar(ctx, { alb, eps }, dims) {
    const t0 = ((1361 * (1 - alb)) / (4 * 5.67e-8)) ** 0.25, t1 = t0 / (1 - eps / 2) ** 0.25;
    barras(ctx, [{ rotulo: 'sem estufa', valor: t0 - 173, texto: `${formatar(t0 - 273.15, 1)} °C`, cor: PALETA.azul }, { rotulo: 'com atmosfera', valor: t1 - 173, texto: `${formatar(t1 - 273.15, 1)} °C`, cor: PALETA.laranja }], dims, 200);
  }
});

export const temperaturaReacao = (alvo) => lab(alvo, {
  id: 'cinetica-temperatura', titulo: 'Temperatura e velocidade das reações', altura: 280,
  descricao: 'Regra prática de van ’t Hoff: em muitas reações, cada aumento de 10 °C multiplica a velocidade por cerca de 2 a 3. É uma aproximação, não uma lei exata.',
  alternativo: 'Gráfico da velocidade relativa da reação em função da temperatura',
  controles: [{ id: 't', rotulo: 'Temperatura (°C)', min: 0, max: 80, passo: 1, valor: 25, casas: 0 }, { id: 'f', rotulo: 'Fator a cada 10 °C', min: 2, max: 3, passo: 0.1, valor: 2, casas: 1 }],
  leituras: [{ id: 'v', rotulo: 'Velocidade relativa a 20 °C' }, { id: 'ex', rotulo: 'Exemplo' }],
  calcular: ({ t, f }) => ({ v: `${formatar(f ** ((t - 20) / 10), 2)}×`, ex: t <= 8 ? 'geladeira: alimentos estragam mais devagar' : t >= 60 ? 'cozimento: reações aceleradas' : 'temperatura ambiente' }),
  desenhar(ctx, { t, f }, dims) {
    const g = eixos(ctx, dims, { xMin: 0, xMax: 80, yMin: 0, yMax: 30, passoX: 10, passoY: 5, rotuloX: 'T', rotuloY: 'v' });
    curva(ctx, (x) => f ** ((x - 20) / 10), g, 0, 80);
    ponto(ctx, g.X(t), g.Y(Math.min(30, f ** ((t - 20) / 10))), 5, PALETA.laranja);
  }
});

export const concentracaoComum = (alvo) => lab(alvo, {
  id: 'concentracao', titulo: 'Concentração comum (g/L)', altura: 220,
  descricao: 'C = massa de soluto ÷ volume da solução. Compare com o soro caseiro e o soro fisiológico (9 g/L de NaCl).',
  alternativo: 'Béquer com cor proporcional à concentração',
  controles: [{ id: 'm', rotulo: 'Massa de soluto (g)', min: 1, max: 100, passo: 1, valor: 9, casas: 0 }, { id: 'v', rotulo: 'Volume da solução (mL)', min: 100, max: 2000, passo: 50, valor: 1000, casas: 0 }],
  leituras: [{ id: 'c', rotulo: 'Concentração' }, { id: 'cmp', rotulo: 'Comparação' }],
  calcular: ({ m, v }) => { const c = m / (v / 1000); return { c: `${formatar(c, 2)} g/L`, cmp: Math.abs(c - 9) < 0.5 ? 'igual ao soro fisiológico' : c > 9 ? `${formatar(c / 9, 1)}× o soro fisiológico` : `${formatar(9 / c, 1)}× mais diluída que o soro` }; },
  desenhar(ctx, { m, v }, { w, h }) { const c = m / (v / 1000), alt = (h - 40) * (v / 2000); ctx.strokeStyle = PALETA.texto2; ctx.strokeRect(w / 2 - 50, 16, 100, h - 32); ctx.fillStyle = `rgba(47,211,193,${Math.min(0.9, 0.08 + c / 60)})`; ctx.fillRect(w / 2 - 48, h - 16 - alt, 96, alt); }
});
export const escalaPh = (alvo) => lab(alvo, {
  id: 'escala-ph', titulo: 'Escala de pH', altura: 220,
  descricao: 'pH = −log[H⁺]. Cada unidade a menos significa 10 vezes mais H⁺. A 25 °C, pH + pOH = 14.',
  alternativo: 'Faixa colorida de pH de 0 a 14 com o valor escolhido marcado',
  controles: [{ id: 'ph', rotulo: 'pH', min: 0, max: 14, passo: 0.5, valor: 3, casas: 1 }],
  leituras: [{ id: 'h', rotulo: '[H⁺]' }, { id: 'oh', rotulo: '[OH⁻]' }, { id: 'ex', rotulo: 'Exemplo próximo' }],
  calcular: ({ ph }) => {
    const ex = [[2, 'suco de limão'], [3, 'refrigerante de cola / vinagre'], [5.5, 'chuva ácida (abaixo de ~5,6)'], [7, 'água pura'], [7.4, 'sangue'], [8.5, 'água do mar'], [10, 'leite de magnésia'], [13, 'soda cáustica diluída']];
    const prox = ex.reduce((a, b) => (Math.abs(b[0] - ph) < Math.abs(a[0] - ph) ? b : a));
    return { h: `10^(−${formatar(ph, 1)}) mol/L`, oh: `10^(−${formatar(14 - ph, 1)}) mol/L`, ex: `${prox[1]} (pH ≈ ${formatar(prox[0], 1)})` };
  },
  desenhar(ctx, { ph }, { w, h }) {
    const larg = (w - 40) / 14;
    for (let i = 0; i < 14; i++) { ctx.fillStyle = `hsl(${(i / 13) * 260}, 70%, 55%)`; ctx.fillRect(20 + i * larg, h / 2 - 18, larg, 36); }
    const x = 20 + ph * larg; ctx.fillStyle = PALETA.texto; ctx.beginPath(); ctx.moveTo(x, h / 2 - 24); ctx.lineTo(x - 7, h / 2 - 36); ctx.lineTo(x + 7, h / 2 - 36); ctx.fill();
    txt(ctx, 'ácido', 20, h / 2 + 40, PALETA.texto2); txt(ctx, 'neutro', w / 2, h / 2 + 40, PALETA.texto2, 12, 'center'); txt(ctx, 'básico', w - 20, h / 2 + 40, PALETA.texto2, 12, 'right');
  }
});
// RNCWEB
