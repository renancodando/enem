import { html, $ } from '../nucleo/html.js';
import EVENTOS, { PERIODOS_HISTORIA } from '../conteudo/linha-tempo.js';

const anoTexto = (a) => (a < 0 ? `${-a} a.C.` : String(a));

export default function montar(caixa) {
  caixa.innerHTML = html`
    <div class="barra-filtros">
      <label class="campo"><span>Escopo</span><select class="selecao" data-escopo><option value="">Brasil e mundo</option><option value="brasil">Só Brasil</option><option value="mundo">Só mundo</option></select></label>
      <label class="campo"><span>Período</span><select class="selecao" data-periodo><option value="">Todos</option>${Object.entries(PERIODOS_HISTORIA).map(([k, v]) => html`<option value="${k}">${v}</option>`)}</select></label>
    </div>
    <p class="secao-intro">Brasil à esquerda, mundo à direita: comparar o que acontecia ao mesmo tempo ajuda a entender causas e consequências.</p>
    <ol class="linha-tempo" data-lista></ol>`;
  const desenhar = () => {
    const escopo = $('[data-escopo]', caixa).value;
    const periodo = $('[data-periodo]', caixa).value;
    const lista = EVENTOS.filter((e) => (!escopo || e.escopo === escopo) && (!periodo || e.periodo === periodo));
    $('[data-lista]', caixa).innerHTML = html`${lista.map((e) => html`<li class="evento" data-escopo="${e.escopo}"><time>${anoTexto(e.a)}</time><div><strong>${e.titulo}</strong><p>${e.descricao}</p><small>${e.escopo === 'brasil' ? 'Brasil' : 'Mundo'} · ${PERIODOS_HISTORIA[e.periodo]}</small></div></li>`)}`;
  };
  caixa.addEventListener('input', desenhar);
  desenhar();
}
// RNCWEB
