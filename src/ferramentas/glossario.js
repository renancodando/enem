import { html, $ } from '../nucleo/html.js';
import { normalizar } from '../nucleo/util.js';
import { nomeDisciplina } from '../conteudo/catalogo.js';
import GLOSSARIO from '../conteudo/glossario.js';

export default function montar(caixa, { consulta } = {}) {
  const disciplinas = [...new Set(GLOSSARIO.map((g) => g.disciplina))].sort();
  caixa.innerHTML = html`
    <div class="barra-filtros"><label class="campo campo-busca"><span>Buscar termo</span><input class="entrada" type="search" data-busca value="${consulta?.get('termo') ?? ''}" placeholder="Ex.: entalpia, metonímia, anomia"></label>
      <label class="campo"><span>Disciplina</span><select class="selecao" data-disc><option value="">Todas</option>${disciplinas.map((d) => html`<option value="${d}">${nomeDisciplina(d)}</option>`)}</select></label></div>
    <p class="contagem-resultados" data-contagem></p>
    <dl class="glossario" data-lista></dl>`;
  const desenhar = () => {
    const termo = normalizar($('[data-busca]', caixa).value);
    const disc = $('[data-disc]', caixa).value;
    const lista = GLOSSARIO.filter((g) => (!disc || g.disciplina === disc) && (!termo || normalizar(`${g.termo} ${g.definicao}`).includes(termo))).sort((a, b) => a.termo.localeCompare(b.termo, 'pt'));
    $('[data-contagem]', caixa).textContent = `${lista.length} de ${GLOSSARIO.length} termos`;
    $('[data-lista]', caixa).innerHTML = html`${lista.map((g) => html`<div class="termo"><dt>${g.termo} <small>${nomeDisciplina(g.disciplina)}</small></dt><dd>${g.definicao}</dd></div>`)}`;
  };
  caixa.addEventListener('input', desenhar);
  desenhar();
}
// RNCWEB
