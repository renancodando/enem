// Sessão de flashcards: virar com espaço, avaliar com 1–4. RNCWEB
import { html, bruto, $ } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { inline } from '../nucleo/marcacao.js';
import { nomeDisciplina } from '../conteudo/catalogo.js';
import { responderCartao } from '../servicos/repeticao.js';
import { iniciarCronometro } from '../servicos/cronometro.js';

const BOTOES = [[1, 'Errei', 'de novo amanhã'], [3, 'Difícil', 'intervalo curto'], [4, 'Bom', 'intervalo normal'], [5, 'Fácil', 'intervalo longo']];

export function montarSessao(caixa, fila, { aoTerminar, disciplina } = {}) {
  const pararCronometro = iniciarCronometro({ tipo: 'flashcards', disciplina: disciplina ?? null, titulo: 'Flashcards' });
  let i = 0;
  let virado = false;
  let feitos = 0;
  const repetir = [];

  function pintar() {
    const c = fila[i];
    if (!c) {
      caixa.innerHTML = html`<div class="vazio">${bruto(icone('check'))}<strong>Sessão concluída: ${feitos} ${feitos === 1 ? 'cartão revisado' : 'cartões revisados'}.</strong><p>Os próximos aparecem na data certa da revisão espaçada.</p></div>`;
      aoTerminar?.(feitos);
      return;
    }
    virado = false;
    caixa.innerHTML = html`
      <div class="sessao-cartoes">
        <p class="sessao-progresso">${i + 1} de ${fila.length}${repetir.length ? ` · ${repetir.length} para repetir` : ''} · ${c.origem ?? nomeDisciplina(c.disciplina)}</p>
        <button type="button" class="cartao-grande" data-virar aria-label="Virar cartão" aria-pressed="false">
          <span class="face frente">${bruto(inline(c.frente))}</span>
          <span class="face verso">${bruto(inline(c.verso))}</span>
        </button>
        <p class="dica-atalhos">Espaço vira · 1 a 4 avaliam</p>
        <div class="botoes-avaliacao" hidden>
          ${BOTOES.map(([q, r, d], k) => html`<button type="button" class="botao" data-q="${q}"><span><strong>${r}</strong><small>${d}</small></span><kbd>${k + 1}</kbd></button>`)}
        </div>
        <button type="button" class="botao botao-primario" data-mostrar>Mostrar resposta</button>
      </div>`;
  }

  function virar() {
    if (virado || !fila[i]) return;
    virado = true;
    $('[data-virar]', caixa).setAttribute('aria-pressed', 'true');
    $('.botoes-avaliacao', caixa).hidden = false;
    $('[data-mostrar]', caixa).hidden = true;
    $('.botoes-avaliacao button', caixa)?.focus({ preventScroll: true });
  }

  async function avaliar(q) {
    if (!virado) return;
    const c = fila[i];
    await responderCartao(c, q);
    feitos++;
    if (q < 3 && !repetir.includes(c)) { repetir.push(c); fila.push(c); }
    i++;
    pintar();
  }

  const clique = (e) => {
    if (e.target.closest('[data-virar], [data-mostrar]')) virar();
    const b = e.target.closest('[data-q]');
    if (b) avaliar(Number(b.dataset.q));
  };
  const tecla = (e) => {
    if (e.target.closest('input, textarea, select')) return;
    if (e.code === 'Space') { e.preventDefault(); virar(); }
    const n = Number(e.key);
    if (n >= 1 && n <= 4) avaliar(BOTOES[n - 1][0]);
  };
  caixa.addEventListener('click', clique);
  document.addEventListener('keydown', tecla);
  pintar();
  return () => { caixa.removeEventListener('click', clique); document.removeEventListener('keydown', tecla); pararCronometro(); };
}
