import '../estilos/paginas.css';
import '../estilos/plano.css';
import { html, bruto, $, delegar } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { abrirDialogo, avisar } from '../nucleo/interface.js';
import { hoje, somarDias, diferencaDias, deDia, paraDia, formatarData, nomeMes, rotuloDiaRelativo, formatarDuracao } from '../nucleo/util.js';
import { AREAS, DISCIPLINAS, nomeDisciplina } from '../conteudo/catalogo.js';
import { obterPerfil, atualizarPerfil } from '../servicos/perfil.js';
import { itensEntre, regenerarPlano, alternarItemPlano, linkDoItem, adicionarItemManual, removerItem, estimativaConclusao } from '../servicos/plano.js';
import { abrirDialogoMeta } from '../componentes/dialogo-meta.js';
import { ouvir } from '../nucleo/eventos.js';

const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const ICONE_TIPO = { aula: 'play-circulo', questoes: 'check-quadrado', flashcards: 'flashcard', redacao: 'lapis', simulado: 'documento', livre: 'nota', revisao: 'revisao' };

function itemHtml(i) {
  return html`
    <li class="item-plano" data-feito="${i.concluido}" data-area="${i.area || 'linguagens'}">
      <button type="button" class="marcador" data-acao="alternar" data-id="${i.id}" aria-pressed="${i.concluido}" aria-label="${i.concluido ? 'Desmarcar' : 'Concluir'}: ${i.titulo}">${bruto(icone('check'))}</button>
      ${bruto(icone(ICONE_TIPO[i.tipo] ?? 'nota'))}
      <a class="linha-item-texto" href="${linkDoItem(i)}"><strong>${i.titulo}</strong><small>${i.rotuloDisciplina ?? (i.disciplina ? nomeDisciplina(i.disciplina) : '')} · ${i.duracaoMin} min${i.origem === 'manual' ? ' · adicionado por você' : ''}</small></a>
      ${i.origem === 'manual' ? html`<button type="button" class="botao botao-fantasma botao-icone botao-pequeno" data-acao="remover" data-id="${i.id}" aria-label="Remover item">${bruto(icone('lixeira'))}</button>` : ''}
    </li>`;
}

async function disponibilidade() {
  const p = await obterPerfil();
  const { valor, dados } = await abrirDialogo({
    titulo: 'Disponibilidade e níveis',
    largura: 640,
    corpo: `
      <p style="color:var(--texto-2);font-size:.9rem">Quantos minutos você consegue estudar em cada dia? Coloque 0 nos dias de descanso — descansar também faz parte do plano.</p>
      <div class="grade-dias">${DIAS.map((d, i) => `<label class="campo"><span>${d}</span><input class="entrada" type="number" min="0" max="720" step="15" name="d${i}" value="${p.minutosPorDia[i]}"></label>`).join('')}</div>
      <p style="color:var(--texto-2);font-size:.9rem;margin-top:6px">Como você se sente em cada área? (1 = começando do zero, 5 = domino bem). Áreas mais fracas recebem mais tempo.</p>
      ${AREAS.map((a) => `<label class="campo lab-deslizante"><span>${a.nome} <output>${p.niveis[a.id]}</output></span><input type="range" min="1" max="5" step="1" name="n-${a.id}" value="${p.niveis[a.id]}" oninput="this.previousElementSibling.lastElementChild.textContent=this.value"></label>`).join('')}`,
    acoes: [{ rotulo: 'Cancelar', valor: 'n', tipo: 'cancelar', classe: 'botao-fantasma' }, { rotulo: 'Salvar e replanejar', valor: 's', classe: 'botao-primario' }]
  });
  if (valor !== 's') return false;
  const minutosPorDia = DIAS.map((_, i) => Math.max(0, Math.min(720, Number(dados[`d${i}`]) || 0)));
  const niveis = Object.fromEntries(AREAS.map((a) => [a.id, Number(dados[`n-${a.id}`]) || 3]));
  await atualizarPerfil({ minutosPorDia, niveis });
  await regenerarPlano({ forcar: true });
  avisar('Plano refeito com a nova disponibilidade.', { tipo: 'sucesso' });
  return true;
}

