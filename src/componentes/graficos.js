// Gráficos em SVG puro, sempre acompanhados de tabela com os dados (acessível para leitores de tela). RNCWEB
import { escapar } from '../nucleo/html.js';

const tabelaDados = (titulo, cabecalhos, linhas) => `
  <details class="dados-grafico"><summary>Ver dados de “${escapar(titulo)}” em tabela</summary>
    <div class="tabela-rolavel"><table class="tabela"><thead><tr>${cabecalhos.map((c) => `<th>${escapar(c)}</th>`).join('')}</tr></thead>
    <tbody>${linhas.map((l) => `<tr>${l.map((c, i) => `<td class="${i ? 'num' : ''}">${escapar(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  </details>`;

export function graficoBarras({ titulo, dados, formatar = String, altura = 200, cor = 'ciano', maximo, rotuloValor = 'Valor' }) {
  if (!dados.length) return `<p class="secao-intro">Sem dados ainda para “${escapar(titulo)}”.</p>`;
  const largura = 640;
  const margem = { t: 18, d: 8, b: 34, e: 40 };
  const max = maximo ?? Math.max(4, ...dados.map((d) => d.valor));
  const passo = (largura - margem.e - margem.d) / dados.length;
  const larguraBarra = Math.max(4, Math.min(48, passo * .64));
  const Y = (v) => margem.t + (altura - margem.t - margem.b) * (1 - v / max);
  const marcasY = [0, .25, .5, .75, 1].map((f) => max * f);
  const rotulosX = dados.length > 16 ? Math.ceil(dados.length / 12) : 1;
  const svg = `
    <svg class="grafico" viewBox="0 0 ${largura} ${altura}" role="img" aria-label="${escapar(titulo)}">
      ${marcasY.map((v) => `<line class="grade-linha" x1="${margem.e}" x2="${largura - margem.d}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${margem.e - 6}" y="${Y(v) + 4}" text-anchor="end">${escapar(formatar(v))}</text>`).join('')}
      ${dados.map((d, i) => {
        const x = margem.e + passo * i + (passo - larguraBarra) / 2;
        const h = Math.max(0, Y(0) - Y(d.valor));
        return `<g><title>${escapar(d.rotulo)}: ${escapar(formatar(d.valor))}</title>
          <rect class="barra-g ${d.alt || cor === 'laranja' ? 'alt' : ''}" x="${x}" y="${Y(d.valor)}" width="${larguraBarra}" height="${h}" rx="3"/>
          ${i % rotulosX === 0 ? `<text x="${x + larguraBarra / 2}" y="${altura - 14}" text-anchor="middle">${escapar(d.rotuloCurto ?? d.rotulo)}</text>` : ''}</g>`;
      }).join('')}
    </svg>`;
  return svg + tabelaDados(titulo, ['Item', rotuloValor], dados.map((d) => [d.rotulo, formatar(d.valor)]));
}

export function graficoLinhas({ titulo, rotulos, series, formatar = String, altura = 220, maximo, minimo = 0 }) {
  if (!rotulos.length) return `<p class="secao-intro">Sem dados ainda para “${escapar(titulo)}”.</p>`;
  const largura = 640;
  const margem = { t: 16, d: 12, b: 34, e: 44 };
  const todosValores = series.flatMap((s) => s.valores.filter((v) => v != null));
  const max = maximo ?? Math.max(4, ...todosValores);
  const X = (i) => margem.e + (rotulos.length === 1 ? (largura - margem.e - margem.d) / 2 : ((largura - margem.e - margem.d) * i) / (rotulos.length - 1));
  const Y = (v) => margem.t + (altura - margem.t - margem.b) * (1 - (v - minimo) / (max - minimo || 1));
  const marcasY = [0, .25, .5, .75, 1].map((f) => minimo + (max - minimo) * f);
  const pulo = Math.max(1, Math.ceil(rotulos.length / 10));
  const svg = `
    <svg class="grafico" viewBox="0 0 ${largura} ${altura}" role="img" aria-label="${escapar(titulo)}">
      ${marcasY.map((v) => `<line class="grade-linha" x1="${margem.e}" x2="${largura - margem.d}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${margem.e - 6}" y="${Y(v) + 4}" text-anchor="end">${escapar(formatar(v))}</text>`).join('')}
      ${rotulos.map((r, i) => (i % pulo === 0 ? `<text x="${X(i)}" y="${altura - 12}" text-anchor="middle">${escapar(r)}</text>` : '')).join('')}
      ${series.map((s, k) => {
        const pts = s.valores.map((v, i) => (v == null ? null : [X(i), Y(v)])).filter(Boolean);
        return `<polyline class="linha-g ${k ? 'alt' : ''}" points="${pts.map((p) => p.join(',')).join(' ')}"/>${pts.map((p, i) => `<circle class="ponto-g" cx="${p[0]}" cy="${p[1]}" r="3.2"><title>${escapar(s.nome)}: ${escapar(formatar(s.valores.filter((v) => v != null)[i]))}</title></circle>`).join('')}`;
      }).join('')}
    </svg>
    ${series.length > 1 ? `<p class="legenda">${series.map((s, k) => `<span><i style="background:${k ? 'var(--laranja)' : 'var(--ciano)'}"></i>${escapar(s.nome)}</span>`).join('')}</p>` : ''}`;
  return svg + tabelaDados(titulo, ['Período', ...series.map((s) => s.nome)], rotulos.map((r, i) => [r, ...series.map((s) => (s.valores[i] == null ? '—' : formatar(s.valores[i])))]));
}

export function barrasHorizontais(itens, { formatar = (v) => `${Math.round(v * 100)}%`, maximo = 1 } = {}) {
  if (!itens.length) return '<p class="secao-intro">Sem dados ainda.</p>';
  return `<ul class="lista-simples">${itens.map((it) => {
    const p = Math.max(0, Math.min(100, (it.valor / maximo) * 100));
    return `<li style="display:grid;grid-template-columns:minmax(90px,30%) minmax(0,1fr) auto;gap:12px;align-items:center;font-size:.88rem">
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${escapar(it.rotulo)}">${escapar(it.rotulo)}</span>
      <span class="barra" ${it.laranja ? 'data-cor="laranja"' : ''} role="img" aria-label="${escapar(it.rotulo)}: ${escapar(formatar(it.valor))}" style="--p:${p.toFixed(1)}"><i></i></span>
      <strong style="font-variant-numeric:tabular-nums">${escapar(formatar(it.valor))}${it.extra ? ` <small style="color:var(--texto-3);font-weight:400">${escapar(it.extra)}</small>` : ''}</strong></li>`;
  }).join('')}</ul>`;
}
