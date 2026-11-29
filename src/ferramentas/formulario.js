import '../estilos/leitor.css';
import { html, bruto, $ } from '../nucleo/html.js';
import { inline } from '../nucleo/marcacao.js';
import { normalizar } from '../nucleo/util.js';
import { nomeDisciplina } from '../conteudo/catalogo.js';
import FORMULAS from '../conteudo/formulas.js';

export default function montar(caixa) {
  const disciplinas = [...new Set(FORMULAS.map((f) => f.disciplina))];
  caixa.innerHTML = html`
    <div class="barra-filtros"><label class="campo campo-busca"><span>Buscar</span><input class="entrada" type="search" data-busca placeholder="Ex.: Bhaskara, pH, potência"></label>
      <label class="campo"><span>Disciplina</span><select class="selecao" data-disc><option value="">Todas</option>${disciplinas.map((d) => html`<option value="${d}">${nomeDisciplina(d)}</option>`)}</select></label></div>
    <div data-lista></div>`;
  const desenhar = () => {
    const termo = normalizar($('[data-busca]', caixa).value);
    const disc = $('[data-disc]', caixa).value;
    const lista = FORMULAS.filter((f) => (!disc || f.disciplina === disc) && (!termo || normalizar(`${f.nome} ${f.grupo} ${f.explicacao}`).includes(termo)));
    const grupos = new Map();
    for (const f of lista) {
      const k = `${nomeDisciplina(f.disciplina)} · ${f.grupo}`;
      if (!grupos.has(k)) grupos.set(k, []);
      grupos.get(k).push(f);
    }
    $('[data-lista]', caixa).innerHTML = lista.length ? html`${[...grupos].map(([g, fs]) => html`<section class="secao" style="margin-bottom:18px"><div class="titulo-secao"><h2>${g}</h2></div><div class="grade-formulas">${fs.map((f) => html`<div class="cartao-formula"><p class="rotulo">${f.nome}</p><p class="formula">${bruto(inline(f.expressao))}</p><p class="formula-explicacao">${bruto(inline(f.explicacao))}</p></div>`)}</div></section>`)}` : '<div class="vazio"><strong>Nenhuma fórmula encontrada.</strong></div>';
  };
  caixa.addEventListener('input', desenhar);
  desenhar();
}
// RNCWEB
