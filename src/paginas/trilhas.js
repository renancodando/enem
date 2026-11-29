import '../estilos/paginas.css';
import { html, bruto, $ } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { formatarPercentual, plural } from '../nucleo/util.js';
import { AREAS, areaPorId, nomeDisciplina } from '../conteudo/catalogo.js';
import { INDICE } from '../conteudo/indice.gerado.js';
import { TOPICOS } from '../conteudo/topicos.js';
import { mapaProgressoAulas } from '../servicos/progresso.js';
import { todos } from '../nucleo/banco.js';
import { agregarDesempenho } from '../servicos/questoes.js';

function dominio(estat) {
  if (!estat || estat.total < 3) return null;
  return estat.taxa >= .8 ? 'dominado' : estat.taxa >= .5 ? 'parcial' : 'dificuldade';
}

const ROTULO_DOMINIO = { dominado: 'Dominado', parcial: 'Parcial', dificuldade: 'Com dificuldade' };

async function visaoGeral(alvo) {
  const mapa = await mapaProgressoAulas();
  alvo.innerHTML = html`
    <section class="pagina">
      <header class="cabecalho-pagina">
        <div>
          <p class="sobretitulo">Trilhas de estudo</p>
          <h1>Escolha uma área e siga <em>a trilha</em></h1>
          <p>Cada trilha segue a Matriz de Referência do Enem, do básico ao avançado. Tópicos marcados como base são os fundamentos que destravam o resto.</p>
        </div>
      </header>
      <div class="grade-cartoes-largos">
        ${AREAS.map((a) => {
          const aulas = INDICE.aulas.filter((x) => x.area === a.id);
          const feitas = aulas.filter((x) => mapa.get(x.id)?.concluidaEm).length;
          const topicos = a.disciplinas.reduce((s, d) => s + (TOPICOS[d]?.length ?? 0), 0);
          const p = aulas.length ? Math.round((feitas / aulas.length) * 100) : 0;
          return html`
            <a class="cartao-item cartao-trilha" data-area="${a.id}" href="#/trilhas/${a.id}">
              <div style="display:flex;gap:14px;align-items:center">
                ${bruto(icone(a.icone, 'ic-grande'))}
                <div><h3>${a.nome}</h3><p>${a.nomeCompleto}</p></div>
              </div>
              <p>${a.descricao}</p>
              <span class="barra" role="progressbar" aria-label="Aulas concluídas em ${a.nome}" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" style="--p:${p}"><i style="background:var(--area-cor)"></i></span>
              <div class="cartao-item-rodape">
                <span>${bruto(icone('play-circulo'))} ${feitas}/${plural(aulas.length, 'aula')}</span>
                <span>${bruto(icone('camadas'))} ${plural(topicos, 'tópico')} na matriz</span>
                <span>${bruto(icone('check-quadrado'))} ${plural(INDICE.questoesPorArea[a.id] ?? 0, 'questão', 'questões')}</span>
              </div>
            </a>`;
        })}
      </div>
    </section>`;
}

