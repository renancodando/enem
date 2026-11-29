import { html, bruto, $, $$ } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { normalizar } from '../nucleo/util.js';
import { ELEMENTOS, CATEGORIAS, distribuicaoPauling, EXCECOES } from '../conteudo/elementos.js';

function posicao(e) {
  if (e.categoria === 'lantanideo' && e.z !== 57) return { linha: 9, coluna: e.z - 57 + 3 };
  if (e.categoria === 'actinideo' && e.z !== 89) return { linha: 10, coluna: e.z - 89 + 3 };
  return { linha: e.periodo, coluna: e.grupo };
}

function detalhe(e) {
  const d = distribuicaoPauling(e.z);
  const familia = { 1: 'Família 1 (IA)', 2: 'Família 2 (IIA)', 13: 'Família 13 (IIIA)', 14: 'Família 14 (IVA)', 15: 'Família 15 (VA)', 16: 'Família 16 (VIA)', 17: 'Família 17 (VIIA)', 18: 'Família 18 (VIIIA ou 0)' }[e.grupo];
  const valencia = [1, 2, 13, 14, 15, 16, 17, 18].includes(e.grupo) && !['lantanideo', 'actinideo'].includes(e.categoria) ? (e.grupo <= 2 ? e.grupo : e.grupo === 18 && e.z === 2 ? 2 : e.grupo - 10) : null;
  return html`
    <div class="detalhe-elemento" data-cat="${e.categoria}">
      <div class="elemento-grande"><small>${e.z}</small><strong>${e.simbolo}</strong><span>${e.nome}</span><small>${e.massa}</small></div>
      <dl class="dados-elemento">
        <div><dt>Categoria</dt><dd>${CATEGORIAS[e.categoria]}</dd></div>
        <div><dt>Posição</dt><dd>${e.periodo}º período · ${['lantanideo', 'actinideo'].includes(e.categoria) ? 'bloco f' : familia ?? `grupo ${e.grupo}`}</dd></div>
        <div><dt>Massa atômica</dt><dd>${e.massa} u${e.massa.startsWith('[') ? ' (isótopo mais estável)' : ''}</dd></div>
        <div><dt>Prótons / elétrons (átomo neutro)</dt><dd>${e.z}</dd></div>
        <div><dt>Distribuição (Linus Pauling)</dt><dd>${d.texto}</dd></div>
        <div><dt>Elétrons por camada</dt><dd>${d.camadas.map(([c, n]) => `${c}=${n}`).join(' · ')}</dd></div>
        ${valencia ? html`<div><dt>Elétrons de valência</dt><dd>${valencia}</dd></div>` : ''}
        ${EXCECOES[e.z] ? html`<div><dt>Configuração real (exceção)</dt><dd>${EXCECOES[e.z]} — subnível d semicheio/cheio é mais estável</dd></div>` : ''}
      </dl>
    </div>`;
}

export default function montar(caixa) {
  caixa.innerHTML = html`
    <div class="barra-filtros">
      <label class="campo campo-busca"><span>Buscar elemento</span><input class="entrada" type="search" data-busca placeholder="Nome, símbolo ou número"></label>
      <label class="campo"><span>Destacar categoria</span><select class="selecao" data-categoria><option value="">Todas</option>${Object.entries(CATEGORIAS).map(([k, v]) => html`<option value="${k}">${v}</option>`)}</select></label>
    </div>
    <div class="tabela-periodica-rolagem">
      <div class="tabela-periodica" role="group" aria-label="Tabela periódica">
        ${ELEMENTOS.map((e) => {
          const p = posicao(e);
          return html`<button type="button" class="elemento" data-z="${e.z}" data-cat="${e.categoria}" style="grid-row:${p.linha};grid-column:${p.coluna}" aria-label="${e.nome}, número atômico ${e.z}"><small>${e.z}</small><strong>${e.simbolo}</strong><span>${e.nome}</span></button>`;
        })}
        <span class="rotulo-serie" style="grid-row:9;grid-column:1/3">Lantanídeos</span>
        <span class="rotulo-serie" style="grid-row:10;grid-column:1/3">Actinídeos</span>
      </div>
    </div>
    <div class="legenda">${Object.entries(CATEGORIAS).map(([k, v]) => html`<span><i class="cat" data-cat="${k}"></i>${v}</span>`)}</div>
    <div data-detalhe class="cartao">${detalhe(ELEMENTOS[7])}</div>
    <p class="nota-honesta">${bruto(icone('info'))}<span>Massas atômicas conforme valores padrão da IUPAC, arredondados. Para elementos sem isótopo estável, mostramos entre colchetes o número de massa do isótopo de vida mais longa.</span></p>`;

  const aoClicar = (e) => {
    const b = e.target.closest('.elemento');
    if (!b) return;
    $$('.elemento[aria-pressed="true"]', caixa).forEach((x) => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', 'true');
    $('[data-detalhe]', caixa).innerHTML = detalhe(ELEMENTOS[Number(b.dataset.z) - 1]);
    if (innerWidth < 900) $('[data-detalhe]', caixa).scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  const aoFiltrar = () => {
    const termo = normalizar($('[data-busca]', caixa).value);
    const cat = $('[data-categoria]', caixa).value;
    for (const b of $$('.elemento', caixa)) {
      const e = ELEMENTOS[Number(b.dataset.z) - 1];
      const casa = (!termo || normalizar(`${e.nome} ${e.simbolo}`).includes(termo) || String(e.z) === termo) && (!cat || e.categoria === cat);
      b.dataset.apagado = String(!casa);
    }
  };
  caixa.addEventListener('click', aoClicar);
  caixa.addEventListener('input', aoFiltrar);
}
// RNCWEB
