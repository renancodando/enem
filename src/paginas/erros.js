import '../estilos/paginas.css';
import '../estilos/leitor.css';
import { html, bruto, $, delegar } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { formatarData } from '../nucleo/util.js';
import { nomeDisciplina } from '../conteudo/catalogo.js';
import { topicoPorId } from '../conteudo/topicos.js';
import { carregarQuestoesPorId } from '../conteudo/carregar.js';
import { questoesDoCaderno, metaQuestao } from '../servicos/questoes.js';
import { htmlQuestao, montarQuestao } from '../componentes/questao.js';
import { iniciarCronometro } from '../servicos/cronometro.js';

export default async function montar(alvo, { consulta }) {
  const pararCronometro = iniciarCronometro({ tipo: 'questoes', titulo: 'Caderno de erros' });
  const limpezas = [];
  const desenhar = async () => {
    const itens = await questoesDoCaderno();
    const filtro = consulta.get('mostrar') ?? 'pendentes';
    const visiveis = itens.filter((i) => (filtro === 'todas' ? true : filtro === 'dominadas' ? i.dominada : !i.dominada));
    const questoes = new Map((await carregarQuestoesPorId(visiveis.map((v) => v.questaoId))).map((q) => [q.id, q]));
    const metas = new Map(await Promise.all(visiveis.map(async (v) => [v.questaoId, await metaQuestao(v.questaoId)])));
    const porDisciplina = new Map();
    for (const i of itens.filter((x) => !x.dominada)) porDisciplina.set(i.disciplina, (porDisciplina.get(i.disciplina) ?? 0) + 1);

    alvo.innerHTML = html`
      <section class="pagina" data-area="humanas">
        <header class="cabecalho-pagina">
          <div><p class="sobretitulo">Caderno de erros</p><h1>Cada erro vira <em>aprendizado</em></h1>
            <p>Toda questão que você erra — no banco, nas aulas ou nos simulados — entra aqui automaticamente. Ela só sai da lista de pendentes quando você acerta duas vezes seguidas depois do erro.</p></div>
        </header>
        <div class="kpis">
          <div class="kpi" data-tom="laranja"><span>Pendentes</span><strong>${itens.filter((i) => !i.dominada).length}</strong></div>
          <div class="kpi" data-tom="ciano"><span>Dominadas depois do erro</span><strong>${itens.filter((i) => i.dominada).length}</strong></div>
          <div class="kpi"><span>Disciplina com mais erros</span><strong style="font-size:1.1rem">${porDisciplina.size ? nomeDisciplina([...porDisciplina].sort((a, b) => b[1] - a[1])[0][0]) : '—'}</strong></div>
        </div>
        <nav class="abas">${[['pendentes', 'Pendentes'], ['dominadas', 'Dominadas'], ['todas', 'Todas']].map(([v, r]) => html`<a href="#/erros?mostrar=${v}" aria-current="${v === filtro ? 'page' : 'false'}">${r}</a>`)}</nav>
        ${visiveis.length ? html`<div class="lista-simples">${visiveis.map((i) => {
          const q = questoes.get(i.questaoId);
          if (!q) return '';
          const m = metas.get(i.questaoId);
          return html`
            <details class="cartao" data-area="${q.area}" data-item="${i.questaoId}">
              <summary style="cursor:pointer;display:flex;gap:10px;align-items:center;flex-wrap:wrap">
                <span class="marcador-status" data-s="${i.dominada ? 'acertada' : 'errada'}"></span>
                <strong>${q.id.toUpperCase()}</strong><span style="color:var(--texto-2)">${topicoPorId(q.topico)?.nome ?? nomeDisciplina(q.disciplina)}</span>
                <span class="etiqueta etiqueta-vermelha">${i.erros} ${i.erros === 1 ? 'erro' : 'erros'}</span>
                <small style="color:var(--texto-3)">última tentativa ${formatarData(i.ultimaData, { curta: true })} · origem: ${i.origem.startsWith('simulado') ? 'simulado' : i.origem.startsWith('aula') ? 'aula' : 'banco'}</small>
              </summary>
              ${m?.anotacao ? html`<p class="nota-honesta" style="margin-top:12px">${bruto(icone('nota'))}<span>${m.anotacao}</span></p>` : ''}
              <div style="margin-top:14px" data-refazer></div>
              <div class="acoes" style="margin-top:10px">
                <button class="botao botao-pequeno botao-primario" data-acao="refazer" data-id="${q.id}">${bruto(icone('reiniciar'))}Refazer agora</button>
                <a class="botao botao-pequeno" href="#/questoes?topico=${q.topico}">Mais questões deste assunto</a>
                ${q.aula ? html`<a class="botao botao-pequeno botao-fantasma" href="#/aula/${q.aula}">Rever a aula</a>` : ''}
              </div>
            </details>`;
        })}</div>` : html`<div class="vazio">${bruto(icone('alerta'))}<strong>${filtro === 'pendentes' ? 'Nenhum erro pendente.' : 'Nada por aqui ainda.'}</strong><p>Resolva questões no banco ou faça um simulado; os erros aparecem aqui sozinhos.</p></div>`}
      </section>`;
    return questoes;
  };
  const questoes = await desenhar();
  const soltar = delegar(alvo, 'click', {
    refazer: (_, b) => {
      const q = questoes.get(b.dataset.id);
      const caixa = $(`[data-item="${q.id}"] [data-refazer]`, alvo);
      caixa.innerHTML = htmlQuestao(q, {});
      limpezas.push(montarQuestao(caixa, q, { origem: 'caderno' }));
      b.remove();
    }
  });
  return () => { soltar(); pararCronometro(); limpezas.forEach((f) => f()); };
}
// RNCWEB
