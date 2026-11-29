import '../estilos/paginas.css';
import '../estilos/leitor.css';
import { html, bruto, $, escapar } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { normalizar, debounce, embaralhar } from '../nucleo/util.js';
import { textoPuro } from '../nucleo/marcacao.js';
import { AREAS, DISCIPLINAS, nomeDisciplina, DIFICULDADES } from '../conteudo/catalogo.js';
import { TOPICOS, topicoPorId } from '../conteudo/topicos.js';
import { INDICE } from '../conteudo/indice.gerado.js';
import { carregarQuestoes } from '../conteudo/carregar.js';
import { iniciarCronometro } from '../servicos/cronometro.js';
import { estadoDasQuestoes, statusQuestao } from '../servicos/questoes.js';
import { htmlQuestao, montarQuestao } from '../componentes/questao.js';
import { criarListaVirtual } from '../componentes/lista-virtual.js';

const STATUS = [['', 'Todas'], ['pendente', 'Pendentes'], ['acertada', 'Acertadas'], ['errada', 'Erradas'], ['favorita', 'Favoritas']];
const ORIGENS = [['', 'Todas'], ['escritas', 'Escritas à mão'], ['geradas', 'Geradas por modelo']];
const contar = (mapaA, mapaB, chave, origem) => (origem !== 'geradas' ? mapaA[chave] ?? 0 : 0) + (origem !== 'escritas' ? mapaB[chave] ?? 0 : 0);

