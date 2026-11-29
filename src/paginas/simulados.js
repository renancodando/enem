import '../estilos/paginas.css';
import { html, bruto, delegar, escapar } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { abrirDialogo, avisar, confirmar } from '../nucleo/interface.js';
import { navegar } from '../nucleo/roteador.js';
import { formatarData, formatarDuracao, formatarPercentual } from '../nucleo/util.js';
import { AREAS, DISCIPLINAS, DIFICULDADES, nomeDisciplina } from '../conteudo/catalogo.js';
import { TOPICOS } from '../conteudo/topicos.js';
import { INDICE } from '../conteudo/indice.gerado.js';
import { FORMATOS, MINUTOS_POR_QUESTAO, criarSimulado, listarSimulados, excluirSimulado, rotuloTipo } from '../servicos/simulados.js';
import { graficoLinhas } from '../componentes/graficos.js';

const TIPOS = [
  { id: 'dia1', icone: 'calendario', titulo: '1º dia completo', texto: 'Linguagens + Humanas, 90 questões, 5h30.' },
  { id: 'dia2', icone: 'calendario', titulo: '2º dia completo', texto: 'Natureza + Matemática, 90 questões, 5h.' },
  { id: 'area', icone: 'camadas', titulo: 'Por área', texto: 'Uma área do Enem, quantidade à sua escolha.' },
  { id: 'disciplina', icone: 'livros', titulo: 'Por disciplina', texto: 'Só Física, só História, só Português…' },
  { id: 'topico', icone: 'alvo', titulo: 'Por assunto', texto: 'Treino focado num objeto de conhecimento.' },
  { id: 'dificuldade', icone: 'raio', titulo: 'Por dificuldade', texto: 'Comece pelas fáceis ou encare as difíceis.' },
  { id: 'competencia', icone: 'medalha', titulo: 'Por competência', texto: 'Treine uma competência da Matriz de Referência.' },
  { id: 'personalizado', icone: 'engrenagem', titulo: 'Personalizado', texto: 'Combine filtros, quantidade e tempo.' }
];

function camposConfiguracao(tipo, consulta) {
  const area = consulta?.get('area') ?? '';
  const opcoesArea = AREAS.filter((a) => a.questoesProva).map((a) => `<option value="${a.id}" ${a.id === area ? 'selected' : ''}>${a.nome} (${INDICE.questoesPorArea[a.id] ?? 0})</option>`).join('');
  const opcoesDisc = Object.entries(DISCIPLINAS).filter(([id]) => INDICE.questoesPorDisciplina[id]).map(([id, d]) => `<option value="${id}">${d.nome} (${INDICE.questoesPorDisciplina[id]})</option>`).join('');
  const opcoesTop = Object.values(TOPICOS).flat().filter((t) => INDICE.questoesPorTopico[t.id]).map((t) => `<option value="${t.id}">${escapar(t.nome)} (${INDICE.questoesPorTopico[t.id]})</option>`).join('');
  const comps = { MT: 7, CN: 8, CH: 6, LC: 9 };
  const opcoesComp = Object.entries(comps).flatMap(([s, n]) => Array.from({ length: n }, (_, i) => `<option value="${s}-C${i + 1}">${s} — Competência ${i + 1}</option>`)).join('');
  const quantidade = `<label class="campo"><span>Quantidade de questões</span><input class="entrada" type="number" name="quantidade" min="5" max="180" value="20"></label>
    <label class="campo"><span>Tempo limite (min) — vazio = sem limite</span><input class="entrada" type="number" name="tempo" min="5" max="400" placeholder="${MINUTOS_POR_QUESTAO} min/questão sugerido"></label>`;
  switch (tipo) {
    case 'dia1': return `<p style="color:var(--texto-2)">${FORMATOS.dia1.descricao}</p><label class="campo"><span>Língua estrangeira</span><select class="selecao" name="lingua"><option value="ingles">Inglês</option><option value="espanhol">Espanhol</option></select></label>`;
    case 'dia2': return `<p style="color:var(--texto-2)">${FORMATOS.dia2.descricao}</p>`;
    case 'area': return `<label class="campo"><span>Área</span><select class="selecao" name="area">${opcoesArea}</select></label>${quantidade}`;
    case 'disciplina': return `<label class="campo"><span>Disciplina</span><select class="selecao" name="disciplina">${opcoesDisc}</select></label>${quantidade}`;
    case 'topico': return `<label class="campo"><span>Assunto</span><select class="selecao" name="topico">${opcoesTop}</select></label>${quantidade}`;
    case 'dificuldade': return `<label class="campo"><span>Dificuldade</span><select class="selecao" name="dificuldade">${Object.entries(DIFICULDADES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>${quantidade}`;
    case 'competencia': return `<label class="campo"><span>Competência</span><select class="selecao" name="competencia">${opcoesComp}</select></label>${quantidade}`;
    default: return `<div class="grade-filtros"><label class="campo"><span>Área</span><select class="selecao" name="area"><option value="">Todas</option>${opcoesArea}</select></label>
      <label class="campo"><span>Dificuldade</span><select class="selecao" name="dificuldade"><option value="">Todas</option>${Object.entries(DIFICULDADES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
      <label class="campo"><span>Origem</span><select class="selecao" name="origem"><option value="">Escritas primeiro, geradas completam</option><option value="escritas">Só escritas à mão</option><option value="geradas">Só geradas por modelo</option></select></label></div>${quantidade}`;
  }
}

