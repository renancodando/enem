import '../estilos/paginas.css';
import { html, bruto, $, escapar } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { AREAS, nomeDisciplina } from '../conteudo/catalogo.js';
import { carregarMapa } from '../conteudo/carregar.js';
import { iniciarCronometro } from '../servicos/cronometro.js';
import { MAPAS_INDICE } from '../conteudo/indice-mapas.gerado.js';

const LARGURA_NIVEL = 230;
const ALTURA_LINHA = 18;
const MAX_CARACTERES = 26;

function quebrar(texto) {
  const palavras = texto.split(' ');
  const linhas = [''];
  for (const p of palavras) {
    if ((linhas.at(-1) + ' ' + p).trim().length > MAX_CARACTERES && linhas.at(-1)) linhas.push(p);
    else linhas[linhas.length - 1] = (linhas.at(-1) + ' ' + p).trim();
  }
  return linhas;
}

// layout em árvore horizontal: cada folha ocupa uma faixa; o pai fica no meio dos filhos
function posicionar(raiz, recolhidos) {
  const nos = [];
  let cursor = 0;
  const visitar = (no, nivel, caminho) => {
    const linhas = quebrar(no.rotulo);
    const altura = Math.max(34, linhas.length * ALTURA_LINHA + 14);
    const item = { no, nivel, caminho, linhas, altura, filhos: [] };
    nos.push(item);
    const filhos = recolhidos.has(caminho) ? [] : no.filhos ?? [];
    if (!filhos.length) {
      item.y = cursor + altura / 2;
      cursor += altura + 14;
    } else {
      item.filhos = filhos.map((f, i) => visitar(f, nivel + 1, `${caminho}.${i}`));
      item.y = (item.filhos[0].y + item.filhos.at(-1).y) / 2;
    }
    item.x = nivel * LARGURA_NIVEL;
    return item;
  };
  visitar(raiz, 0, '0');
  return { nos, altura: cursor };
}

function svgMapa(mapa, recolhidos) {
  const { nos, altura } = posicionar(mapa.raiz, recolhidos);
  const largura = (Math.max(...nos.map((n) => n.nivel)) + 1) * LARGURA_NIVEL;
  const ligacoes = nos.flatMap((n) => n.filhos.map((f) => {
    const x1 = n.x + 196, x2 = f.x, mx = (x1 + x2) / 2;
    return `<path class="ligacao-mapa" d="M${x1} ${n.y}C${mx} ${n.y} ${mx} ${f.y} ${x2} ${f.y}"/>`;
  })).join('');
  const caixas = nos.map((n) => {
    const temFilhos = (n.no.filhos ?? []).length > 0;
    const recolhido = recolhidos.has(n.caminho);
    return `<g class="no-mapa" data-nivel="${Math.min(n.nivel, 3)}" data-caminho="${n.caminho}" transform="translate(${n.x} ${n.y - n.altura / 2})" ${temFilhos ? `tabindex="0" role="button" aria-expanded="${!recolhido}"` : ''} aria-label="${escapar(n.no.rotulo)}${n.no.nota ? `: ${escapar(n.no.nota)}` : ''}">
      <rect width="196" height="${n.altura}" rx="10"/>
      ${n.linhas.map((l, i) => `<text x="12" y="${20 + i * ALTURA_LINHA}">${escapar(l)}</text>`).join('')}
      ${temFilhos ? `<circle cx="196" cy="${n.altura / 2}" r="9"/><text class="sinal" x="196" y="${n.altura / 2 + 4}" text-anchor="middle">${recolhido ? '+' : '−'}</text>` : ''}
      ${n.no.nota ? `<title>${escapar(n.no.nota)}</title>` : ''}
    </g>`;
  }).join('');
  return { svg: `<g class="mapa-conteudo">${ligacoes}${caixas}</g>`, largura, altura };
}

function listaAcessivel(no) {
  return `<li>${escapar(no.rotulo)}${no.nota ? ` — <span style="color:var(--texto-2)">${escapar(no.nota)}</span>` : ''}${no.filhos?.length ? `<ul>${no.filhos.map(listaAcessivel).join('')}</ul>` : ''}</li>`;
}

