import { html, bruto, $ } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { ouvir } from '../nucleo/eventos.js';
import { formatarRelogio } from '../nucleo/util.js';
import { estadoPomodoro, iniciarPomodoro, pausarRetomar, pararPomodoro, pularFase } from '../servicos/pomodoro.js';

export default function montar(caixa) {
  const e0 = estadoPomodoro();
  caixa.innerHTML = html`
    <div class="pomodoro">
      <div class="relogio-pomodoro" data-fase="${e0.fase}"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="88" class="trilho"/><circle cx="100" cy="100" r="88" class="progresso" data-arco/></svg>
        <div><p data-fase-texto></p><strong data-tempo role="timer"></strong><small data-ciclos></small></div></div>
      <div class="acoes" style="justify-content:center">
        <button class="botao botao-primario" data-acao="iniciar">${bruto(icone('play'))}<span>Iniciar foco</span></button>
        <button class="botao" data-acao="pausar">${bruto(icone('pausa'))}<span>Pausar</span></button>
        <button class="botao botao-fantasma" data-acao="pular">Pular fase</button>
        <button class="botao botao-fantasma" data-acao="parar">${bruto(icone('x'))}Parar</button>
        <button class="botao botao-fantasma" data-acao="foco-total" aria-pressed="false">${bruto(icone('foco'))}<span>Modo foco</span></button>
      </div>
      <div class="grade-filtros" style="max-width:520px;margin-inline:auto">
        <label class="campo"><span>Foco (min)</span><input class="entrada" type="number" min="5" max="90" data-cfg="focoMin" value="${e0.focoMin}"></label>
        <label class="campo"><span>Pausa (min)</span><input class="entrada" type="number" min="1" max="30" data-cfg="pausaMin" value="${e0.pausaMin}"></label>
        <label class="campo"><span>Pausa longa (min)</span><input class="entrada" type="number" min="5" max="45" data-cfg="pausaLongaMin" value="${e0.pausaLongaMin}"></label>
      </div>
      <div class="texto-aula" style="--fonte-leitura:.94;max-width:70ch;margin-inline:auto">
        <p><strong>Como funciona:</strong> blocos de foco seguidos de pausas curtas; a cada quatro blocos, uma pausa longa. O relógio continua no canto da tela enquanto você navega pelas aulas e questões.</p>
        <p><strong>Registro honesto:</strong> o tempo dentro da plataforma já é contado pelo cronômetro de estudo ativo. Ao fim de cada bloco perguntamos só sobre o tempo que você estudou <em>fora</em> dela (livro, caderno), e nada é somado sem a sua confirmação.</p>
      </div>
    </div>`;
  const C = 2 * Math.PI * 88;
  const pintar = () => {
    const e = estadoPomodoro();
    const total = (e.fase === 'foco' ? e.focoMin : e.ciclos % 4 === 0 && e.ciclos ? e.pausaLongaMin : e.pausaMin) * 60_000;
    $('[data-tempo]', caixa).textContent = formatarRelogio(e.fase === 'parado' ? e.focoMin * 60_000 : e.restante);
    $('[data-fase-texto]', caixa).textContent = e.fase === 'parado' ? 'Pronto para começar' : e.fase === 'foco' ? (e.pausado ? 'Foco (pausado)' : 'Foco') : 'Pausa';
    $('[data-ciclos]', caixa).textContent = `${e.ciclos} ${e.ciclos === 1 ? 'bloco concluído' : 'blocos concluídos'}`;
    $('.relogio-pomodoro', caixa).dataset.fase = e.fase;
    const arco = $('[data-arco]', caixa);
    arco.style.strokeDasharray = C;
    arco.style.strokeDashoffset = e.fase === 'parado' ? 0 : C * (1 - e.restante / total);
  };
  const cfg = () => Object.fromEntries([...caixa.querySelectorAll('[data-cfg]')].map((i) => [i.dataset.cfg, Math.max(1, Number(i.value) || 1)]));
  caixa.addEventListener('click', (e) => {
    const b = e.target.closest('[data-acao]');
    if (!b) return;
    const a = b.dataset.acao;
    if (a === 'iniciar') iniciarPomodoro(cfg());
    if (a === 'pausar') pausarRetomar();
    if (a === 'pular') pularFase();
    if (a === 'parar') pararPomodoro();
    if (a === 'foco-total') {
      const ligado = document.documentElement.toggleAttribute('data-modo-foco');
      b.setAttribute('aria-pressed', String(ligado));
      if (ligado && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
      else if (!ligado && document.fullscreenElement) document.exitFullscreen().catch(() => {});
    }
    pintar();
  });
  const parar = ouvir('pomodoro:tique', pintar);
  pintar();
  return () => { parar(); document.documentElement.removeAttribute('data-modo-foco'); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); };
}
// RNCWEB