function tituloSimulado(tipo, filtro) {
  if (FORMATOS[tipo]) return FORMATOS[tipo].titulo;
  if (tipo === 'personalizado') return 'Simulado personalizado';
  const alvo = filtro.disciplina ? nomeDisciplina(filtro.disciplina)
    : filtro.area ? AREAS.find((a) => a.id === filtro.area)?.nome
    : filtro.topico ? Object.values(TOPICOS).flat().find((t) => t.id === filtro.topico)?.nome
    : filtro.dificuldade ? `questões ${DIFICULDADES[filtro.dificuldade].toLowerCase()}s`
    : filtro.competencia?.replace('-', ' ');
  return `Simulado: ${alvo ?? 'treino'}`;
}

async function configurar(tipo, consulta) {
  const def = TIPOS.find((t) => t.id === tipo);
  const { valor, dados } = await abrirDialogo({
    titulo: `Simulado — ${def.titulo}`,
    corpo: camposConfiguracao(tipo, consulta),
    acoes: [{ rotulo: 'Cancelar', valor: 'n', tipo: 'cancelar', classe: 'botao-fantasma' }, { rotulo: 'Começar', valor: 's', classe: 'botao-primario', icone: 'play' }]
  });
  if (valor !== 's') return;
  const filtro = Object.fromEntries(['area', 'disciplina', 'topico', 'dificuldade', 'competencia', 'origem'].filter((k) => dados[k]).map((k) => [k, dados[k]]));
  const quantidade = Math.max(5, Math.min(180, Number(dados.quantidade) || 20));
  const tempoMin = dados.tempo ? Math.max(5, Number(dados.tempo)) : null;
  const sim = await criarSimulado({ tipo, filtro, quantidade, tempoMin, lingua: dados.lingua, titulo: tituloSimulado(tipo, filtro) });
  if (!sim) { avisar('Não há questões com esses filtros ainda.', { tipo: 'erro' }); return; }
  if (sim.aviso) avisar(`Simulado reduzido: ${sim.aviso}`, { duracao: 8000 });
  navegar(`simulados/${sim.id}`);
}

