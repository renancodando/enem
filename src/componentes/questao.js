import { html, bruto, delegar, $, $$ } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { converter, inline } from '../nucleo/marcacao.js';
import { avisar } from '../nucleo/interface.js';
import { nomeDisciplina, DIFICULDADES } from '../conteudo/catalogo.js';
import { topicoPorId } from '../conteudo/topicos.js';
import { registrarTentativa, metaQuestao, atualizarMetaQuestao } from '../servicos/questoes.js';

export const LETRAS = ['A', 'B', 'C', 'D', 'E'];

export function cabecalhoQuestao(q, numero) {
  const tp = topicoPorId(q.topico);
  return html`
    <div class="questao-meta">
      ${numero != null ? html`<span class="questao-numero">Questão ${numero}</span>` : ''}
      <span class="etiqueta etiqueta-neutra">${nomeDisciplina(q.disciplina)}</span>
      ${tp ? html`<span class="etiqueta etiqueta-neutra">${tp.nome}</span>` : ''}
      <span class="etiqueta ${q.dificuldade === 3 ? 'etiqueta-laranja' : 'etiqueta-neutra'}">${DIFICULDADES[q.dificuldade]}</span>
      ${q.habilidade ? html`<span class="etiqueta etiqueta-neutra" title="Habilidade da Matriz de Referência">${q.habilidade.replace('-', ' ')}</span>` : ''}
      ${q.origem === 'cartao'
        ? html`<span class="etiqueta" title="Questão de fixação montada a partir dos cartões da aula; as alternativas erradas são respostas de outros cartões da mesma disciplina. Não é do Inep.">Fixação · cartões da aula</span>`
        : q.gerada
        ? html`<span class="etiqueta" title="Variação gerada por um modelo autoral: os números e o contexto mudam, o gabarito e a resolução são calculados. Não é do Inep.">Gerada por modelo</span>`
        : html`<span class="etiqueta" title="Questão escrita pela equipe da plataforma, não é do Inep">Autoral inédita</span>`}
    </div>`;
}

export function htmlQuestao(q, { numero, modo = 'estudo', selecionada = null, riscadas = [] } = {}) {
  return html`
    <article class="questao" data-questao="${q.id}" data-modo="${modo}">
      ${cabecalhoQuestao(q, numero)}
      <div class="questao-enunciado texto-aula">${bruto(converter(q.enunciado))}</div>
      <fieldset class="alternativas">
        <legend class="visualmente-oculto">Alternativas</legend>
        ${q.alternativas.map((alt, i) => html`
          <div class="alternativa" data-indice="${i}" data-riscada="${riscadas.includes(i)}">
            <input type="radio" id="${q.id}-${i}" name="alt-${q.id}" value="${i}" ${selecionada === i ? 'checked' : ''}>
            <label for="${q.id}-${i}"><span class="letra">${LETRAS[i]}</span><span class="alternativa-texto">${bruto(inline(alt))}</span></label>
            <button type="button" class="riscar" data-acao="riscar" data-indice="${i}" aria-label="Riscar alternativa ${LETRAS[i]}" title="Riscar (eliminar) alternativa">${bruto(icone('x'))}</button>
          </div>`)}
      </fieldset>
      ${modo === 'estudo' ? html`
        <div class="questao-acoes">
          <button type="button" class="botao botao-primario" data-acao="responder" disabled>Confirmar resposta</button>
          <button type="button" class="botao botao-fantasma botao-pequeno" data-acao="favoritar" aria-pressed="false">${bruto(icone('estrela'))}<span>Favoritar</span></button>
          <button type="button" class="botao botao-fantasma botao-pequeno" data-acao="anotar">${bruto(icone('nota'))}<span>Anotar</span></button>
        </div>
        <div class="questao-feedback" hidden aria-live="polite"></div>` : ''}
    </article>`;
}