export default async function montar(alvo, { params, consulta }) {
  const filtros = {
    area: consulta.get('area') ?? '', disciplina: consulta.get('disciplina') ?? '', topico: consulta.get('topico') ?? '',
    dificuldade: consulta.get('dificuldade') ?? '', habilidade: consulta.get('habilidade') ?? '', status: consulta.get('status') ?? '', origem: consulta.get('origem') ?? '', busca: '', ordem: 'padrao'
  };
  if (filtros.topico && !filtros.disciplina) filtros.disciplina = topicoPorId(filtros.topico)?.disciplina ?? '';
  if (filtros.disciplina && !filtros.area) filtros.area = DISCIPLINAS[filtros.disciplina]?.area ?? '';

  alvo.innerHTML = html`
    <section class="pagina pagina-questoes">
      <header class="cabecalho-pagina">
        <div>
          <p class="sobretitulo">Banco de questões</p>
          <h1>Questões <em>comentadas</em></h1>
          <p>Nenhuma questão deste banco é do Inep. São <strong>${INDICE.totais.questoes} escritas à mão</strong> e <strong>${INDICE.totais.questoesGeradas.toLocaleString('pt-BR')} variações geradas</strong> por ${INDICE.totais.modelosQuestoes} modelos autorais (os números e o contexto mudam; gabarito, resolução e o porquê de cada erro são calculados). Provas oficiais ficam em <a class="link-seta" href="#/provas">Provas Anteriores</a>, direto do acervo do Inep.</p>
        </div>
        <button class="botao botao-primario" type="button" data-bateria>${bruto(icone('play'))}Resolver em sequência</button>
      </header>
      <div class="barra-filtros" role="search">
        <label class="campo campo-busca"><span>Buscar no enunciado</span><input class="entrada" type="search" data-filtro="busca" placeholder="Palavra-chave"></label>
        <label class="campo"><span>Área</span><select class="selecao" data-filtro="area"><option value="">Todas</option>${AREAS.filter((a) => a.questoesProva).map((a) => html`<option value="${a.id}">${a.nome}</option>`)}</select></label>
        <label class="campo"><span>Disciplina</span><select class="selecao" data-filtro="disciplina"></select></label>
        <label class="campo"><span>Assunto</span><select class="selecao" data-filtro="topico"></select></label>
        <label class="campo"><span>Dificuldade</span><select class="selecao" data-filtro="dificuldade"><option value="">Todas</option>${Object.entries(DIFICULDADES).map(([k, v]) => html`<option value="${k}">${v}</option>`)}</select></label>
        <label class="campo"><span>Origem</span><select class="selecao" data-filtro="origem">${ORIGENS.map(([v, r]) => html`<option value="${v}" ${v === filtros.origem ? 'selected' : ''}>${r}</option>`)}</select></label>
        <label class="campo"><span>Situação</span><select class="selecao" data-filtro="status">${STATUS.map(([v, r]) => html`<option value="${v}">${r}</option>`)}</select></label>
        <label class="campo"><span>Ordem</span><select class="selecao" data-filtro="ordem"><option value="padrao">Padrão</option><option value="aleatoria">Aleatória</option></select></label>
      </div>
      <p class="contagem-resultados" aria-live="polite" data-contagem>Carregando questões…</p>
      <div class="banco">
        <div class="banco-lista" data-lista aria-label="Lista de questões"></div>
        <div class="banco-detalhe" data-detalhe>
          <div class="vazio">${bruto(icone('check-quadrado'))}<strong>Escolha uma questão</strong><p>Ou clique em “Resolver em sequência” para ir uma atrás da outra.</p></div>
        </div>
      </div>
    </section>`;

  const estilo = document.createElement('style');
  estilo.textContent = `
    .banco { display: grid; grid-template-columns: minmax(260px, 380px) minmax(0, 1fr); gap: 18px; align-items: start; }
    .banco-lista { height: min(72dvh, 820px); position: sticky; top: calc(var(--altura-topo) + 12px); }
    .linha-questao { height: 100%; display: flex; gap: 12px; align-items: center; padding: 10px 12px; border-radius: 12px; border: 1px solid transparent; cursor: pointer; }
    .linha-questao:hover { background: rgba(47,211,193,.06); }
    .linha-questao[aria-current="true"] { border-color: var(--borda-forte); background: rgba(47,211,193,.09); }
    .linha-questao div { min-width: 0; flex: 1; }
    .linha-questao strong { display: block; font-size: .85rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .linha-questao small { display: block; font-size: .76rem; color: var(--texto-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .linha-questao .trecho { color: var(--texto-2); }
    .banco-navegacao { display: flex; justify-content: space-between; gap: 10px; margin-top: 12px; }
    @container conteudo (max-width: 860px) {
      .banco { grid-template-columns: minmax(0, 1fr); }
      .banco-lista { position: static; height: 46dvh; }
      .banco[data-foco="detalhe"] .banco-lista { display: none; }
    }`;
  alvo.append(estilo);

  const pararCronometro = iniciarCronometro({ tipo: 'questoes', titulo: 'Banco de questões' });
  let todas = [];
  let visiveis = [];
  let estados = new Map();
  let atual = -1;
  let limparQuestao = null;
  const contagem = $('[data-contagem]', alvo);
  const detalhe = $('[data-detalhe]', alvo);
  const banco = $('.banco', alvo);

  const lista = criarListaVirtual($('[data-lista]', alvo), {
    alturaLinha: 74,
    renderizar: (q, i) => {
      const st = estados.get(q.id);
      const s = st?.favorita && filtros.status === 'favorita' ? 'favorita' : statusQuestao(st);
      return `<div class="linha-questao" ${i === atual ? 'aria-current="true"' : ''}>
        <span class="marcador-status" data-s="${s}" title="${s}"></span>
        <div><strong>${escapar(q.id.toUpperCase())} · ${escapar(topicoPorId(q.topico)?.nome ?? nomeDisciplina(q.disciplina))}</strong>
        <small class="trecho">${escapar((q._trecho ??= textoPuro(q.enunciado).slice(0, 90)))}</small>
        <small>${escapar(nomeDisciplina(q.disciplina))} · ${DIFICULDADES[q.dificuldade]}${st?.favorita ? ' · ★' : ''}</small></div></div>`;
    },
    aoClicar: (_, i) => abrir(i)
  });

  function preencherSelecoes() {
    const sd = $('[data-filtro="disciplina"]', alvo);
    const disc = Object.entries(DISCIPLINAS).filter(([id, d]) => (!filtros.area || d.area === filtros.area) && contar(INDICE.questoesPorDisciplina, INDICE.geradasPorDisciplina, id, filtros.origem));
    sd.innerHTML = html`<option value="">Todas</option>${disc.map(([id, d]) => html`<option value="${id}" ${id === filtros.disciplina ? 'selected' : ''}>${d.nome} (${contar(INDICE.questoesPorDisciplina, INDICE.geradasPorDisciplina, id, filtros.origem).toLocaleString('pt-BR')})</option>`)}`;
    const st = $('[data-filtro="topico"]', alvo);
    const fontes = filtros.disciplina ? [filtros.disciplina] : disc.map(([id]) => id);
    const tops = fontes.flatMap((d) => TOPICOS[d] ?? []).filter((t) => contar(INDICE.questoesPorTopico, INDICE.geradasPorTopico, t.id, filtros.origem));
    st.innerHTML = html`<option value="">Todos</option>${tops.map((t) => html`<option value="${t.id}" ${t.id === filtros.topico ? 'selected' : ''}>${t.nome} (${contar(INDICE.questoesPorTopico, INDICE.geradasPorTopico, t.id, filtros.origem).toLocaleString('pt-BR')})</option>`)}`;
    for (const k of ['area', 'dificuldade', 'status', 'ordem']) $(`[data-filtro="${k}"]`, alvo).value = filtros[k];
  }

  function filtrar() {
    const termo = normalizar(filtros.busca);
    visiveis = todas.filter((q) => {
      if (filtros.area && q.area !== filtros.area) return false;
      if (filtros.disciplina && q.disciplina !== filtros.disciplina) return false;
      if (filtros.topico && q.topico !== filtros.topico) return false;
      if (filtros.origem && (filtros.origem === 'geradas') !== !!q.gerada) return false;
      if (filtros.dificuldade && String(q.dificuldade) !== filtros.dificuldade) return false;
      if (filtros.habilidade && q.habilidade !== filtros.habilidade) return false;
      const st = estados.get(q.id);
      if (filtros.status === 'favorita' && !st?.favorita) return false;
      if (filtros.status && filtros.status !== 'favorita' && statusQuestao(st) !== filtros.status) return false;
      // texto de busca só é montado na primeira busca: com 11 mil questões, fazer isso na abertura custava meio segundo
      if (termo && !(q._busca ??= normalizar(`${textoPuro(q.enunciado)} ${q.alternativas.join(' ')} ${q.id}`)).includes(termo)) return false;
      return true;
    });
    if (filtros.ordem === 'aleatoria') visiveis = embaralhar(visiveis);
    atual = -1;
    contagem.textContent = `${visiveis.length} de ${todas.length} questões${filtros.habilidade ? ` · habilidade ${filtros.habilidade}` : ''}.`;
    lista.definir(visiveis);
  }

  function abrir(i) {
    if (i < 0 || i >= visiveis.length) return;
    atual = i;
    lista.atualizar();
    const q = visiveis[i];
    limparQuestao?.();
    detalhe.innerHTML = html`
      <div data-area="${q.area}">
        <button type="button" class="botao botao-pequeno botao-fantasma voltar-lista" hidden>${bruto(icone('seta-esquerda'))}Voltar à lista</button>
        ${htmlQuestao(q, { numero: i + 1 })}
        <div class="banco-navegacao">
          <button type="button" class="botao botao-pequeno" data-nav="-1" ${i === 0 ? 'disabled' : ''}>${bruto(icone('chevron-esquerda'))}Anterior</button>
          <button type="button" class="botao botao-pequeno" data-nav="1" ${i === visiveis.length - 1 ? 'disabled' : ''}>Próxima${bruto(icone('chevron-direita'))}</button>
        </div>
      </div>`;
    limparQuestao = montarQuestao(detalhe, q, {
      origem: 'banco',
      aoResponder: async () => { estados = await estadoDasQuestoes(); lista.atualizar(); }
    });
    banco.dataset.foco = 'detalhe';
    const voltar = $('.voltar-lista', detalhe);
    if (matchMedia('(max-width: 900px)').matches) voltar.hidden = false;
    voltar.onclick = () => { banco.dataset.foco = 'lista'; lista.rolarAte(atual); };
    history.replaceState(null, '', `#/questoes/${q.id}${location.hash.includes('?') ? `?${location.hash.split('?')[1]}` : ''}`);
    if (banco.getBoundingClientRect().top < 0) detalhe.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  detalhe.addEventListener('click', (e) => {
    const nav = e.target.closest('[data-nav]');
    if (nav) abrir(atual + Number(nav.dataset.nav));
  });
  $('[data-bateria]', alvo).onclick = () => {
    const primeiraPendente = visiveis.findIndex((q) => statusQuestao(estados.get(q.id)) === 'pendente');
    abrir(primeiraPendente >= 0 ? primeiraPendente : 0);
  };

  const aoFiltrar = debounce(filtrar, 160);
  const aoMudar = (e) => {
    const c = e.target.closest('[data-filtro]');
    if (!c) return;
    filtros[c.dataset.filtro] = c.value;
    if (c.dataset.filtro === 'area') { filtros.disciplina = ''; filtros.topico = ''; preencherSelecoes(); }
    if (c.dataset.filtro === 'disciplina') { filtros.topico = ''; preencherSelecoes(); }
    if (c.dataset.filtro === 'origem') preencherSelecoes();
    if (c.dataset.filtro === 'busca') aoFiltrar(); else filtrar();
  };
  alvo.addEventListener('input', aoMudar);

  preencherSelecoes();
  [todas, estados] = await Promise.all([carregarQuestoes(undefined, { geradas: true }), estadoDasQuestoes()]);
  filtrar();
  if (params.id) {
    const i = visiveis.findIndex((q) => q.id === params.id);
    if (i >= 0) { abrir(i); lista.rolarAte(i); }
  }

  return () => { pararCronometro(); lista.destruir(); limparQuestao?.(); alvo.removeEventListener('input', aoMudar); };
}
// RNCWEB
