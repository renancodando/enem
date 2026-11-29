import '../estilos/paginas.css';
import '../estilos/leitor.css';
import '../estilos/simulado.css';
import { html, bruto, $, $$, delegar } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { avisar, confirmar } from '../nucleo/interface.js';
import { formatarRelogio, formatarDuracao, formatarPercentual, formatarData } from '../nucleo/util.js';
import { carregarQuestoesPorId } from '../conteudo/carregar.js';
import { AREAS, nomeDisciplina, DIFICULDADES } from '../conteudo/catalogo.js';
import { topicoPorId } from '../conteudo/topicos.js';
import { INDICE } from '../conteudo/indice.gerado.js';
import { iniciarCronometro } from '../servicos/cronometro.js';
import { obterSimulado, salvarSimulado, finalizarSimulado, listarSimulados, rotuloTipo } from '../servicos/simulados.js';
import { htmlQuestao, htmlResolucao, LETRAS } from '../componentes/questao.js';
import { barrasHorizontais, graficoBarras } from '../componentes/graficos.js';

const nomeArea = (id) => AREAS.find((a) => a.id === id)?.nome ?? id;

async function telaResultado(alvo, sim) {
  const questoes = await carregarQuestoesPorId(sim.questoes);
  const r = sim.resultado;
  const anteriores = (await listarSimulados()).filter((s) => s.status === 'concluido' && s.tipo === sim.tipo && s.id !== sim.id && s.concluidoEm < sim.concluidoEm);
  const ultimo = anteriores.sort((a, b) => b.concluidoEm - a.concluidoEm)[0];
  const delta = ultimo ? r.taxa - ultimo.resultado.taxa : null;

  alvo.innerHTML = html`
    <section class="pagina" data-area="humanas">
      <header class="cabecalho-pagina">
        <div>
          <p class="sobretitulo">Correção · ${rotuloTipo(sim)}</p>
          <h1>${sim.titulo}</h1>
          <p>Concluído em ${formatarData(sim.concluidoEm, { hora: true })}. ${sim.aviso ? `Observação: ${sim.aviso}` : ''}</p>
        </div>
        <div class="acoes"><a class="botao" href="#/simulados">${bruto(icone('seta-esquerda'))}Simulados</a><a class="botao botao-primario" href="#/erros">Caderno de erros</a></div>
      </header>
      <div class="kpis">
        <div class="kpi" data-tom="ciano"><span>Acertos</span><strong>${r.acertos}/${r.total}</strong><small>${formatarPercentual(r.taxa)}</small></div>
        <div class="kpi"><span>Em branco</span><strong>${r.emBranco}</strong></div>
        <div class="kpi"><span>Tempo total</span><strong>${formatarDuracao(sim.tempoGastoMs)}</strong><small>${sim.tempoLimiteMs ? `de ${formatarDuracao(sim.tempoLimiteMs)}` : 'sem limite'}</small></div>
        <div class="kpi" data-tom="laranja"><span>Média por questão</span><strong>${formatarRelogio(r.tempoMedioMs)}</strong><small>referência: ~3 min</small></div>
        ${delta != null ? html`<div class="kpi"><span>Comparado ao anterior</span><strong style="color:${delta >= 0 ? 'var(--verde)' : 'var(--vermelho)'}">${delta >= 0 ? '+' : ''}${Math.round(delta * 100)} p.p.</strong><small>${formatarData(ultimo.concluidoEm, { curta: true })}</small></div>` : ''}
      </div>
      <p class="nota-honesta">${bruto(icone('info'))}<span>Este resultado é contagem de acertos em questões autorais. Não é nota TRI nem estimativa da nota oficial do Enem.</span></p>
      <div class="duas-colunas">
        <section class="cartao secao"><h2 class="rotulo">Por área</h2>${bruto(barrasHorizontais(r.porArea.map((e) => ({ rotulo: nomeArea(e.chave), valor: e.taxa, extra: `${e.acertos}/${e.total}`, laranja: ['humanas', 'matematica'].includes(e.chave) }))))}</section>
        <section class="cartao secao"><h2 class="rotulo">Por disciplina</h2>${bruto(barrasHorizontais(r.porDisciplina.map((e) => ({ rotulo: nomeDisciplina(e.chave), valor: e.taxa, extra: `${e.acertos}/${e.total}` }))))}</section>
      </div>
      <div class="duas-colunas">
        <section class="cartao secao"><h2 class="rotulo">Por dificuldade</h2>${bruto(barrasHorizontais(r.porDificuldade.map((e) => ({ rotulo: DIFICULDADES[e.chave], valor: e.taxa, extra: `${e.acertos}/${e.total}` }))))}</section>
        <section class="cartao secao">
          <h2 class="rotulo">Pontos fracos identificados</h2>
          ${r.pontosFracos.length ? html`<ul class="lista-simples">${r.pontosFracos.map((t) => {
            const aula = INDICE.aulas.find((a) => a.topico === t);
            return html`<li class="linha-item">${bruto(icone('alerta'))}<span class="linha-item-texto"><strong>${topicoPorId(t)?.nome ?? t}</strong><small>menos de 50% de acerto neste simulado</small></span>${aula ? html`<a class="botao botao-pequeno" href="#/aula/${aula.id}">Rever aula</a>` : ''}<a class="botao botao-pequeno botao-fantasma" href="#/questoes?topico=${t}">Treinar</a></li>`;
          })}</ul>` : html`<p class="secao-intro">Nenhum assunto com pelo menos 2 questões e menos de 50% de acerto. Boa!</p>`}
        </section>
      </div>
      <section class="cartao secao">
        <h2 class="rotulo">Tempo gasto em cada questão (min)</h2>
        ${bruto(graficoBarras({ titulo: 'Tempo por questão', dados: questoes.map((q, i) => ({ rotulo: `Questão ${i + 1}`, rotuloCurto: String(i + 1), valor: (sim.tempos[q.id] ?? 0) / 60000, alt: sim.respostas[q.id] !== q.correta })), formatar: (v) => v.toFixed(1).replace('.', ','), rotuloValor: 'Minutos' }))}
        <p class="legenda"><span><i style="background:var(--ciano)"></i>acertou</span><span><i style="background:var(--laranja)"></i>errou ou deixou em branco</span></p>
      </section>
      <section class="secao">
        <div class="titulo-secao"><h2>Revisão questão a questão</h2></div>
        ${questoes.map((q, i) => {
          const resp = sim.respostas[q.id];
          return html`<details class="cartao revisao-questao" data-area="${q.area}">
            <summary><span class="marcador-status" data-s="${resp == null ? '' : resp === q.correta ? 'acertada' : 'errada'}"></span>
              Questão ${i + 1} · ${nomeDisciplina(q.disciplina)} · sua resposta: ${resp == null ? 'em branco' : LETRAS[resp]} · gabarito: ${LETRAS[q.correta]}</summary>
            <div style="margin-top:14px;display:grid;gap:14px">${htmlQuestao(q, { numero: i + 1, modo: 'revisao', selecionada: resp ?? null })}${htmlResolucao(q, resp ?? null)}</div>
          </details>`;
        })}
      </section>
    </section>`;
  $$('.revisao-questao input', alvo).forEach((i) => { i.disabled = true; });
  $$('.revisao-questao .riscar', alvo).forEach((b) => b.remove());
}