async function detalheArea(alvo, areaId, consulta) {
  const area = areaPorId(areaId);
  if (!area) { alvo.innerHTML = '<section class="pagina vazio"><strong>Área não encontrada.</strong><a class="botao" href="#/trilhas">Ver trilhas</a></section>'; return; }
  const [{ MATRIZ, FONTE_MATRIZ, STATUS_TRANSCRICAO }, mapa, tentativas] = await Promise.all([import('../conteudo/matriz.js'), mapaProgressoAulas(), todos('tentativas')]);
  const porTopico = new Map(agregarDesempenho(tentativas, 'topico').map((e) => [e.chave, e]));
  const porHabilidade = new Map(agregarDesempenho(tentativas, 'habilidade').map((e) => [e.chave, e]));
  const disciplinaAtiva = consulta.get('disciplina') ?? area.disciplinas[0];

  const linhaTopico = (t) => {
    const aulas = INDICE.aulas.filter((a) => a.topico === t.id);
    const nQ = INDICE.questoesPorTopico[t.id] ?? 0;
    const est = porTopico.get(t.id);
    const dom = dominio(est);
    const concluida = aulas.length && aulas.every((a) => mapa.get(a.id)?.concluidaEm);
    return html`
      <li class="linha-item" data-topico="${t.id}">
        <span class="marcador-status" data-s="${concluida ? 'dominado' : dom ?? ''}" aria-hidden="true"></span>
        <span class="linha-item-texto">
          <strong>${t.nome}</strong>
          <small>${t.base ? 'Base · ' : ''}${t.h.join(', ').replace(/-/g, ' ') || 'Competências da redação'}${est ? ` · ${est.acertos}/${est.total} acertos` : ''}</small>
        </span>
        ${dom ? html`<span class="etiqueta ${dom === 'dificuldade' ? 'etiqueta-vermelha' : dom === 'parcial' ? 'etiqueta-laranja' : 'etiqueta-verde'}">${ROTULO_DOMINIO[dom]}</span>` : ''}
        ${nQ ? html`<a class="botao botao-pequeno botao-fantasma" href="#/questoes?topico=${t.id}">${nQ} ${nQ === 1 ? 'questão' : 'questões'}</a>` : ''}
        ${aulas.length
          ? aulas.map((a) => html`<a class="botao botao-pequeno ${mapa.get(a.id)?.concluidaEm ? '' : 'botao-primario'}" href="#/aula/${a.id}">${mapa.get(a.id)?.concluidaEm ? 'Rever aula' : 'Estudar'}</a>`)
          : html`<span class="etiqueta etiqueta-neutra" title="Tópico mapeado na matriz; a aula completa ainda não foi publicada">Aula em produção</span>`}
      </li>`;
  };

  alvo.innerHTML = html`
    <section class="pagina" data-area="${area.id}">
      <header class="cabecalho-pagina">
        <div>
          <p class="sobretitulo">${area.sigla} · Trilha</p>
          <h1>${area.nomeCompleto.replace(' e suas Tecnologias', '')} <em>e suas Tecnologias</em></h1>
          <p>${area.descricao}. ${area.questoesProva ? `No Enem são ${area.questoesProva} questões, no ${area.dia}º dia de prova.` : 'Texto dissertativo-argumentativo no 1º dia de prova.'}</p>
        </div>
        <a class="botao" href="#/trilhas">${bruto(icone('seta-esquerda'))}Todas as áreas</a>
      </header>

      ${area.disciplinas.length > 1 ? html`
        <nav class="abas" aria-label="Disciplinas">
          ${area.disciplinas.map((d) => html`<a href="#/trilhas/${area.id}?disciplina=${d}" aria-current="${d === disciplinaAtiva ? 'page' : 'false'}">${nomeDisciplina(d)}</a>`)}
        </nav>` : ''}

      <div class="coluna-lateral">
        <section class="secao" aria-labelledby="titulo-topicos">
          <div class="titulo-secao"><h2 id="titulo-topicos">${nomeDisciplina(disciplinaAtiva)} — objetos de conhecimento</h2></div>
          <ol class="lista-simples">${(TOPICOS[disciplinaAtiva] ?? []).map(linhaTopico)}</ol>
        </section>
        <aside class="secao">
          <div class="cartao">
            <p class="rotulo">Legenda de domínio</p>
            <ul class="lista-simples" style="margin-top:10px;font-size:.86rem;color:var(--texto-2)">
              <li><span class="marcador-status" data-s="dominado" style="display:inline-block;margin-right:8px"></span>Dominado: aula concluída ou ≥ 80% de acertos</li>
              <li><span class="marcador-status" data-s="parcial" style="display:inline-block;margin-right:8px"></span>Parcial: 50–79% de acertos</li>
              <li><span class="marcador-status" data-s="dificuldade" style="display:inline-block;margin-right:8px"></span>Com dificuldade: abaixo de 50%</li>
              <li><span class="marcador-status" style="display:inline-block;margin-right:8px"></span>Ainda sem dados (mínimo de 3 questões)</li>
            </ul>
          </div>
          <a class="cartao-item" href="#/simulados?area=${area.id}">${bruto(icone('documento', 'ic-grande'))}<h3>Simulado de ${area.nome}</h3><p>Monte um simulado só desta área, no seu ritmo.</p></a>
          <a class="cartao-item" href="#/flashcards/${disciplinaAtiva}">${bruto(icone('flashcard', 'ic-grande'))}<h3>Flashcards de ${nomeDisciplina(disciplinaAtiva)}</h3><p>Revisão espaçada dos conceitos-chave.</p></a>
        </aside>
      </div>

      <details class="cartao">
        <summary style="cursor:pointer;font-weight:600">Competências e habilidades da Matriz de Referência — ${area.nome}</summary>
        <p class="nota-honesta" style="margin-top:14px">${bruto(icone('info'))}<span>${STATUS_TRANSCRICAO} <a class="link-seta" href="${FONTE_MATRIZ}" target="_blank" rel="noopener noreferrer">Abrir o PDF oficial</a></span></p>
        <div class="lista-simples" style="margin-top:14px">
          ${(MATRIZ[area.id] ?? []).map((comp) => html`
            <div class="bloco-tema">
              <strong>${comp.id.replace('-', ' ')} — ${comp.texto}</strong>
              ${comp.habilidades.length ? html`<ul class="lista-simples" style="font-size:.88rem;color:var(--texto-2)">
                ${comp.habilidades.map((h) => {
                  const e = porHabilidade.get(h.id);
                  return html`<li><strong style="color:var(--area-cor-clara)">H${h.numero}</strong> ${h.texto}${e ? html` <span class="etiqueta etiqueta-neutra">${formatarPercentual(e.taxa)} em ${e.total}</span>` : ''}</li>`;
                })}
              </ul>` : ''}
            </div>`)}
        </div>
      </details>
    </section>`;
  $('.abas a[aria-current="page"]', alvo)?.scrollIntoView({ block: 'nearest', inline: 'center' });
}

export default async function montar(alvo, { params, consulta }) {
  if (params.area) await detalheArea(alvo, params.area, consulta);
  else await visaoGeral(alvo);
}
// RNCWEB
