import '../estilos/paginas.css';
import { html, bruto, $, delegar } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { hoje, somarDias, rotuloDiaRelativo, formatarData } from '../nucleo/util.js';
import { nomeDisciplina } from '../conteudo/catalogo.js';
import { cartoesVencidosTodos, revisoesDeAula, concluirRevisaoAula } from '../servicos/repeticao.js';
import { todos } from '../nucleo/banco.js';
import { montarSessao } from '../componentes/sessao-cartoes.js';

export default async function montar(alvo) {
  const dia = hoje();
  const [cartoes, revisoes, estados] = await Promise.all([cartoesVencidosTodos(), revisoesDeAula(), todos('cartoes')]);
  const pendentes = revisoes.filter((r) => !r.feita && r.data <= dia);
  const proximas = revisoes.filter((r) => !r.feita && r.data > dia && r.data <= somarDias(dia, 14));
  const feitas = revisoes.filter((r) => r.feita).sort((a, b) => b.feitaEm - a.feitaEm).slice(0, 12);
  const agenda = Array.from({ length: 7 }, (_, i) => {
    const d = somarDias(dia, i + 1);
    return { d, aulas: revisoes.filter((r) => !r.feita && r.data === d).length, cartoes: estados.filter((e) => e.proxima === d).length };
  });

  alvo.innerHTML = html`
    <section class="pagina" data-area="linguagens">
      <header class="cabecalho-pagina">
        <div><p class="sobretitulo">Revisão espaçada</p><h1>Revise antes de <em>esquecer</em></h1>
          <p>Cada aula concluída volta para revisão depois de 1, 7 e 30 dias; cada flashcard volta no intervalo calculado pelo seu desempenho. Poucos minutos por dia seguram muito conteúdo.</p></div>
      </header>
      <div class="kpis">
        <div class="kpi" data-tom="laranja"><span>Flashcards vencidos</span><strong>${cartoes.length}</strong></div>
        <div class="kpi" data-tom="laranja"><span>Revisões de aula para hoje</span><strong>${pendentes.length}</strong></div>
        <div class="kpi"><span>Próximos 14 dias</span><strong>${proximas.length}</strong><small>revisões de aula</small></div>
        <div class="kpi" data-tom="ciano"><span>Revisões feitas</span><strong>${revisoes.filter((r) => r.feita).length}</strong></div>
      </div>
      <div class="coluna-lateral">
        <div class="secao">
          <div class="titulo-secao"><h2>Flashcards de hoje</h2><a class="link-seta" href="#/flashcards">Baralhos ${bruto(icone('seta-direita'))}</a></div>
          <div data-sessao>${cartoes.length ? '' : html`<div class="vazio">${bruto(icone('flashcard'))}<strong>Nenhum flashcard vencido.</strong><p>Estude cartões novos nos baralhos ou volte amanhã.</p></div>`}</div>
          <div class="titulo-secao"><h2>Revisões de aula</h2></div>
          ${pendentes.length ? html`<ul class="lista-simples">${pendentes.map((r) => html`
            <li class="linha-item">${bruto(icone('revisao'))}
              <span class="linha-item-texto"><strong>${r.titulo}</strong><small>${r.etapa}ª revisão · ${nomeDisciplina(r.disciplina)} · prevista para ${rotuloDiaRelativo(r.data).toLowerCase()}</small></span>
              <a class="botao botao-pequeno" href="#/aula/${r.aulaId}?secao=resumo">Revisar resumo</a>
              <button class="botao botao-pequeno botao-primario" data-acao="feita" data-id="${r.id}">${bruto(icone('check'))}Feita</button>
            </li>`)}</ul>` : html`<p class="secao-intro">Nenhuma revisão de aula pendente. Conclua aulas para que elas entrem no ciclo de revisão.</p>`}
          ${feitas.length ? html`<details class="cartao"><summary style="cursor:pointer;font-weight:600">Últimas revisões feitas</summary><ul class="lista-simples" style="margin-top:10px">${feitas.map((r) => html`<li style="font-size:.88rem;color:var(--texto-2)">${r.titulo} — ${r.etapa}ª revisão em ${formatarData(r.feitaEm, { curta: true })}${r.noPrazo ? ' · no prazo' : ' · com atraso'}</li>`)}</ul></details>` : ''}
        </div>
        <aside class="cartao secao">
          <p class="rotulo">Próximos 7 dias</p>
          <ul class="lista-simples">${agenda.map((a) => html`<li style="display:flex;justify-content:space-between;gap:10px;font-size:.88rem"><span>${rotuloDiaRelativo(a.d)}</span><span style="color:var(--texto-2)">${a.aulas} aula(s) · ${a.cartoes} cartão(ões)</span></li>`)}</ul>
          <p class="secao-intro">Por que funciona: lembrar com esforço, no momento certo, fortalece a memória mais do que reler várias vezes seguidas.</p>
        </aside>
      </div>
    </section>`;

  const limparSessao = cartoes.length ? montarSessao($('[data-sessao]', alvo), cartoes) : null;
  const soltar = delegar(alvo, 'click', {
    feita: async (_, b) => {
      await concluirRevisaoAula(b.dataset.id);
      const li = b.closest('li');
      li.style.opacity = '.5';
      b.replaceWith(Object.assign(document.createElement('span'), { className: 'etiqueta etiqueta-verde', textContent: 'Feita' }));
    }
  });
  return () => { soltar(); limparSessao?.(); };
}
// RNCWEB