async function visualizar(alvo, id) {
  const mapa = await carregarMapa(id);
  if (!mapa) { alvo.innerHTML = '<section class="pagina vazio"><strong>Mapa não encontrado.</strong><a class="botao" href="#/mapas">Ver mapas</a></section>'; return; }
  const pararCronometro = iniciarCronometro({ tipo: 'revisao', disciplina: mapa.disciplina, area: mapa.area, titulo: mapa.titulo });
  const recolhidos = new Set();
  alvo.innerHTML = html`
    <section class="pagina" data-area="${mapa.area}">
      <header class="cabecalho-pagina">
        <div><p class="sobretitulo">Mapa mental · ${nomeDisciplina(mapa.disciplina)}</p><h1>${mapa.titulo}</h1>
          <p>Arraste para mover, use a roda do mouse ou dois dedos para zoom. Clique num nó com “−/+” para recolher ou expandir.</p></div>
        <div class="acoes"><a class="botao" href="#/mapas">${bruto(icone('seta-esquerda'))}Mapas</a>${mapa.aula ? html`<a class="botao botao-primario" href="#/aula/${mapa.aula}">Abrir a aula</a>` : ''}</div>
      </header>
      <div class="palco-mapa" tabindex="0" aria-label="Mapa mental interativo. A versão em lista está logo abaixo.">
        <svg class="svg-mapa"><g data-camera></g></svg>
        <div class="controles-mapa">
          <button class="botao botao-icone botao-pequeno" data-zoom="1.2" aria-label="Aproximar">${bruto(icone('mais'))}</button>
          <button class="botao botao-icone botao-pequeno" data-zoom="0.83" aria-label="Afastar">${bruto(icone('menos'))}</button>
          <button class="botao botao-icone botao-pequeno" data-ajustar aria-label="Ajustar à tela">${bruto(icone('tela'))}</button>
        </div>
      </div>
      <details class="cartao"><summary style="cursor:pointer;font-weight:600">Ver o mapa como lista (acessível)</summary><ul class="lista-aula mapa-lista">${bruto(listaAcessivel(mapa.raiz))}</ul></details>
    </section>`;

  const palco = $('.palco-mapa', alvo);
  const camera = $('[data-camera]', alvo);
  const cam = { x: 20, y: 20, z: 1 };
  let dims = { largura: 0, altura: 0 };
  const aplicar = () => camera.setAttribute('transform', `translate(${cam.x} ${cam.y}) scale(${cam.z})`);
  const pintar = () => {
    const r = svgMapa(mapa, recolhidos);
    camera.innerHTML = r.svg;
    dims = r;
  };
  const ajustar = () => {
    const w = palco.clientWidth, h = palco.clientHeight;
    cam.z = Math.min(1.2, Math.max(.35, Math.min((w - 40) / dims.largura, (h - 40) / dims.altura)));
    cam.x = 20;
    cam.y = Math.max(20, (h - dims.altura * cam.z) / 2);
    aplicar();
  };
  pintar();
  ajustar();

  const ponteiros = new Map();
  let distanciaInicial = 0, zoomInicial = 1, moveu = false;
  palco.addEventListener('pointerdown', (e) => {
    ponteiros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    moveu = false;
    if (ponteiros.size === 2) {
      const [a, b] = [...ponteiros.values()];
      distanciaInicial = Math.hypot(a.x - b.x, a.y - b.y);
      zoomInicial = cam.z;
    }
  });
  palco.addEventListener('pointermove', (e) => {
    const anterior = ponteiros.get(e.pointerId);
    if (!anterior) return;
    if (ponteiros.size === 1) {
      const dx = e.clientX - anterior.x, dy = e.clientY - anterior.y;
      if (Math.abs(dx) + Math.abs(dy) > 3) { moveu = true; palco.setPointerCapture(e.pointerId); }
      cam.x += dx; cam.y += dy;
    }
    ponteiros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ponteiros.size === 2) {
      const [a, b] = [...ponteiros.values()];
      cam.z = Math.min(2.5, Math.max(.25, zoomInicial * (Math.hypot(a.x - b.x, a.y - b.y) / distanciaInicial)));
      moveu = true;
    }
    aplicar();
  });
  const soltarPonteiro = (e) => ponteiros.delete(e.pointerId);
  palco.addEventListener('pointerup', soltarPonteiro);
  palco.addEventListener('pointercancel', soltarPonteiro);
  palco.addEventListener('wheel', (e) => {
    e.preventDefault();
    const r = palco.getBoundingClientRect();
    const fator = e.deltaY < 0 ? 1.1 : .9;
    const novo = Math.min(2.5, Math.max(.25, cam.z * fator));
    const px = e.clientX - r.left, py = e.clientY - r.top;
    cam.x = px - ((px - cam.x) * novo) / cam.z;
    cam.y = py - ((py - cam.y) * novo) / cam.z;
    cam.z = novo;
    aplicar();
  }, { passive: false });
  const alternar = (g) => {
    const c = g.dataset.caminho;
    if (recolhidos.has(c)) recolhidos.delete(c); else recolhidos.add(c);
    pintar();
    alvo.querySelector(`[data-caminho="${c}"]`)?.focus();
  };
  palco.addEventListener('click', (e) => {
    const z = e.target.closest('[data-zoom]');
    if (z) { cam.z = Math.min(2.5, Math.max(.25, cam.z * Number(z.dataset.zoom))); aplicar(); return; }
    if (e.target.closest('[data-ajustar]')) { ajustar(); return; }
    const g = e.target.closest('.no-mapa[role="button"]');
    if (g && !moveu) alternar(g);
  });
  palco.addEventListener('keydown', (e) => {
    const g = e.target.closest('.no-mapa[role="button"]');
    if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); alternar(g); }
    const passo = 40;
    if (e.target === palco) {
      if (e.key === 'ArrowLeft') cam.x += passo; if (e.key === 'ArrowRight') cam.x -= passo;
      if (e.key === 'ArrowUp') cam.y += passo; if (e.key === 'ArrowDown') cam.y -= passo;
      if (e.key === '+') cam.z = Math.min(2.5, cam.z * 1.15); if (e.key === '-') cam.z = Math.max(.25, cam.z / 1.15);
      aplicar();
    }
  });
  return pararCronometro;
}

