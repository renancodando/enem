import '../estilos/paginas.css';
import '../estilos/jornada.css';
import { html, bruto, delegar, $ } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { navegar } from '../nucleo/roteador.js';
import { formatarDuracao, formatarData, formatarNumero, formatarPercentual, formatarRelogio, baixarArquivo, nomeMes } from '../nucleo/util.js';
import { INDICE } from '../conteudo/indice.gerado.js';
import { nomeDisciplina } from '../conteudo/catalogo.js';
import { dadosJornada, recomendacoes, PERIODOS, nomeChave, csvTentativas } from '../servicos/jornada.js';
import { xpDoNivel } from '../servicos/registro.js';
import { graficoBarras, graficoLinhas, barrasHorizontais } from '../componentes/graficos.js';
import { LABORATORIOS } from '../laboratorios/registro.js';

const ROTULO_DOMINIO = { dominado: 'Dominado', parcial: 'Parcial', dificuldade: 'Com dificuldade', estudado: 'Aula concluída', 'sem-dados': 'Sem dados' };
const pct = (v) => formatarPercentual(v);

function anelMeta(rotulo, { feito, meta }) {
  const p = meta ? Math.min(100, (feito / meta) * 100) : 0;
  return html`<div class="meta-anel"><div class="anel" style="--p:${p.toFixed(1)}" role="img" aria-label="${rotulo}: ${formatarDuracao(feito)} de ${formatarDuracao(meta)}"><div><strong>${Math.round(p)}%</strong><small>${rotulo}</small></div></div><p>${formatarDuracao(feito, { compacta: true })} de ${formatarDuracao(meta, { compacta: true })}</p></div>`;
}

function tabelaDesempenho(lista, tipo) {
  if (!lista.length) return html`<p class="secao-intro">Sem questões respondidas no período.</p>`;
  return html`<div class="tabela-rolavel"><table class="tabela"><thead><tr><th>${{ area: 'Área', disciplina: 'Disciplina', topico: 'Assunto', habilidade: 'Habilidade', competencia: 'Competência' }[tipo]}</th><th class="num">Questões</th><th class="num">Acertos</th><th class="num">Taxa</th><th class="num">Tempo médio</th></tr></thead>
    <tbody>${[...lista].sort((a, b) => b.total - a.total).map((e) => html`<tr><td>${nomeChave(tipo === 'competencia' ? 'x' : tipo, e.chave)}</td><td class="num">${e.total}</td><td class="num">${e.acertos}</td><td class="num">${pct(e.taxa)}</td><td class="num">${formatarRelogio(e.tempoMedioMs)}</td></tr>`)}</tbody></table></div>`;
}

