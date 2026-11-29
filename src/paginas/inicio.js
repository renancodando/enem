import '../estilos/inicio.css';
import { html, bruto, delegar, $, $$ } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { ouvir } from '../nucleo/eventos.js';
import { formatarNumero, rotuloDiaRelativo } from '../nucleo/util.js';
import { movimentoReduzido } from '../nucleo/preferencias.js';
import { mostradorSvg } from '../componentes/mostrador.js';
import { AREAS, nomeDisciplina } from '../conteudo/catalogo.js';
import { INDICE } from '../conteudo/indice.gerado.js';
import { obterPerfil } from '../servicos/perfil.js';
import { proximosDiasDoPlano, alternarItemPlano, linkDoItem } from '../servicos/plano.js';
import { progressoPorArea, proximaAulaRecomendada } from '../servicos/progresso.js';
import { abrirDialogoMeta } from '../componentes/dialogo-meta.js';

const RECURSOS = [
  ['infinito', '100% Gratuito'],
  ['wifi-off', 'Funciona Offline'],
  ['camadas', 'Conteúdo Completo'],
  ['raio', 'Do básico ao avançado']
];

const ACESSO = [
  ['trofeu', 'Simulados', '#/simulados'],
  ['camadas', 'Provas Anteriores', '#/provas'],
  ['check-quadrado', 'Questões', '#/questoes'],
  ['flashcard', 'Flashcards', '#/flashcards'],
  ['nos', 'Mapas Mentais', '#/mapas'],
  ['alerta', 'Caderno de Erros', '#/erros']
];

const ICONE_AREA_PROGRESSO = { linguagens: 'livro-aberto', humanas: 'templo', natureza: 'folha', matematica: 'sigma', redacao: 'lapis' };

function numeros(perfil) {
  const n = INDICE.totais;
  const celulas = [
    ['camadas', n.aulas, n.aulas === 1 ? 'Aula completa' : 'Aulas completas'],
    ['alvo', n.questoes, 'Questões comentadas'],
    ['documento', n.temasRedacao, 'Temas de redação'],
    ['nos', n.mapas, 'Mapas mentais'],
    ['camadas', n.flashcards, 'Flashcards']
  ];
  return html`
    <div class="faixa-numeros" role="list">
      <button class="faixa-meta" type="button" data-acao="meta" role="listitem" aria-label="Minha meta: Enem ${perfil.metaAno}. Alterar meta">
        ${bruto(icone('alvo', 'faixa-icone'))}
        <span><strong>Minha meta</strong><small>ENEM ${perfil.metaAno}</small></span>
        ${bruto(icone('chevron-baixo', 'faixa-chevron'))}
      </button>
      ${celulas.map(([ic, valor, rotulo]) => html`
        <div class="faixa-celula" role="listitem">
          ${bruto(icone(ic, 'faixa-icone'))}
          <span><strong data-contar="${valor}">${formatarNumero(valor)}</strong><small>${rotulo}</small></span>
        </div>`)}
    </div>`;
}

function cartoesAreas() {
  return AREAS.map((a, i) => html`
    <a class="cartao-area" data-tom="${a.tom}" href="#/trilhas/${a.id}" style="--i:${i}">
      ${bruto(icone(a.icone, 'cartao-area-icone'))}
      <h3>${a.nome}</h3>
      <p>${a.descricao}</p>
      <span class="circulo-seta">${bruto(icone('chevron-direita'))}</span>
    </a>`);
}

function painelPlano(dias) {
  if (!dias.length) {
    return html`<div class="plano-vazio"><p>Seu plano não tem atividades nos próximos dias.</p><a class="botao botao-pequeno" href="#/plano">Ajustar disponibilidade</a></div>`;
  }
  return html`
    <ol class="linha-plano">
      ${dias.map(({ dia, item }) => html`
        <li>
          <span class="linha-plano-dia">${rotuloDiaRelativo(dia)}</span>
          <div class="linha-plano-item" data-feito="${item.concluido ? 'sim' : 'nao'}">
            <a href="${linkDoItem(item)}"><strong>${item.titulo}</strong><span> · ${item.rotuloDisciplina ?? nomeDisciplina(item.disciplina)}</span></a>
            <button type="button" class="marcador" data-acao="alternar-item" data-id="${item.id}" aria-pressed="${item.concluido}" aria-label="${item.concluido ? 'Desmarcar' : 'Marcar como feito'}: ${item.titulo}">
              ${bruto(icone('check'))}
            </button>
          </div>
        </li>`)}
    </ol>`;
}

function painelProgresso(progresso) {
  return html`
    <ul class="lista-progresso">
      ${AREAS.map((a) => {
        const p = Math.round((progresso[a.id] ?? 0) * 100);
        return html`
          <li>
            ${bruto(icone(ICONE_AREA_PROGRESSO[a.id], a.tom === 'laranja' ? 'ic-laranja' : ''))}
            <span class="lista-progresso-nome">${a.nome}</span>
            <span class="barra" data-cor="${a.tom}" role="progressbar" aria-label="Progresso em ${a.nome}" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" style="--p:${p}"><i></i></span>
            <strong>${p}%</strong>
          </li>`;
      })}
    </ul>`;
}

