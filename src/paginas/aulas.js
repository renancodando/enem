import '../estilos/paginas.css';
import { html, bruto, $ } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { normalizar } from '../nucleo/util.js';
import { AREAS, DISCIPLINAS, nomeDisciplina, areaPorId } from '../conteudo/catalogo.js';
import { INDICE } from '../conteudo/indice.gerado.js';
import { mapaProgressoAulas } from '../servicos/progresso.js';

function estadoAula(p) {
  if (p?.concluidaEm) return 'concluida';
  if (p?.iniciadaEm) return 'andamento';
  return 'nova';
}

const ROTULOS = { concluida: 'Concluída', andamento: 'Em andamento', nova: 'Não iniciada' };

export default async function montar(alvo, { consulta }) {
  const mapa = await mapaProgressoAulas();
  const filtros = {
    area: consulta.get('area') ?? '',
    disciplina: consulta.get('disciplina') ?? '',
    status: consulta.get('status') ?? '',
    busca: ''
  };
  if (filtros.disciplina && !filtros.area) filtros.area = DISCIPLINAS[filtros.disciplina]?.area ?? '';

  alvo.innerHTML = html`
    <section class="pagina">
      <header class="cabecalho-pagina">
        <div>
          <p class="sobretitulo">Aulas</p>
          <h1>Aulas completas, <em>do zero</em></h1>
          <p>Teoria explicada sem pressa, exemplos resolvidos passo a passo, laboratórios interativos, exercícios guiados, questões comentadas e flashcards — tudo na mesma página.</p>
        </div>
      </header>
      <div class="barra-filtros" role="search">
        <label class="campo campo-busca"><span>Buscar</span><input class="entrada" type="search" data-filtro="busca" placeholder="Ex.: porcentagem, Vargas, ecologia"></label>
        <label class="campo"><span>Área</span><select class="selecao" data-filtro="area"><option value="">Todas</option>${AREAS.map((a) => html`<option value="${a.id}" ${a.id === filtros.area ? 'selected' : ''}>${a.nome}</option>`)}</select></label>
        <label class="campo"><span>Disciplina</span><select class="selecao" data-filtro="disciplina"></select></label>
        <label class="campo"><span>Situação</span><select class="selecao" data-filtro="status">
          <option value="">Todas</option><option value="nova">Não iniciadas</option><option value="andamento">Em andamento</option><option value="concluida">Concluídas</option><option value="favorita">Favoritas</option>
        </select></label>
      </div>
      <p class="contagem-resultados" aria-live="polite" data-contagem></p>
      <div data-lista></div>
    </section>`;

  const selDisc = $('[data-filtro="disciplina"]', alvo);
  $('[data-filtro="status"]', alvo).value = filtros.status;

  const preencherDisciplinas = () => {
    const disponiveis = Object.entries(DISCIPLINAS).filter(([, d]) => !filtros.area || d.area === filtros.area);
    selDisc.innerHTML = html`<option value="">Todas</option>${disponiveis.map(([id, d]) => html`<option value="${id}" ${id === filtros.disciplina ? 'selected' : ''}>${d.nome}</option>`)}`;
  };

  const desenhar = () => {
    const termo = normalizar(filtros.busca);
    const lista = INDICE.aulas.filter((a) => {
      const p = mapa.get(a.id);
      if (filtros.area && a.area !== filtros.area) return false;
      if (filtros.disciplina && a.disciplina !== filtros.disciplina) return false;
      if (filtros.status === 'favorita' ? !p?.favorita : filtros.status && estadoAula(p) !== filtros.status) return false;
      if (termo && !normalizar(`${a.titulo} ${a.resumoCurto} ${nomeDisciplina(a.disciplina)}`).includes(termo)) return false;
      return true;
    });
    $('[data-contagem]', alvo).textContent = `${lista.length} ${lista.length === 1 ? 'aula encontrada' : 'aulas encontradas'} de ${INDICE.aulas.length} publicadas.`;
    if (!lista.length) {
      $('[data-lista]', alvo).innerHTML = html`<div class="vazio">${bruto(icone('busca'))}<strong>Nenhuma aula com esses filtros.</strong><p>Tente outro termo ou limpe os filtros. Os tópicos ainda sem aula aparecem nas Trilhas como “em produção”.</p></div>`;
      return;
    }
    const grupos = new Map();
    for (const a of lista) {
      if (!grupos.has(a.disciplina)) grupos.set(a.disciplina, []);
      grupos.get(a.disciplina).push(a);
    }
    $('[data-lista]', alvo).innerHTML = html`${[...grupos].map(([disc, aulas]) => html`
      <section class="secao" data-area="${DISCIPLINAS[disc]?.area}" style="margin-bottom:26px">
        <div class="titulo-secao"><h2>${nomeDisciplina(disc)} <small style="color:var(--texto-3);font-weight:400;font-size:.8rem">· ${areaPorId(DISCIPLINAS[disc]?.area)?.nome}</small></h2></div>
        <div class="grade-cartoes">
          ${aulas.map((a) => {
            const p = mapa.get(a.id);
            const est = estadoAula(p);
            return html`
              <a class="cartao-item" href="#/aula/${a.id}" data-concluida="${est === 'concluida'}">
                <span class="etiqueta ${est === 'concluida' ? 'etiqueta-verde' : est === 'andamento' ? 'etiqueta-laranja' : 'etiqueta-neutra'}" style="justify-self:start">${ROTULOS[est]}</span>
                <h3>${a.titulo}</h3>
                <p>${a.resumoCurto}</p>
                <div class="cartao-item-rodape">
                  <span>${bruto(icone('relogio'))} ${a.duracaoMin} min</span>
                  <span>${a.nivel}</span>
                  ${a.nQuestoes ? html`<span>${bruto(icone('check-quadrado'))} ${a.nQuestoes}</span>` : ''}
                  ${a.nFlashcards ? html`<span>${bruto(icone('flashcard'))} ${a.nFlashcards}</span>` : ''}
                  ${a.laboratorios.length ? html`<span>${bruto(icone('frasco'))} lab</span>` : ''}
                </div>
              </a>`;
          })}
        </div>
      </section>`)}`;
  };

  preencherDisciplinas();
  desenhar();

  const aoMudar = (e) => {
    const campo = e.target.closest('[data-filtro]');
    if (!campo) return;
    filtros[campo.dataset.filtro] = campo.value;
    if (campo.dataset.filtro === 'area') { filtros.disciplina = ''; preencherDisciplinas(); }
    desenhar();
  };
  alvo.addEventListener('input', aoMudar);
  return () => alvo.removeEventListener('input', aoMudar);
}
// RNCWEB