export default async function montar(alvo, { params }) {
  let sim = await obterSimulado(params.id);
  if (!sim) {
    alvo.innerHTML = html`<section class="pagina vazio">${bruto(icone('documento'))}<strong>Simulado não encontrado neste aparelho.</strong><a class="botao botao-primario" href="#/simulados">Ver simulados</a></section>`;
    return;
  }
  if (sim.status === 'concluido') return telaResultado(alvo, sim);

  const questoes = await carregarQuestoesPorId(sim.questoes);
  const pararCronometro = iniciarCronometro({ tipo: 'simulado', refId: sim.id, titulo: sim.titulo });
  let indice = Math.min(sim.indiceAtual ?? 0, questoes.length - 1);
  let ultimoTique = performance.now();
  let encerrando = false;

  alvo.innerHTML = html`
    <section class="pagina pagina-simulado">
      <div class="barra-simulado">
        <div class="barra-simulado-titulo"><strong>${sim.titulo}</strong><small data-progresso></small></div>
        <div class="relogio-simulado" data-relogio role="timer" aria-live="off"></div>
        <div class="acoes">
          <button type="button" class="botao botao-pequeno" data-acao="folha" aria-expanded="false">${bruto(icone('tabela'))}<span>Folha de respostas</span></button>
          <button type="button" class="botao botao-pequeno botao-fantasma" data-acao="sair">${bruto(icone('pausa'))}<span>Salvar e sair</span></button>
          <button type="button" class="botao botao-pequeno botao-laranja" data-acao="finalizar">${bruto(icone('check'))}<span>Finalizar</span></button>
        </div>
      </div>
      ${sim.aviso ? html`<p class="nota-honesta">${bruto(icone('info'))}<span>${sim.aviso}</span></p>` : ''}
      <div class="folha-respostas" data-folha hidden></div>
      <div data-questao></div>
      <div class="navegacao-simulado">
        <button type="button" class="botao" data-acao="anterior">${bruto(icone('chevron-esquerda'))}Anterior</button>
        <button type="button" class="botao botao-fantasma" data-acao="marcar" aria-pressed="false">${bruto(icone('bandeira'))}<span>Marcar para revisão</span></button>
        <button type="button" class="botao botao-primario" data-acao="proxima">Próxima${bruto(icone('chevron-direita'))}</button>
      </div>
    </section>`;

  const caixa = $('[data-questao]', alvo);
  const relogio = $('[data-relogio]', alvo);
  const folha = $('[data-folha]', alvo);

  const salvarJa = () => salvarSimulado(sim).catch(console.error);

  function pintarFolha() {
    folha.innerHTML = html`<p class="rotulo">Toque num número para ir até a questão.</p><div class="grade-folha">${questoes.map((q, i) => {
      const r = sim.respostas[q.id];
      return html`<button type="button" data-ir="${i}" data-estado="${r != null ? 'respondida' : 'branco'}" data-marcada="${sim.marcadas.includes(q.id)}" ${i === indice ? 'aria-current="true"' : ''} aria-label="Questão ${i + 1}${r != null ? `, resposta ${LETRAS[r]}` : ', em branco'}${sim.marcadas.includes(q.id) ? ', marcada para revisão' : ''}"><span>${i + 1}</span><small>${r != null ? LETRAS[r] : '–'}</small></button>`;
    })}</div><p class="legenda"><span><i style="background:var(--ciano)"></i>respondida</span><span><i style="background:var(--laranja)"></i>marcada para revisão</span><span><i style="background:rgba(120,220,210,.15)"></i>em branco</span></p>`;
    $('[data-progresso]', alvo).textContent = `${Object.keys(sim.respostas).length} de ${questoes.length} respondidas · questão ${indice + 1}`;
  }

  function mostrar(i) {
    indice = Math.max(0, Math.min(questoes.length - 1, i));
    sim.indiceAtual = indice;
    const q = questoes[indice];
    caixa.innerHTML = html`<div data-area="${q.area}">${htmlQuestao(q, { numero: indice + 1, modo: 'simulado', selecionada: sim.respostas[q.id] ?? null, riscadas: sim.riscadas?.[q.id] ?? [] })}</div>`;
    const marcar = $('[data-acao="marcar"]', alvo);
    marcar.setAttribute('aria-pressed', String(sim.marcadas.includes(q.id)));
    $('[data-acao="anterior"]', alvo).disabled = indice === 0;
    $('[data-acao="proxima"]', alvo).innerHTML = indice === questoes.length - 1 ? `${icone('check')}Revisar e finalizar` : `Próxima${icone('chevron-direita')}`;
    pintarFolha();
    salvarJa();
  }

  function tique() {
    const agora = performance.now();
    if (!document.hidden && !encerrando) {
      const dt = Math.min(agora - ultimoTique, 2000);
      sim.tempoGastoMs += dt;
      const q = questoes[indice];
      sim.tempos[q.id] = (sim.tempos[q.id] ?? 0) + dt;
    }
    ultimoTique = agora;
    if (sim.tempoLimiteMs) {
      const resta = sim.tempoLimiteMs - sim.tempoGastoMs;
      relogio.textContent = formatarRelogio(resta);
      relogio.dataset.alerta = resta < 15 * 60_000 ? 'sim' : 'nao';
      if (resta <= 0 && !encerrando) { avisar('Tempo esgotado! Finalizando o simulado.', { tipo: 'erro' }); finalizar(true); }
    } else relogio.textContent = formatarRelogio(sim.tempoGastoMs);
  }
  const intervalo = setInterval(tique, 1000);
  const autosalvar = setInterval(salvarJa, 10_000);
  const aoOcultar = () => { tique(); if (document.hidden) salvarJa(); ultimoTique = performance.now(); };
  document.addEventListener('visibilitychange', aoOcultar);

  async function finalizar(forcado = false) {
    if (encerrando) return;
    const brancos = questoes.filter((q) => sim.respostas[q.id] == null).length;
    if (!forcado && !await confirmar('Finalizar simulado?', `${brancos ? `Você deixou ${brancos} em branco. ` : ''}${sim.marcadas.length ? `${sim.marcadas.length} marcadas para revisão. ` : ''}Depois de finalizar não dá para mudar as respostas.`, { rotulo: 'Finalizar e corrigir' })) return;
    encerrando = true;
    sim = await finalizarSimulado(sim);
    limpar();
    telaResultado(alvo, sim);
    scrollTo({ top: 0 });
  }

  const aoResponder = (e) => {
    const input = e.target.closest('input[type="radio"]');
    if (!input || encerrando) return;
    sim.respostas[questoes[indice].id] = Number(input.value);
    pintarFolha();
    salvarJa();
  };
  alvo.addEventListener('change', aoResponder);

  const soltar = delegar(alvo, 'click', {
    anterior: () => mostrar(indice - 1),
    proxima: () => (indice === questoes.length - 1 ? finalizar() : mostrar(indice + 1)),
    marcar: (_, b) => {
      const id = questoes[indice].id;
      sim.marcadas = sim.marcadas.includes(id) ? sim.marcadas.filter((m) => m !== id) : [...sim.marcadas, id];
      b.setAttribute('aria-pressed', String(sim.marcadas.includes(id)));
      pintarFolha();
      salvarJa();
    },
    riscar: (e, b) => {
      e.preventDefault();
      const alt = b.closest('.alternativa');
      alt.dataset.riscada = String(alt.dataset.riscada !== 'true');
      const id = questoes[indice].id;
      sim.riscadas ??= {};
      sim.riscadas[id] = $$('.alternativa[data-riscada="true"]', caixa).map((a) => Number(a.dataset.indice));
    },
    folha: (_, b) => { folha.hidden = !folha.hidden; b.setAttribute('aria-expanded', String(!folha.hidden)); },
    sair: async () => { await salvarSimulado(sim); avisar('Simulado salvo. Continue quando quiser.', { tipo: 'sucesso' }); location.hash = '#/simulados'; },
    finalizar: () => finalizar()
  });
  folha.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ir]');
    if (b) { mostrar(Number(b.dataset.ir)); if (innerWidth < 720) folha.hidden = true; }
  });
  const teclas = (e) => {
    if (e.target.closest('input[type="text"], textarea')) return;
    if (e.key === 'ArrowRight') mostrar(indice + 1);
    if (e.key === 'ArrowLeft') mostrar(indice - 1);
    if (/^[a-e]$/i.test(e.key) && !e.ctrlKey && !e.metaKey) {
      const radio = $(`input[value="${'abcde'.indexOf(e.key.toLowerCase())}"]`, caixa);
      if (radio) { radio.checked = true; radio.dispatchEvent(new Event('change', { bubbles: true })); }
    }
  };
  document.addEventListener('keydown', teclas);

  mostrar(indice);
  tique();

  function limpar() {
    clearInterval(intervalo);
    clearInterval(autosalvar);
    document.removeEventListener('visibilitychange', aoOcultar);
    document.removeEventListener('keydown', teclas);
    alvo.removeEventListener('change', aoResponder);
    soltar();
    pararCronometro();
  }
  return () => { if (!encerrando) salvarSimulado(sim); limpar(); };
}
// RNCWEB