function animarContadores(raiz) {
  if (movimentoReduzido()) return;
  const alvos = $$('[data-contar]', raiz);
  const inicio = performance.now();
  const duracao = 1100;
  const passo = (agora) => {
    const t = Math.min(1, (agora - inicio) / duracao);
    const e = 1 - (1 - t) ** 3;
    for (const el of alvos) el.textContent = formatarNumero(Number(el.dataset.contar) * e);
    if (t < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

export default async function montar(alvo) {
  const [perfil, dias, progresso, proxima] = await Promise.all([
    obterPerfil(), proximosDiasDoPlano(4), progressoPorArea(), proximaAulaRecomendada()
  ]);

  alvo.innerHTML = html`
    <div class="pagina-inicio">
      <section class="heroi" aria-labelledby="titulo-heroi">
        <div class="heroi-texto">
          <p class="heroi-sobretitulo">Preparação ENEM completa</p>
          <h1 id="titulo-heroi">Seu ENEM,<br><em>sem barreiras.</em></h1>
          <p class="heroi-descricao">Todo o conteúdo, todas as provas, simulados, redação e um plano de estudos inteligente. 100% gratuito.</p>
          <div class="heroi-acoes">
            <a class="botao botao-primario botao-heroi" href="${proxima ? `#/aula/${proxima.id}` : '#/trilhas'}">
              ${bruto(icone('play'))}<span>Começar agora</span>${bruto(icone('seta-direita'))}
            </a>
            <button class="botao botao-heroi botao-contorno" type="button" data-acao="meta">
              ${bruto(icone('alvo'))}<span>Definir minha meta</span>
            </button>
          </div>
        </div>
        <div class="heroi-visual" aria-hidden="false">${bruto(mostradorSvg())}</div>
        <div class="heroi-recursos">
          <svg class="heroi-colchete" viewBox="0 0 360 230" preserveAspectRatio="none" aria-hidden="true">
            <path d="M360 14 H52 Q30 14 30 36 V92 Q30 104 18 110 Q6 116 18 122 Q30 128 30 140 V196 Q30 218 52 218 H360" />
          </svg>
          <ul>${RECURSOS.map(([ic, txt]) => html`<li>${bruto(icone(ic))}<span>${txt}</span></li>`)}</ul>
        </div>
      </section>

      ${numeros(perfil)}

      <section class="secao-areas" aria-labelledby="titulo-areas">
        <div class="titulo-secao">
          <h2 id="titulo-areas">Áreas do ENEM</h2>
          <a class="link-seta" href="#/trilhas">Explorar todas ${bruto(icone('seta-direita'))}</a>
        </div>
        <div class="grade-areas">${cartoesAreas()}</div>
      </section>

      <div class="paineis">
        <section class="painel painel-plano" aria-labelledby="titulo-plano">
          <header class="painel-cabecalho">
            ${bruto(icone('calendario', 'painel-icone'))}
            <div><h2 id="titulo-plano">Plano de estudos</h2><p>Rotina personalizada para o seu objetivo.</p></div>
            <a class="circulo-seta" href="#/plano" aria-label="Abrir plano de estudos">${bruto(icone('seta-direita'))}</a>
          </header>
          <div data-plano>${painelPlano(dias)}</div>
        </section>
        <section class="painel painel-progresso" aria-labelledby="titulo-progresso">
          <header class="painel-cabecalho">
            ${bruto(icone('barras', 'painel-icone'))}
            <div><h2 id="titulo-progresso">Seu progresso</h2><p>Acompanhe sua evolução por área.</p></div>
            <a class="circulo-seta" href="#/jornada" aria-label="Abrir estatísticas">${bruto(icone('seta-direita'))}</a>
          </header>
          ${painelProgresso(progresso)}
        </section>
        <section class="painel painel-acesso" aria-labelledby="titulo-acesso">
          <header class="painel-cabecalho">
            ${bruto(icone('raio', 'painel-icone'))}
            <div><h2 id="titulo-acesso">Acesso rápido</h2></div>
          </header>
          <nav class="grade-acesso" aria-labelledby="titulo-acesso">
            ${ACESSO.map(([ic, rotulo, link]) => html`<a href="${link}">${bruto(icone(ic))}<span>${rotulo}</span></a>`)}
          </nav>
        </section>
      </div>
    </div>`;

  animarContadores(alvo);

  const recarregarPlano = async () => {
    const caixa = $('[data-plano]', alvo);
    if (caixa) caixa.innerHTML = painelPlano(await proximosDiasDoPlano(4));
  };

  const soltar = delegar(alvo, 'click', {
    meta: () => abrirDialogoMeta(),
    'alternar-item': async (_, botao) => {
      await alternarItemPlano(botao.dataset.id);
      recarregarPlano();
    }
  });
  const pararPerfil = ouvir('perfil:atualizado', async () => {
    const p = await obterPerfil();
    const meta = $('.faixa-meta small', alvo);
    if (meta) meta.textContent = `ENEM ${p.metaAno}`;
    recarregarPlano();
  });
  const pararPlano = ouvir('plano:atualizado', recarregarPlano);

  return () => { soltar(); pararPerfil(); pararPlano(); };
}
// RNCWEB