export default async function montar(alvo, { consulta }) {
  const vista = consulta.get('vista') ?? 'semana';
  const desenhar = async () => {
    const perfil = await obterPerfil();
    const dia = hoje();
    const inicioMes = paraDia(new Date(deDia(dia).getFullYear(), deDia(dia).getMonth(), 1));
    const fimMes = paraDia(new Date(deDia(dia).getFullYear(), deDia(dia).getMonth() + 1, 0));
    const [itens, passados, estimativa] = await Promise.all([itensEntre(dia, somarDias(dia, 40)), itensEntre(somarDias(dia, -30), somarDias(dia, -1)), estimativaConclusao()]);
    const doMes = await itensEntre(inicioMes, fimMes);
    const atrasados = passados.filter((i) => !i.concluido);
    const faltam = diferencaDias(dia, perfil.dataProva);
    const hojeItens = itens.filter((i) => i.data === dia);
    const minutosSemana = perfil.minutosPorDia.reduce((s, m) => s + m, 0);

    const semana = Array.from({ length: 7 }, (_, k) => somarDias(dia, k));
    const primeiroDiaSemana = deDia(inicioMes).getDay();
    const diasMes = Array.from({ length: Number(fimMes.slice(8)) }, (_, k) => somarDias(inicioMes, k));

    alvo.innerHTML = html`
      <section class="pagina pagina-plano" data-area="natureza">
        <header class="cabecalho-pagina">
          <div><p class="sobretitulo">Plano de estudos</p><h1>Seu plano até o <em>Enem ${perfil.metaAno}</em></h1>
            <p>Gerado a partir da sua disponibilidade, dos níveis que você informou e do seu desempenho real nas questões. Atividades atrasadas são redistribuídas automaticamente.</p></div>
          <div class="acoes">
            <button class="botao" data-acao="disponibilidade">${bruto(icone('relogio'))}Disponibilidade</button>
            <button class="botao" data-acao="meta">${bruto(icone('alvo'))}Meta e data</button>
            <a class="botao botao-fantasma" href="#/diagnostico">${bruto(icone('cerebro'))}Diagnóstico</a>
          </div>
        </header>
        <div class="kpis">
          <div class="kpi" data-tom="ciano"><span>Dias até a prova</span><strong>${faltam > 0 ? faltam : '—'}</strong><small>${formatarData(perfil.dataProva)}${perfil.dataProvaConfirmada ? '' : ' (estimada)'}</small></div>
          <div class="kpi"><span>Disponibilidade semanal</span><strong>${formatarDuracao(minutosSemana * 60_000, { compacta: true })}</strong><small>${perfil.minutosPorDia.filter((m) => !m).length} dia(s) de descanso</small></div>
          <div class="kpi" data-tom="laranja"><span>Aulas restantes</span><strong>${estimativa.faltamAulas}</strong><small>${estimativa.data ? `ritmo atual: ~${formatarData(estimativa.data, { curta: true })}` : 'defina sua disponibilidade'}</small></div>
          <div class="kpi"><span>Itens atrasados (30 dias)</span><strong>${atrasados.length}</strong><small>já redistribuídos</small></div>
        </div>
        ${estimativa.data && !estimativa.cabeAntesDaProva ? html`<p class="nota-honesta">${bruto(icone('alerta'))}<span>Com a disponibilidade atual, as aulas publicadas terminariam depois da data da prova. Aumente alguns minutos por dia ou priorize as áreas mais cobradas — o plano já dá mais peso às suas áreas mais fracas.</span></p>` : ''}

        <nav class="abas" aria-label="Visualização">${[['hoje', 'Hoje'], ['semana', 'Semana'], ['mes', 'Mês']].map(([v, r]) => html`<a href="#/plano?vista=${v}" aria-current="${v === vista ? 'page' : 'false'}">${r}</a>`)}</nav>

        ${vista === 'hoje' ? html`
          <section class="secao">
            <div class="titulo-secao"><h2>Hoje · ${formatarData(dia)}</h2><button class="botao botao-pequeno" data-acao="adicionar" data-dia="${dia}">${bruto(icone('mais'))}Adicionar</button></div>
            ${hojeItens.length ? html`<ul class="lista-plano">${hojeItens.map(itemHtml)}</ul>` : html`<div class="vazio">${bruto(icone('calendario'))}<strong>Dia livre no plano.</strong><p>${perfil.minutosPorDia[deDia(dia).getDay()] ? 'Tudo concluído ou nada agendado.' : 'Hoje é dia de descanso na sua disponibilidade.'}</p></div>`}
          </section>` : ''}

        ${vista === 'semana' ? html`
          <div class="grade-semana">${semana.map((d) => {
            const lista = itens.filter((i) => i.data === d);
            return html`<section class="coluna-dia" data-hoje="${d === dia}">
              <header><strong>${rotuloDiaRelativo(d)}</strong><small>${formatarData(d, { curta: true })} · ${lista.reduce((s, i) => s + i.duracaoMin, 0)} min</small></header>
              ${lista.length ? html`<ul class="lista-plano">${lista.map(itemHtml)}</ul>` : html`<p class="secao-intro">Descanso</p>`}
              <button class="botao botao-pequeno botao-fantasma" data-acao="adicionar" data-dia="${d}">${bruto(icone('mais'))}Adicionar</button>
            </section>`;
          })}</div>` : ''}

        ${vista === 'mes' ? html`
          <section class="secao">
            <div class="titulo-secao"><h2>${nomeMes(deDia(dia).getMonth())} de ${deDia(dia).getFullYear()}</h2></div>
            <div class="calendario-mes" role="grid" aria-label="Calendário do mês">
              ${DIAS.map((d) => html`<span class="cabecalho-cal" role="columnheader">${d}</span>`)}
              ${Array.from({ length: primeiroDiaSemana }, () => html`<span></span>`)}
              ${diasMes.map((d) => {
                const lista = doMes.filter((i) => i.data === d);
                const feitos = lista.filter((i) => i.concluido).length;
                return html`<a class="dia-cal" role="gridcell" href="#/plano?vista=semana" data-hoje="${d === dia}" data-passado="${d < dia}" aria-label="${formatarData(d)}: ${lista.length} atividades, ${feitos} concluídas">
                  <strong>${Number(d.slice(8))}</strong>${lista.length ? html`<small>${feitos}/${lista.length}</small><i style="--p:${lista.length ? (feitos / lista.length) * 100 : 0}"></i>` : ''}</a>`;
              })}
            </div>
          </section>` : ''}

        ${atrasados.length ? html`<details class="cartao"><summary style="cursor:pointer;font-weight:600">Itens que ficaram para trás (${atrasados.length})</summary>
          <p class="secao-intro" style="margin:8px 0">Aulas não concluídas voltam automaticamente para os próximos dias. Itens marcados aqui também contam.</p>
          <ul class="lista-plano">${atrasados.slice(-20).reverse().map((i) => html`${itemHtml(i)}`)}</ul></details>` : ''}

        <a class="cartao-item" href="#/materiais/pomodoro">${bruto(icone('relogio', 'ic-grande'))}<h3>Sessões de concentração</h3><p>Use o Pomodoro (25 min de foco, 5 de pausa) para cumprir os blocos do plano sem se esgotar.</p></a>
      </section>`;
  };
  await desenhar();
  const soltar = delegar(alvo, 'click', {
    alternar: async (_, b) => { await alternarItemPlano(b.dataset.id); },
    remover: async (_, b) => { await removerItem(b.dataset.id); },
    disponibilidade: async () => { if (await disponibilidade()) desenhar(); },
    meta: () => abrirDialogoMeta(),
    adicionar: async (_, b) => {
      const { valor, dados } = await abrirDialogo({
        titulo: `Adicionar atividade — ${formatarData(b.dataset.dia, { curta: true })}`,
        corpo: `<label class="campo"><span>O que você vai estudar?</span><input class="entrada" name="titulo" maxlength="80" required placeholder="Ex.: Lista de exercícios do livro"></label>
          <div class="grade-filtros"><label class="campo"><span>Disciplina</span><select class="selecao" name="disciplina"><option value="">—</option>${Object.entries(DISCIPLINAS).map(([id, d]) => `<option value="${id}">${d.nome}</option>`).join('')}</select></label>
          <label class="campo"><span>Duração (min)</span><input class="entrada" type="number" name="duracao" min="5" max="300" value="30"></label></div>`,
        acoes: [{ rotulo: 'Cancelar', valor: 'n', tipo: 'cancelar', classe: 'botao-fantasma' }, { rotulo: 'Adicionar', valor: 's', classe: 'botao-primario' }]
      });
      if (valor !== 's' || !dados.titulo?.trim()) return;
      await adicionarItemManual({ data: b.dataset.dia, titulo: dados.titulo.trim(), duracaoMin: Number(dados.duracao) || 30, disciplina: dados.disciplina });
    }
  });
  const parar = ouvir('plano:atualizado', desenhar);
  const pararPerfil = ouvir('perfil:atualizado', desenhar);
  return () => { soltar(); parar(); pararPerfil(); };
}
// RNCWEB