function lista(alvo) {
  alvo.innerHTML = html`
    <section class="pagina">
      <header class="cabecalho-pagina"><div><p class="sobretitulo">Mapas mentais</p><h1>Veja o assunto <em>inteiro</em> de uma vez</h1>
        <p>Mapas interativos que organizam conceitos em hierarquia. Ótimos para revisar antes da prova e para enxergar conexões entre tópicos.</p></div></header>
      <p class="nota-honesta">${bruto(icone('info'))}<span>${MAPAS_INDICE.filter((m) => !m.derivado).length} mapas foram desenhados à mão; os outros ${MAPAS_INDICE.filter((m) => m.derivado).length} são montados automaticamente a partir das seções, termos-chave, fórmulas e resumos de cada aula (e um mapa-índice por disciplina).</span></p>
      ${MAPAS_INDICE.length ? AREAS.map((a) => {
        const mapas = MAPAS_INDICE.filter((m) => m.area === a.id);
        if (!mapas.length) return '';
        const cartao = (m) => html`<a class="cartao-item" href="#/mapas/${m.id}">${bruto(icone('nos', 'ic-grande'))}<h3>${m.titulo}</h3><p>${nomeDisciplina(m.disciplina)} · ${m.nos} conceitos</p></a>`;
        const manuais = mapas.filter((m) => !m.derivado);
        const derivados = mapas.filter((m) => m.derivado);
        return html`<section class="secao" data-area="${a.id}" style="margin-bottom:22px"><div class="titulo-secao"><h2>${a.nome}</h2></div>
          ${manuais.length ? html`<div class="grade-cartoes">${manuais.map(cartao)}</div>` : ''}
          ${derivados.length ? html`<details class="cadernos" style="margin-top:12px"><summary>${derivados.length} mapas montados a partir das aulas</summary><div class="grade-cartoes" style="margin-top:12px">${derivados.map(cartao)}</div></details>` : ''}</section>`;
      }) : html`<div class="vazio"><strong>Nenhum mapa publicado ainda.</strong></div>`}
    </section>`;
}

export default async function montar(alvo, { params }) {
  if (params.id) return visualizar(alvo, params.id);
  lista(alvo);
}
// RNCWEB