export function htmlResolucao(q, escolhida) {
  const acertou = escolhida === q.correta;
  return html`
    <p class="veredito" data-acertou="${acertou}">${bruto(icone(acertou ? 'check' : 'x'))}${escolhida == null ? `Gabarito: ${LETRAS[q.correta]}` : acertou ? 'Você acertou!' : `Não foi dessa vez. Gabarito: ${LETRAS[q.correta]}`}</p>
    <div class="resolucao texto-aula">
      <h3 class="titulo-resolucao">Resolução comentada</h3>
      ${bruto(converter(q.resolucao))}
      ${q.porQue?.length ? html`
        <h3 class="titulo-resolucao">Alternativa por alternativa</h3>
        <ul class="por-alternativa">
          ${q.porQue.map((txt, i) => html`<li data-certa="${i === q.correta}"><span class="letra">${LETRAS[i]}</span><span>${bruto(inline(txt))}</span></li>`)}
        </ul>` : ''}
      ${q.aula ? html`<p><a class="link-seta" href="#/aula/${q.aula}">Rever a aula deste assunto ${bruto(icone('seta-direita'))}</a></p>` : ''}
    </div>`;
}

export function mostrarResultado(artigo, q, escolhida) {
  for (const alt of $$('.alternativa', artigo)) {
    const i = Number(alt.dataset.indice);
    alt.dataset.resultado = i === q.correta ? 'certa' : i === escolhida ? 'errada' : '';
    $('input', alt).disabled = true;
  }
  const fb = $('.questao-feedback', artigo);
  if (fb) {
    fb.innerHTML = htmlResolucao(q, escolhida);
    fb.hidden = false;
  }
}

// questão interativa em modo estudo: mede tempo, registra tentativa e mostra a resolução
export function montarQuestao(raiz, q, { origem = 'banco', aoResponder } = {}) {
  const artigo = raiz.matches?.('[data-questao]') ? raiz : $(`[data-questao="${q.id}"]`, raiz);
  let inicio = performance.now();
  let respondida = false;
  const botaoResponder = $('[data-acao="responder"]', artigo);
  metaQuestao(q.id).then((m) => {
    const fav = $('[data-acao="favoritar"]', artigo);
    if (fav) fav.setAttribute('aria-pressed', String(!!m.favorita));
  });
  const aoMudar = () => { if (botaoResponder && !respondida) botaoResponder.disabled = !$('input:checked', artigo); };
  artigo.addEventListener('change', aoMudar);
  const visivel = new IntersectionObserver(([e]) => { if (e.isIntersecting && !respondida) inicio = Math.min(inicio, performance.now()); });
  visivel.observe(artigo);

  const soltar = delegar(artigo, 'click', {
    riscar: (e, b) => {
      e.preventDefault();
      const alt = b.closest('.alternativa');
      alt.dataset.riscada = String(alt.dataset.riscada !== 'true');
    },
    responder: async () => {
      const marcada = $('input:checked', artigo);
      if (!marcada || respondida) return;
      respondida = true;
      const escolhida = Number(marcada.value);
      const tempo = performance.now() - inicio;
      mostrarResultado(artigo, q, escolhida);
      botaoResponder.hidden = true;
      await registrarTentativa(q, escolhida, tempo, origem);
      aoResponder?.(escolhida === q.correta, escolhida);
      $('.questao-feedback', artigo)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    },
    favoritar: async (_, b) => {
      const atual = b.getAttribute('aria-pressed') === 'true';
      await atualizarMetaQuestao(q.id, { favorita: !atual });
      b.setAttribute('aria-pressed', String(!atual));
      avisar(!atual ? 'Questão favoritada.' : 'Removida dos favoritos.', { duracao: 1800 });
    },
    anotar: async () => {
      const { abrirDialogo } = await import('../nucleo/interface.js');
      const m = await metaQuestao(q.id);
      const { valor, dados } = await abrirDialogo({
        titulo: `Anotação — ${q.id}`,
        corpo: `<textarea class="area-texto" name="anotacao" rows="6" placeholder="O que você precisa lembrar desta questão?">${m.anotacao?.replace(/</g, '&lt;') ?? ''}</textarea>`,
        acoes: [{ rotulo: 'Cancelar', valor: 'n', tipo: 'cancelar', classe: 'botao-fantasma' }, { rotulo: 'Salvar', valor: 's', classe: 'botao-primario' }]
      });
      if (valor === 's') {
        await atualizarMetaQuestao(q.id, { anotacao: dados.anotacao });
        avisar('Anotação salva.', { tipo: 'sucesso', duracao: 1800 });
      }
    }
  });
  return () => { soltar(); visivel.disconnect(); artigo.removeEventListener('change', aoMudar); };
}
// RNCWEB