function relatorioHtml(d) {
  const linhas = (obj) => Object.entries(obj).map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('');
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Relatório de estudos — ENEM União</title>
    <style>body{font-family:system-ui,sans-serif;max-width:860px;margin:32px auto;padding:0 16px;color:#111}h1{margin-bottom:4px}table{border-collapse:collapse;width:100%;margin:12px 0 24px}td,th{border:1px solid #ccc;padding:6px 10px;text-align:left}th{background:#eef}</style></head><body>
    <h1>Relatório de estudos</h1><p>Gerado em ${formatarData(Date.now(), { hora: true })} · ${PERIODOS[d.periodo]} · Meta: Enem ${d.perfil.metaAno}</p>
    <h2>Resumo</h2><table>${linhas({
      'Tempo de estudo ativo no período': formatarDuracao(d.tempoPeriodoMs), 'Tempo total desde o início': formatarDuracao(d.resumo.ativoTotalMs),
      'Sequência atual / maior sequência': `${d.resumo.sequencia} / ${d.resumo.maiorSequencia} dias`, 'XP e nível': `${formatarNumero(d.resumo.xp)} XP · nível ${d.resumo.nivel}`,
      'Questões respondidas no período': `${d.questoes.total} (${d.questoes.acertos} acertos, ${pct(d.questoes.taxa)})`, 'Tempo médio por questão': formatarRelogio(d.questoes.tempoMedioMs),
      'Aulas concluídas': `${d.aulas.concluidas.length} de ${INDICE.totais.aulas}`, 'Simulados concluídos': d.simulados.length, 'Redações finalizadas': d.redacoes.length,
      'Flashcards aprendidos': d.cartoes.aprendidos, 'Revisões feitas': d.revisoes.feitas
    })}</table>
    <h2>Desempenho por disciplina</h2><table><tr><th>Disciplina</th><th>Questões</th><th>Taxa</th></tr>${d.questoes.porDisciplina.map((e) => `<tr><td>${nomeDisciplina(e.chave)}</td><td>${e.total}</td><td>${pct(e.taxa)}</td></tr>`).join('')}</table>
    <h2>Tempo por disciplina</h2><table><tr><th>Disciplina</th><th>Tempo</th></tr>${Object.entries(d.porDisciplinaMs).map(([k, v]) => `<tr><td>${nomeDisciplina(k)}</td><td>${formatarDuracao(v)}</td></tr>`).join('')}</table>
    <h2>Pontos a reforçar</h2><ul>${d.fracos.map((f) => `<li>${nomeChave('topico', f.chave)} — ${pct(f.taxa)} em ${f.total} questões</li>`).join('') || '<li>Sem dados suficientes.</li>'}</ul>
    <p style="color:#555;font-size:13px">Dados derivados exclusivamente das atividades registradas neste aparelho. Nenhum número é estimado ou fictício.</p></body></html>`;
}

export default async function montar(alvo, { consulta }) {
  const periodo = PERIODOS[consulta.get('periodo')] ? consulta.get('periodo') : '30';
  const d = await dadosJornada(periodo);
  const rec = recomendacoes(d);
  const nivelAtualXp = xpDoNivel(d.resumo.nivel), proximoXp = xpDoNivel(d.resumo.nivel + 1);
  const progressoNivel = ((d.resumo.xp - nivelAtualXp) / (proximoXp - nivelAtualXp)) * 100;
  const disciplinasTempo = Object.entries(d.porDisciplinaMs).sort((a, b) => b[1] - a[1]);
  const maxDisc = disciplinasTempo[0]?.[1] ?? 1;
  const dominioContagem = d.dominio.reduce((acc, t) => ({ ...acc, [t.status]: (acc[t.status] ?? 0) + 1 }), {});
  const semanasMapa = [];
  for (let i = 0; i < d.mapaCalor.length; i += 7) semanasMapa.push(d.mapaCalor.slice(i, i + 7));

  alvo.innerHTML = html`
    <section class="pagina pagina-jornada" data-area="linguagens">
      <header class="cabecalho-pagina">
        <div><p class="sobretitulo">Minha Jornada</p><h1>Tudo sobre a sua <em>preparação</em></h1>
          <p>Cada número aqui vem das suas atividades reais neste aparelho. O tempo só conta quando a aba está visível e você está ativo.</p></div>
        <div class="acoes">
          <label class="campo"><span class="visualmente-oculto">Período</span><select class="selecao" data-periodo>${Object.entries(PERIODOS).map(([k, v]) => html`<option value="${k}" ${k === periodo ? 'selected' : ''}>${v}</option>`)}</select></label>
          <button class="botao" data-acao="relatorio">${bruto(icone('imprimir'))}Relatório</button>
          <button class="botao botao-fantasma" data-acao="csv">${bruto(icone('exportar'))}CSV</button>
          <a class="botao botao-fantasma" href="#/configuracoes?secao=dados">${bruto(icone('nuvem'))}Backup</a>
        </div>
      </header>

      <div class="kpis">
        <div class="kpi" data-tom="ciano"><span>Estudo ativo · ${PERIODOS[periodo].toLowerCase()}</span><strong>${formatarDuracao(d.tempoPeriodoMs, { compacta: true })}</strong><small>total geral ${formatarDuracao(d.resumo.ativoTotalMs, { compacta: true })}</small></div>
        <div class="kpi" data-tom="laranja"><span>Sequência</span><strong>${d.resumo.sequencia} ${d.resumo.sequencia === 1 ? 'dia' : 'dias'}</strong><small>recorde ${d.resumo.maiorSequencia} · ${d.resumo.diasEstudados} dias estudados</small></div>
        <div class="kpi"><span>Questões</span><strong>${formatarNumero(d.questoes.total)}</strong><small>${d.questoes.acertos} certas · ${d.questoes.erros} erradas · ${pct(d.questoes.taxa)}</small></div>
        <div class="kpi"><span>Tempo médio por questão</span><strong>${d.questoes.total ? formatarRelogio(d.questoes.tempoMedioMs) : '—'}</strong></div>
        <div class="kpi"><span>Aulas</span><strong>${d.aulas.concluidas.length}/${INDICE.totais.aulas}</strong><small>${d.aulas.iniciadas.length} em andamento</small></div>
        <div class="kpi"><span>Nível ${d.resumo.nivel}</span><strong>${formatarNumero(d.resumo.xp)} XP</strong><small><span class="barra" style="--p:${progressoNivel.toFixed(1)};height:8px;display:block;margin-top:6px"><i></i></span>${formatarNumero(proximoXp - d.resumo.xp)} XP para o nível ${d.resumo.nivel + 1}</small></div>
      </div>

      <section class="cartao secao">
        <div class="titulo-secao"><h2>Recomendações para agora</h2></div>
        <ul class="lista-simples">${rec.map((r) => html`<li><a class="linha-item" href="${r.link}">${bruto(icone(r.icone))}<span class="linha-item-texto"><strong style="white-space:normal;font-weight:500">${r.texto}</strong></span>${bruto(icone('chevron-direita'))}</a></li>`)}</ul>
      </section>

      <div class="duas-colunas">
        <section class="cartao secao"><h2 class="rotulo">Metas de tempo</h2>
          <div class="metas">${anelMeta('hoje', d.metas.dia)}${anelMeta('semana', d.metas.semana)}${anelMeta('mês', d.metas.mes)}</div>
          <button class="botao botao-pequeno botao-fantasma" data-acao="meta" style="justify-self:start">${bruto(icone('alvo'))}Ajustar metas</button>
        </section>
        <section class="cartao secao"><h2 class="rotulo">Planejado × realizado (14 dias, minutos)</h2>
          ${bruto(graficoLinhas({ titulo: 'Planejado e realizado por dia', rotulos: d.plannedVsDone.map((p) => formatarData(p.dia, { curta: true })), series: [{ nome: 'Realizado', valores: d.plannedVsDone.map((p) => p.realizado) }, { nome: 'Planejado', valores: d.plannedVsDone.map((p) => p.planejado) }], formatar: (v) => String(Math.round(v)) }))}
          <p class="secao-intro">${d.estimativa.data ? `No ritmo da sua disponibilidade, as ${d.estimativa.faltamAulas} aulas restantes terminam por volta de ${formatarData(d.estimativa.data)}${d.estimativa.cabeAntesDaProva ? ', antes da prova.' : ' — depois da data da prova.'}` : 'Defina sua disponibilidade no plano para estimar a conclusão.'}</p>
        </section>
      </div>

      <section class="cartao secao">
        <div class="titulo-secao"><h2>Mapa de intensidade (12 meses)</h2><span class="legenda"><span>menos</span>${[0, 1, 2, 3, 4].map((n) => html`<span class="mapa-calor" style="display:inline-grid;grid-template-rows:1fr"><i data-n="${n}"></i></span>`)}<span>mais</span></span></div>
        <div class="mapa-calor" role="img" aria-label="Dias estudados nos últimos 12 meses">
          ${d.mapaCalor.map((c) => html`<i data-n="${c.nivel}" ${c.futuro ? 'data-futuro' : ''} title="${formatarData(c.dia, { curta: true })}: ${formatarDuracao(c.ms)}"></i>`)}
        </div>
        <p class="secao-intro">${semanasMapa.length} semanas · ${d.mapaCalor.filter((c) => c.ms > 0).length} dias com estudo registrado.</p>
      </section>

      <div class="duas-colunas">
        <section class="cartao secao"><h2 class="rotulo">Horas por dia</h2>${bruto(graficoBarras({ titulo: 'Minutos estudados por dia', dados: d.serieDias.map((s) => ({ rotulo: formatarData(s.dia, { curta: true }), rotuloCurto: s.dia.slice(8), valor: s.ms / 60_000 })), formatar: (v) => `${Math.round(v)}`, rotuloValor: 'Minutos' }))}</section>
        <section class="cartao secao"><h2 class="rotulo">Por semana e por mês</h2>
          ${bruto(graficoBarras({ titulo: 'Horas por semana', dados: d.semanas.slice(-12).map(([s, ms]) => ({ rotulo: `Semana de ${formatarData(s, { curta: true })}`, rotuloCurto: formatarData(s, { curta: true }), valor: ms / 3_600_000 })), formatar: (v) => v.toFixed(1).replace('.', ','), rotuloValor: 'Horas', altura: 160 }))}
          ${bruto(graficoBarras({ titulo: 'Horas por mês', dados: d.meses.slice(-12).map(([m, ms]) => ({ rotulo: `${nomeMes(Number(m.slice(5)) - 1)}/${m.slice(0, 4)}`, rotuloCurto: nomeMes(Number(m.slice(5)) - 1).slice(0, 3), valor: ms / 3_600_000, alt: true })), formatar: (v) => v.toFixed(1).replace('.', ','), rotuloValor: 'Horas', altura: 160 }))}
        </section>
      </div>

      <section class="cartao secao"><h2 class="rotulo">Tempo por disciplina</h2>${bruto(barrasHorizontais(disciplinasTempo.map(([k, v]) => ({ rotulo: nomeDisciplina(k), valor: v, laranja: false })), { formatar: (v) => formatarDuracao(v, { compacta: true }), maximo: maxDisc }))}</section>

      <section class="cartao secao">
        <div class="titulo-secao"><h2>Desempenho nas questões</h2></div>
        ${bruto(graficoLinhas({ titulo: 'Taxa de acerto por semana', rotulos: d.questoes.evolucaoSemanal.map((e) => formatarData(e.chave, { curta: true })), series: [{ nome: 'Taxa de acerto', valores: d.questoes.evolucaoSemanal.map((e) => e.taxa * 100) }], formatar: (v) => `${Math.round(v)}%`, maximo: 100 }))}
        <div class="abas" role="tablist" aria-label="Agrupar desempenho por" data-abas-desempenho>${[['area', 'Área'], ['disciplina', 'Disciplina'], ['topico', 'Assunto'], ['habilidade', 'Habilidade'], ['competencia', 'Competência']].map(([k, r], i) => html`<button type="button" role="tab" data-aba="${k}" aria-selected="${i === 0}">${r}</button>`)}</div>
        <div data-tabela-desempenho>${tabelaDesempenho(d.questoes.porArea, 'area')}</div>
      </section>

      <div class="duas-colunas">
        <section class="cartao secao"><h2 class="rotulo">Pontos fortes</h2>${bruto(barrasHorizontais(d.fortes.map((f) => ({ rotulo: nomeChave('topico', f.chave), valor: f.taxa, extra: `${f.acertos}/${f.total}` }))))}</section>
        <section class="cartao secao"><h2 class="rotulo">Pontos a reforçar</h2>${bruto(barrasHorizontais(d.fracos.map((f) => ({ rotulo: nomeChave('topico', f.chave), valor: f.taxa, extra: `${f.acertos}/${f.total}`, laranja: true }))))}</section>
      </div>

      <section class="cartao secao">
        <div class="titulo-secao"><h2>Mapa de domínio da matriz</h2><span class="legenda">${Object.entries(ROTULO_DOMINIO).map(([k, r]) => html`<span><i class="dom-${k}"></i>${r} (${dominioContagem[k] ?? 0})</span>`)}</span></div>
        <div class="mapa-dominio">${d.dominio.map((t) => html`<a href="#/questoes?topico=${t.id}" class="celula-dominio dom-${t.status}" title="${t.nome} — ${ROTULO_DOMINIO[t.status]}${t.est ? ` (${t.est.acertos}/${t.est.total})` : ''}"><span class="visualmente-oculto">${t.nome}: ${ROTULO_DOMINIO[t.status]}</span></a>`)}</div>
        <p class="secao-intro">Cada quadrado é um objeto de conhecimento (${d.dominio.length} no total). Domínio exige pelo menos 3 questões respondidas no assunto.</p>
      </section>

      <div class="duas-colunas">
        <section class="cartao secao"><h2 class="rotulo">Aulas</h2>
          <details open><summary>Concluídas (${d.aulas.concluidas.length})</summary><ul class="lista-simples">${d.aulas.concluidas.slice(0, 30).map((a) => html`<li><a class="link-seta" href="#/aula/${a.aulaId}">${INDICE.aulas.find((x) => x.id === a.aulaId)?.tituloCurto ?? a.aulaId}</a> <small style="color:var(--texto-3)">${formatarData(a.concluidaEm, { curta: true })}</small></li>`)}</ul></details>
          <details><summary>Em andamento (${d.aulas.iniciadas.length})</summary><ul class="lista-simples">${d.aulas.iniciadas.map((a) => html`<li><a class="link-seta" href="#/aula/${a.aulaId}">${INDICE.aulas.find((x) => x.id === a.aulaId)?.tituloCurto ?? a.aulaId}</a> <small style="color:var(--texto-3)">${a.secoesVistas.length} seções vistas</small></li>`)}</ul></details>
          <details><summary>Ainda não iniciadas (${d.aulas.pendentes.length})</summary><ul class="lista-simples">${d.aulas.pendentes.slice(0, 40).map((a) => html`<li><a class="link-seta" href="#/aula/${a.id}">${a.tituloCurto}</a> <small style="color:var(--texto-3)">${nomeDisciplina(a.disciplina)}</small></li>`)}</ul></details>
          <details><summary>Favoritas (${d.aulas.favoritas.length})</summary><ul class="lista-simples">${d.aulas.favoritas.map((a) => html`<li><a class="link-seta" href="#/aula/${a.aulaId}">${INDICE.aulas.find((x) => x.id === a.aulaId)?.tituloCurto ?? a.aulaId}</a></li>`)}</ul></details>
        </section>
        <section class="cartao secao"><h2 class="rotulo">Memória e revisão</h2>
          <div class="kpis kpis-compactos">
            <div class="kpi"><span>Flashcards estudados</span><strong>${d.cartoes.estudados}</strong></div>
            <div class="kpi" data-tom="ciano"><span>Aprendidos</span><strong>${d.cartoes.aprendidos}</strong></div>
            <div class="kpi" data-tom="laranja"><span>Vencidos</span><strong>${d.cartoes.vencidos}</strong></div>
            <div class="kpi"><span>Revisões feitas</span><strong>${d.revisoes.feitas}</strong></div>
            <div class="kpi" data-tom="laranja"><span>Revisões pendentes</span><strong>${d.revisoes.pendentes}</strong></div>
            <div class="kpi"><span>Agendadas</span><strong>${d.revisoes.futuras}</strong></div>
          </div>
          <p class="rotulo">Laboratórios explorados: ${d.laboratorios.length} de ${LABORATORIOS.length}</p>
          <ul class="lista-simples">${d.laboratorios.map((l) => html`<li style="font-size:.86rem">${LABORATORIOS.find((x) => x.id === l.labId)?.titulo ?? l.labId} — ${l.usos} ${l.usos === 1 ? 'dia' : 'dias'} de uso</li>`)}</ul>
          <p class="rotulo">Anotações: ${d.anotacoes.length} · Questões favoritas: ${d.favoritasQuestoes.length} · Caderno de erros: ${d.caderno.filter((c) => !c.dominada).length} pendentes</p>
          <a class="link-seta" href="#/materiais/anotacoes">Abrir anotações ${bruto(icone('seta-direita'))}</a>
        </section>
      </div>

      <div class="duas-colunas">
        <section class="cartao secao"><h2 class="rotulo">Simulados</h2>
          ${d.simulados.length ? bruto(graficoLinhas({ titulo: 'Evolução nos simulados', rotulos: d.simulados.map((s) => formatarData(s.concluidoEm, { curta: true })), series: [{ nome: 'Taxa de acerto', valores: d.simulados.map((s) => s.resultado.taxa * 100) }], formatar: (v) => `${Math.round(v)}%`, maximo: 100 })) : html`<p class="secao-intro">Nenhum simulado concluído.</p>`}
          <ul class="lista-simples">${[...d.simulados].reverse().slice(0, 8).map((s) => html`<li><a class="link-seta" href="#/simulados/${s.id}">${s.titulo}</a> <small style="color:var(--texto-3)">${s.resultado.acertos}/${s.resultado.total} · ${formatarData(s.concluidoEm, { curta: true })}</small></li>`)}</ul>
        </section>
        <section class="cartao secao"><h2 class="rotulo">Redações</h2>
          ${d.redacoes.length ? bruto(graficoLinhas({ titulo: 'Palavras e conectivos por redação', rotulos: d.redacoes.map((r) => formatarData(r.finalizadaEm, { curta: true })), series: [{ nome: 'Palavras', valores: d.redacoes.map((r) => r.analise.palavras) }, { nome: 'Conectivos distintos × 20', valores: d.redacoes.map((r) => r.analise.totalConectivosDistintos * 20) }] })) : html`<p class="secao-intro">Nenhuma redação finalizada.</p>`}
          <ul class="lista-simples">${[...d.redacoes].reverse().slice(0, 8).map((r) => html`<li><a class="link-seta" href="#/redacao/minhas/${r.id}">${r.temaTitulo ?? 'Tema livre'}</a> <small style="color:var(--texto-3)">${r.analise.linhas} linhas · ${formatarData(r.finalizadaEm, { curta: true })}</small></li>`)}</ul>
        </section>
      </div>

      <section class="cartao secao" id="conquistas">
        <div class="titulo-secao"><h2>Conquistas e marcos</h2><span class="etiqueta">${d.conquistas.filter((c) => c.obtida).length}/${d.conquistas.length}</span></div>
        <div class="grade-conquistas">${d.conquistas.map((c) => html`<div class="conquista" data-obtida="${!!c.obtida}">${bruto(icone(c.icone))}<strong>${c.nome}</strong><small>${c.descricao}</small>${c.obtida ? html`<small class="data-conquista">${formatarData(c.obtida.obtidaEm, { curta: true })}</small>` : ''}</div>`)}</div>
      </section>

      <section class="cartao secao">
        <div class="titulo-secao"><h2>Histórico de atividades</h2><span class="contagem-resultados">${d.atividades.length} no período</span></div>
        ${d.atividades.length ? html`<ol class="linha-tempo-atividades" data-atividades>${d.atividades.slice(0, 40).map((a) => html`<li><time>${formatarData(a.data, { curta: true, hora: true })}</time><span>${a.descricao}${a.duracaoMs ? ` · ${formatarRelogio(a.duracaoMs)}` : ''}</span><small>+${a.xp} XP</small></li>`)}</ol>
          ${d.atividades.length > 40 ? html`<button class="botao botao-pequeno" data-acao="mais-atividades">Mostrar mais</button>` : ''}` : html`<p class="secao-intro">Sem atividades no período.</p>`}
      </section>
    </section>`;

  let mostradas = 40;
  const soltar = delegar(alvo, 'click', {
    relatorio: () => {
      const janela = window.open('', '_blank');
      if (janela) { janela.document.write(relatorioHtml(d)); janela.document.close(); setTimeout(() => janela.print(), 400); }
      else baixarArquivo(`relatorio-enem-${d.periodo}.html`, relatorioHtml(d), 'text/html');
    },
    csv: () => baixarArquivo('tentativas-questoes.csv', '﻿' + csvTentativas(d.tentativasTodas), 'text/csv'),
    meta: async () => { const { abrirDialogoMeta } = await import('../componentes/dialogo-meta.js'); abrirDialogoMeta(); },
    'mais-atividades': (_, b) => {
      const lista = $('[data-atividades]', alvo);
      const novos = d.atividades.slice(mostradas, mostradas + 40);
      lista.insertAdjacentHTML('beforeend', novos.map((a) => html`<li><time>${formatarData(a.data, { curta: true, hora: true })}</time><span>${a.descricao}</span><small>+${a.xp} XP</small></li>`).join(''));
      mostradas += 40;
      if (mostradas >= d.atividades.length) b.remove();
    }
  });
  const abas = $('[data-abas-desempenho]', alvo);
  abas.addEventListener('click', (e) => {
    const b = e.target.closest('[data-aba]');
    if (!b) return;
    abas.querySelectorAll('[data-aba]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    const mapa = { area: 'porArea', disciplina: 'porDisciplina', topico: 'porTopico', habilidade: 'porHabilidade', competencia: 'porCompetencia' };
    $('[data-tabela-desempenho]', alvo).innerHTML = tabelaDesempenho(d.questoes[mapa[b.dataset.aba]], b.dataset.aba);
  });
  $('[data-periodo]', alvo).addEventListener('change', (e) => navegar(`jornada?periodo=${e.target.value}`));
  if (consulta.get('secao')) requestAnimationFrame(() => document.getElementById(consulta.get('secao'))?.scrollIntoView());
  return soltar;
}
// RNCWEB
