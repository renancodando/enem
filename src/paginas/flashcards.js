import '../estilos/paginas.css';
import { html, bruto, $, delegar } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { inline } from '../nucleo/marcacao.js';
import { abrirDialogo, avisar, confirmar } from '../nucleo/interface.js';
import { DISCIPLINAS, nomeDisciplina } from '../conteudo/catalogo.js';
import { disciplinasComCartoes, cartoesDaDisciplina, estadosCartoes, resumoBaralho, filaDeEstudo, criarCartaoProprio, excluirCartaoProprio, DIAS_APRENDIDO } from '../servicos/repeticao.js';
import { montarSessao } from '../componentes/sessao-cartoes.js';

async function criarCartao(disciplinaPadrao = '') {
  const { valor, dados } = await abrirDialogo({
    titulo: 'Novo flashcard',
    corpo: `
      <label class="campo"><span>Disciplina</span><select class="selecao" name="disciplina" required>${Object.entries(DISCIPLINAS).map(([id, d]) => `<option value="${id}" ${id === disciplinaPadrao ? 'selected' : ''}>${d.nome}</option>`).join('')}</select></label>
      <label class="campo"><span>Frente (pergunta)</span><textarea class="area-texto" name="frente" rows="3" required maxlength="400"></textarea></label>
      <label class="campo"><span>Verso (resposta)</span><textarea class="area-texto" name="verso" rows="3" required maxlength="600"></textarea></label>
      <p class="rotulo">Dica: uma ideia por cartão. Pergunta curta, resposta curta.</p>`,
    acoes: [{ rotulo: 'Cancelar', valor: 'n', tipo: 'cancelar', classe: 'botao-fantasma' }, { rotulo: 'Criar', valor: 's', classe: 'botao-primario' }]
  });
  if (valor !== 's' || !dados.frente?.trim() || !dados.verso?.trim()) return false;
  await criarCartaoProprio({ frente: dados.frente.trim(), verso: dados.verso.trim(), disciplina: dados.disciplina });
  avisar('Flashcard criado e incluído na revisão espaçada.', { tipo: 'sucesso' });
  return true;
}

async function listaBaralhos(alvo) {
  const [baralhos, estados] = await Promise.all([disciplinasComCartoes(), estadosCartoes()]);
  const resumos = await Promise.all(baralhos.map(async (b) => ({ ...b, ...resumoBaralho(await cartoesDaDisciplina(b.disciplina), estados) })));
  const totais = resumos.reduce((s, r) => ({ total: s.total + r.total, vencidos: s.vencidos + r.vencidos, aprendidos: s.aprendidos + r.aprendidos, novos: s.novos + r.novos }), { total: 0, vencidos: 0, aprendidos: 0, novos: 0 });
  alvo.innerHTML = html`
    <section class="pagina">
      <header class="cabecalho-pagina">
        <div><p class="sobretitulo">Flashcards</p><h1>Memória de longo prazo, <em>sem decoreba</em></h1>
          <p>Repetição espaçada: cada cartão volta no momento em que você está prestes a esquecê-lo. Quanto melhor você lembra, mais longe fica a próxima revisão.</p></div>
        <button class="botao botao-primario" data-acao="criar">${bruto(icone('mais'))}Criar flashcard</button>
      </header>
      <div class="kpis">
        <div class="kpi"><span>Cartões disponíveis</span><strong>${totais.total}</strong></div>
        <div class="kpi" data-tom="laranja"><span>Para revisar hoje</span><strong>${totais.vencidos}</strong></div>
        <div class="kpi"><span>Nunca estudados</span><strong>${totais.novos}</strong></div>
        <div class="kpi" data-tom="ciano"><span>Aprendidos</span><strong>${totais.aprendidos}</strong><small>intervalo ≥ ${DIAS_APRENDIDO} dias</small></div>
      </div>
      <div class="grade-cartoes">
        ${resumos.map((b) => html`
          <a class="cartao-item" href="#/flashcards/${b.disciplina}" data-area="${DISCIPLINAS[b.disciplina]?.area}">
            ${bruto(icone(DISCIPLINAS[b.disciplina]?.icone ?? 'flashcard', 'ic-grande'))}
            <h3>${b.nome}</h3>
            <p>${b.total} cartões · ${b.aprendidos} aprendidos</p>
            <div class="cartao-item-rodape">${b.vencidos ? html`<span class="etiqueta etiqueta-laranja">${b.vencidos} para hoje</span>` : ''}${b.novos ? html`<span class="etiqueta etiqueta-neutra">${b.novos} novos</span>` : ''}</div>
          </a>`)}
      </div>
    </section>`;
  return delegar(alvo, 'click', { criar: async () => { if (await criarCartao()) listaBaralhos(alvo); } });
}

async function baralho(alvo, disciplina) {
  const cartoes = await cartoesDaDisciplina(disciplina);
  const estados = await estadosCartoes();
  const r = resumoBaralho(cartoes, estados);
  const fila = await filaDeEstudo(cartoes);
  alvo.innerHTML = html`
    <section class="pagina" data-area="${DISCIPLINAS[disciplina]?.area}">
      <header class="cabecalho-pagina">
        <div><p class="sobretitulo">Baralho</p><h1>${nomeDisciplina(disciplina)}</h1>
          <p>${r.total} cartões · ${r.vencidos} para revisar · ${r.novos} novos · ${r.aprendidos} aprendidos. Novos por dia: até 20, para não acumular revisões.</p></div>
        <div class="acoes"><a class="botao" href="#/flashcards">${bruto(icone('seta-esquerda'))}Baralhos</a><button class="botao" data-acao="criar">${bruto(icone('mais'))}Novo cartão</button></div>
      </header>
      <div data-sessao>${fila.length ? '' : html`<div class="vazio">${bruto(icone('check'))}<strong>Nada para revisar agora neste baralho.</strong><p>Volte amanhã ou estude outro baralho.</p></div>`}</div>
      <details class="cartao">
        <summary style="cursor:pointer;font-weight:600">Ver todos os cartões (${r.total})</summary>
        <ul class="lista-simples" style="margin-top:12px">${cartoes.map((c) => {
          const e = estados.get(c.id);
          return html`<li class="linha-item"><span class="linha-item-texto"><strong style="white-space:normal">${bruto(inline(c.frente))}</strong><small style="white-space:normal">${bruto(inline(c.verso))}</small><small>${c.origem}${e ? ` · próxima revisão ${e.proxima.split('-').reverse().join('/')}` : ' · novo'}</small></span>${c.proprio ? html`<button class="botao botao-pequeno botao-fantasma botao-icone" data-acao="excluir" data-id="${c.id}" aria-label="Excluir cartão">${bruto(icone('lixeira'))}</button>` : ''}</li>`;
        })}</ul>
      </details>
    </section>`;
  const limparSessao = fila.length ? montarSessao($('[data-sessao]', alvo), fila, { disciplina }) : null;
  const soltar = delegar(alvo, 'click', {
    criar: async () => { if (await criarCartao(disciplina)) { limparSessao?.(); baralho(alvo, disciplina); } },
    excluir: async (_, b) => {
      if (!await confirmar('Excluir este cartão?', 'O histórico de revisão dele também será apagado.', { rotulo: 'Excluir', perigo: true })) return;
      await excluirCartaoProprio(b.dataset.id);
      b.closest('li').remove();
    }
  });
  return () => { soltar(); limparSessao?.(); };
}

export default async function montar(alvo, { params }) {
  return params.baralho ? baralho(alvo, params.baralho) : listaBaralhos(alvo);
}
// RNCWEB
