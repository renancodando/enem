// Calculadora científica sobre o avaliador seguro (sem eval). RNCWEB
import { html, $, escapar } from '../nucleo/html.js';
import { avaliar, formatarResultado } from '../nucleo/expressao.js';

const TECLAS = [
  ['sen(', 'cos(', 'tg(', 'log(', 'ln('], ['√(', '^', '!', '(', ')'], ['7', '8', '9', '÷', 'C'], ['4', '5', '6', '×', '⌫'], ['1', '2', '3', '−', '%'], ['0', ',', 'π', '+', '=']
];

const NOMES = { 'sen(': 'seno', 'cos(': 'cosseno', 'tg(': 'tangente', 'log(': 'logaritmo na base 10', 'ln(': 'logaritmo natural', '√(': 'raiz quadrada', '^': 'potência', '!': 'fatorial', '(': 'abre parêntese', ')': 'fecha parêntese', '÷': 'dividir', '×': 'multiplicar', '−': 'menos', '+': 'mais', '%': 'porcentagem', 'C': 'limpar', '⌫': 'apagar último', '=': 'calcular', ',': 'vírgula', 'π': 'pi' };

export default function montar(caixa) {
  const historico = [];
  let graus = true;
  caixa.innerHTML = html`
    <div class="calculadora">
      <div class="visor">
        <label class="visualmente-oculto" for="expr">Expressão</label>
        <input id="expr" class="visor-entrada" autocomplete="off" spellcheck="false" inputmode="decimal" placeholder="Digite ou use as teclas">
        <output class="visor-resultado" aria-live="polite">0</output>
      </div>
      <div class="calc-modo"><button type="button" class="botao botao-pequeno" data-modo aria-pressed="true">Graus</button><small>Trigonometria em graus (como no Enem). Toque para usar radianos.</small></div>
      <div class="teclado">${TECLAS.flat().map((t) => html`<button type="button" class="tecla ${'=C⌫'.includes(t) ? 'tecla-acao' : /[÷×−+^%!]/.test(t) ? 'tecla-op' : ''}" data-tecla="${t}" aria-label="${NOMES[t] ?? t}">${t.length > 1 && t.endsWith('(') ? t.slice(0, -1) : t}</button>`)}</div>
      <ol class="historico-calc" aria-label="Histórico"></ol>
    </div>`;
  const entrada = $('#expr', caixa);
  const saida = $('.visor-resultado', caixa);
  const lista = $('.historico-calc', caixa);

  const previa = () => {
    if (!entrada.value.trim()) { saida.textContent = '0'; saida.dataset.erro = 'false'; return; }
    try { saida.textContent = formatarResultado(avaliar(entrada.value, { graus })); saida.dataset.erro = 'false'; } catch { saida.dataset.erro = 'true'; }
  };
  const calcular = () => {
    try {
      const r = formatarResultado(avaliar(entrada.value, { graus }));
      historico.unshift([entrada.value, r]);
      lista.innerHTML = historico.slice(0, 12).map(([e, v]) => `<li><button type="button" data-reusar="${escapar(v)}"><span>${escapar(e)}</span><strong>= ${escapar(v)}</strong></button></li>`).join('');
      entrada.value = r.replace(/[∞−]/g, '');
      saida.textContent = r;
    } catch (erro) { saida.textContent = erro.message; saida.dataset.erro = 'true'; }
  };
  const inserir = (t) => {
    const { selectionStart: a, selectionEnd: b, value: v } = entrada;
    entrada.value = v.slice(0, a ?? v.length) + t + v.slice(b ?? v.length);
    const pos = (a ?? v.length) + t.length;
    entrada.setSelectionRange(pos, pos);
    previa();
  };
  caixa.addEventListener('click', (e) => {
    const t = e.target.closest('[data-tecla]')?.dataset.tecla;
    if (t === '=') calcular();
    else if (t === 'C') { entrada.value = ''; previa(); }
    else if (t === '⌫') { entrada.value = entrada.value.slice(0, -1); previa(); }
    else if (t) inserir(t);
    const r = e.target.closest('[data-reusar]');
    if (r) { entrada.value = r.dataset.reusar; previa(); }
    const m = e.target.closest('[data-modo]');
    if (m) { graus = !graus; m.textContent = graus ? 'Graus' : 'Radianos'; m.setAttribute('aria-pressed', String(graus)); previa(); }
    if (t || r) entrada.focus({ preventScroll: true });
  });
  entrada.addEventListener('input', previa);
  entrada.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); calcular(); } });
}