export default async function montar(alvo, { consulta }) {
  const simulados = await listarSimulados();
  const andamento = simulados.filter((s) => s.status === 'andamento');
  const concluidos = simulados.filter((s) => s.status === 'concluido').sort((a, b) => a.concluidoEm - b.concluidoEm);

  alvo.innerHTML = html`
    <section class="pagina" data-area="humanas">
      <header class="cabecalho-pagina">
        <div>
          <p class="sobretitulo">Simulados</p>
          <h1>Treine com <em>tempo de prova</em></h1>
          <p>Cronômetro, folha de respostas, marcação para revisão e salvamento automático. Pode parar no meio e continuar depois de onde parou.</p>
        </div>
        <a class="botao" href="#/listas">${bruto(icone('check-quadrado'))}Listas por assunto</a>
      </header>

      ${andamento.length ? html`
        <section class="secao">
          <div class="titulo-secao"><h2>Em andamento</h2></div>
          <div class="lista-simples">
            ${andamento.map((s) => html`
              <div class="linha-item">
                ${bruto(icone('ampulheta'))}
                <span class="linha-item-texto"><strong>${s.titulo}</strong><small>${Object.keys(s.respostas).length}/${s.questoes.length} respondidas · ${formatarDuracao(s.tempoGastoMs)} de prova · iniciado em ${formatarData(s.criadoEm, { curta: true, hora: true })}</small></span>
                <a class="botao botao-pequeno botao-primario" href="#/simulados/${s.id}">Continuar</a>
                <button class="botao botao-pequeno botao-fantasma botao-icone" data-acao="excluir" data-id="${s.id}" aria-label="Descartar simulado">${bruto(icone('lixeira'))}</button>
              </div>`)}
          </div>
        </section>` : ''}

      <section class="secao">
        <div class="titulo-secao"><h2>Novo simulado</h2></div>
        <div class="grade-cartoes">
          ${TIPOS.map((t) => html`<button type="button" class="cartao-item" data-acao="novo" data-tipo="${t.id}" style="text-align:left">${bruto(icone(t.icone, 'ic-grande'))}<h3>${t.titulo}</h3><p>${t.texto}</p></button>`)}
        </div>
        <p class="nota-honesta">${bruto(icone('info'))}<span>O banco tem hoje ${INDICE.totais.questoes} questões autorais. Quando um simulado completo pede mais questões do que existem numa área, ele sai reduzido e avisamos quantas faltaram — nada de repetir questões para encher.</span></p>
      </section>

      <section class="secao">
        <div class="titulo-secao"><h2>Histórico</h2></div>
        ${concluidos.length ? html`
          <div class="cartao">${bruto(graficoLinhas({
            titulo: 'Taxa de acerto por simulado',
            rotulos: concluidos.map((s) => formatarData(s.concluidoEm, { curta: true })),
            series: [{ nome: 'Acertos', valores: concluidos.map((s) => s.resultado.taxa * 100) }],
            formatar: (v) => `${Math.round(v)}%`, maximo: 100
          }))}</div>
          <div class="tabela-rolavel"><table class="tabela">
            <thead><tr><th>Data</th><th>Simulado</th><th>Tipo</th><th class="num">Acertos</th><th class="num">%</th><th class="num">Tempo</th><th></th></tr></thead>
            <tbody>${[...concluidos].reverse().map((s) => html`<tr>
              <td>${formatarData(s.concluidoEm, { curta: true })}</td><td>${s.titulo}</td><td>${rotuloTipo(s)}</td>
              <td class="num">${s.resultado.acertos}/${s.resultado.total}</td><td class="num">${formatarPercentual(s.resultado.taxa)}</td>
              <td class="num">${formatarDuracao(s.tempoGastoMs)}</td><td><a class="link-seta" href="#/simulados/${s.id}">Correção</a></td></tr>`)}</tbody>
          </table></div>` : html`<div class="vazio">${bruto(icone('documento'))}<strong>Nenhum simulado concluído ainda.</strong><p>Quando você terminar o primeiro, a evolução aparece aqui.</p></div>`}
      </section>

      <details class="cartao">
        <summary style="cursor:pointer;font-weight:600">Por que não mostramos “nota TRI” nos simulados?</summary>
        <div class="texto-aula" style="margin-top:12px;--fonte-leitura:.95">
          <p>A nota oficial do Enem usa a <strong>Teoria de Resposta ao Item (TRI)</strong>, que depende de parâmetros de cada questão (discriminação, dificuldade e chance de acerto ao acaso) calibrados pelo Inep com as respostas de milhões de participantes.</p>
          <p>As questões deste banco são autorais e <strong>não têm esses parâmetros calibrados</strong>. Qualquer “nota TRI” calculada aqui seria inventada. Por isso mostramos acertos, taxa por área e por habilidade, tempo e evolução — números que são reais.</p>
          <p>A lógica da TRI ainda ajuda a estudar: ela premia a <strong>coerência</strong>. Errar fáceis e acertar difíceis tende a reduzir a nota, porque parece chute. Garanta as fáceis primeiro.</p>
        </div>
      </details>
    </section>`;

  const soltar = delegar(alvo, 'click', {
    novo: (_, b) => configurar(b.dataset.tipo, consulta),
    excluir: async (_, b) => {
      if (!await confirmar('Descartar simulado?', 'As respostas deste simulado em andamento serão apagadas.', { rotulo: 'Descartar', perigo: true })) return;
      await excluirSimulado(b.dataset.id);
      b.closest('.linha-item').remove();
    }
  });
  if (consulta.get('area')) configurar('area', consulta);
  return soltar;
}
// RNCWEB
