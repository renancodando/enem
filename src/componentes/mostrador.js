// Mostrador do herói: tudo vetorial, gerado aqui. Nada de imagem pronta. RNCWEB
const C = 240;

function ponto(raio, graus) {
  const rad = ((graus - 90) * Math.PI) / 180;
  return [C + raio * Math.cos(rad), C + raio * Math.sin(rad)];
}

function arco(raio, de, ate) {
  const [x1, y1] = ponto(raio, de);
  const [x2, y2] = ponto(raio, ate);
  const grande = ate - de > 180 ? 1 : 0;
  return `M${x1.toFixed(2)} ${y1.toFixed(2)}A${raio} ${raio} 0 ${grande} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

function marcas(raioExt, quantidade, longaACada, comprimento, comprimentoLongo, faixas) {
  let d = '';
  for (let i = 0; i < quantidade; i++) {
    const g = (i * 360) / quantidade;
    if (faixas && !faixas.some(([a, b]) => g >= a && g <= b)) continue;
    const longa = i % longaACada === 0;
    const [x1, y1] = ponto(raioExt, g);
    const [x2, y2] = ponto(raioExt - (longa ? comprimentoLongo : comprimento), g);
    d += `M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }
  return d;
}

let cache = '';

export function mostradorSvg() {
  if (cache) return cache;
  cache = `
<svg class="mostrador" viewBox="0 0 480 480" role="img" aria-label="Livro aberto com uma chama no centro de um mostrador circular">
  <defs>
    <radialGradient id="m-halo" cx="50%" cy="50%" r="50%">
      <stop offset=".45" stop-color="#1fb3a3" stop-opacity=".16"/>
      <stop offset="1" stop-color="#1fb3a3" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="m-nucleo" cx="50%" cy="42%" r="62%">
      <stop offset="0" stop-color="#0f4842"/>
      <stop offset=".55" stop-color="#082a27"/>
      <stop offset="1" stop-color="#03110f"/>
    </radialGradient>
    <linearGradient id="m-arco" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#9afcef"/>
      <stop offset="1" stop-color="#1db5a5"/>
    </linearGradient>
    <linearGradient id="m-aro" x1="0" y1="0" x2="0" y2="1">
      <stop offset=".35" stop-color="#ffb347" stop-opacity="0"/>
      <stop offset=".8" stop-color="#ffae45" stop-opacity=".95"/>
      <stop offset="1" stop-color="#ffd27a"/>
    </linearGradient>
    <radialGradient id="m-brilho" cx="50%" cy="100%" r="70%">
      <stop offset="0" stop-color="#ff9f3a" stop-opacity=".32"/>
      <stop offset="1" stop-color="#ff9f3a" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="m-orbita" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ff9a2e" stop-opacity="0"/>
      <stop offset=".22" stop-color="#ff9a2e" stop-opacity=".9"/>
      <stop offset=".55" stop-color="#ffc062"/>
      <stop offset=".85" stop-color="#ffb347" stop-opacity=".75"/>
      <stop offset="1" stop-color="#ffb347" stop-opacity=".15"/>
    </linearGradient>
    <linearGradient id="m-chama" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stop-color="#0f8a7f"/>
      <stop offset=".55" stop-color="#2fd3c1"/>
      <stop offset="1" stop-color="#b4fff4"/>
    </linearGradient>
    <linearGradient id="m-pagina" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6ff3e2"/>
      <stop offset="1" stop-color="#1aa697"/>
    </linearGradient>
  </defs>

  <circle cx="240" cy="240" r="236" fill="url(#m-halo)"/>
  <g class="m-orbita-tras" transform="rotate(-17 240 262)">
    <path d="M 2 262 A 238 70 0 0 1 478 262" stroke="url(#m-orbita)" stroke-width="2" opacity=".55"/>
  </g>
  <g class="m-anel-externo animacao-continua">
    <path d="${marcas(214, 180, 5, 5, 9)}" stroke="#58e6d4" stroke-opacity=".5" stroke-width="1.1"/>
  </g>
  <circle cx="240" cy="240" r="200" stroke="#5ff0de" stroke-opacity=".16" stroke-width="1"/>
  <path class="m-arco m-arco-1" d="${arco(222, 18, 62)}" stroke="url(#m-arco)" stroke-width="11"/>
  <path class="m-arco m-arco-2" d="${arco(222, 66, 74)}" stroke="#2fd3c1" stroke-width="11" stroke-opacity=".55"/>
  <path class="m-arco m-arco-3" d="${arco(222, 236, 252)}" stroke="#2fd3c1" stroke-width="7" stroke-opacity=".7"/>
  <path d="${arco(206, 200, 330)}" stroke="#5ff0de" stroke-opacity=".35" stroke-width="1.4"/>
  <g class="m-anel-interno animacao-continua">
    <path d="${marcas(188, 120, 10, 6, 12, [[200, 250], [290, 340], [20, 60]])}" stroke="#7ff5e6" stroke-opacity=".45" stroke-width="1.3"/>
  </g>
  <circle cx="240" cy="240" r="170" stroke="#5ff0de" stroke-opacity=".1"/>
  <path d="${arco(176, 120, 168)}" stroke="#5ff0de" stroke-opacity=".5" stroke-width="2"/>

  <circle cx="240" cy="240" r="150" stroke="#5ff0de" stroke-opacity=".12"/>
  <circle cx="240" cy="240" r="124" fill="url(#m-nucleo)"/>
  <circle cx="240" cy="240" r="124" fill="url(#m-brilho)"/>
  <circle cx="240" cy="240" r="124" stroke="#5ff0de" stroke-opacity=".22" stroke-width="1.2"/>
  <circle class="m-aro" cx="240" cy="240" r="124" stroke="url(#m-aro)" stroke-width="2.4"/>

  <g class="m-emblema" transform="translate(240 252) scale(.86) translate(-240 -262)">
    <g class="m-chama animacao-continua">
      <path d="M240 292c-24-12-35-34-28-58 3-11 10-19 13-30 9 10 8 22 4 31 9-6 14-17 13-30 15 12 30 33 27 55-2 17-13 28-29 32z" fill="url(#m-chama)" opacity=".92"/>
      <path d="M240 290c-12-7-17-19-13-31 2-6 6-10 8-16 5 6 5 13 3 18 5-4 8-10 8-17 8 7 15 18 13 30-1 9-8 14-19 16z" fill="#c8fff7" opacity=".55"/>
    </g>
    <g stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="M240 304 C212 286 182 282 150 290 L150 300 C182 293 212 297 240 314 C268 297 298 293 330 300 L330 290 C298 282 268 286 240 304Z" fill="#0b3a35" stroke="url(#m-pagina)" stroke-width="2.2"/>
      <path d="M240 302 C214 278 186 268 156 270" stroke="url(#m-pagina)" stroke-width="2.4"/>
      <path d="M240 298 C218 268 194 254 166 250" stroke="url(#m-pagina)" stroke-width="2.2" opacity=".85"/>
      <path d="M240 294 C222 260 204 242 180 232" stroke="url(#m-pagina)" stroke-width="2" opacity=".7"/>
      <path d="M240 302 C266 278 294 268 324 270" stroke="url(#m-pagina)" stroke-width="2.4"/>
      <path d="M240 298 C262 268 286 254 314 250" stroke="url(#m-pagina)" stroke-width="2.2" opacity=".85"/>
      <path d="M240 294 C258 260 276 242 300 232" stroke="url(#m-pagina)" stroke-width="2" opacity=".7"/>
      <path d="M240 314 L240 292" stroke="#9afcef" stroke-width="2"/>
    </g>
  </g>

  <g class="m-orbita-frente" transform="rotate(-17 240 262)">
    <path d="M 478 262 A 238 70 0 0 1 2 262" stroke="url(#m-orbita)" stroke-width="3.4"/>
    <path class="m-orbita-luz animacao-continua" d="M 478 262 A 238 70 0 0 1 2 262" stroke="#ffe0a3" stroke-width="3.4" stroke-dasharray="46 900" pathLength="946"/>
    <circle cx="410" cy="318" r="3.6" fill="#ffd27a"/>
  </g>
</svg>`;
  return cache;
}
