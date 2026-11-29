// Paleta de busca global (Ctrl+K): consulta vai para o worker, interface só desenha. RNCWEB
import { escapar } from '../nucleo/html.js';
import { icone } from '../nucleo/icones.js';
import { debounce } from '../nucleo/util.js';

let trabalhador = null;
let sequencia = 0;
const ICONES = { 'Página': 'camadas', Aula: 'play-circulo', Assunto: 'alvo', 'Mapa mental': 'nos', 'Glossário': 'livros', 'Tema de redação': 'lapis', 'Questão': 'check-quadrado' };

function obterTrabalhador() {
  trabalhador ??= new Worker(new URL('../trabalhadores/busca.worker.js', import.meta.url), { type: 'module' });
  return trabalhador;
}

export function abrirPaleta(inicial = '') {
  if (document.querySelector('.paleta')) return;
  const d = document.createElement('dialog');
  d.className = 'dialogo paleta';
  d.setAttribute('aria-label', 'Busca global');
  d.innerHTML = `
    <div class="paleta-campo">${icone('busca')}<input type="search" placeholder="Buscar aulas, assuntos, questões, temas, ferramentas…" aria-label="Buscar" aria-controls="paleta-lista" aria-autocomplete="list" role="combobox" aria-expanded="false"><kbd>Esc</kbd></div>
    <p class="paleta-dica" aria-live="polite">Digite pelo menos duas letras. Dica: “porcentagem”, “Vargas”, “pH”, “redação 2020”.</p>
    <ul class="paleta-lista" id="paleta-lista" role="listbox" aria-label="Resultados" hidden></ul>`;
  document.body.append(d);
  const entrada = d.querySelector('input');
  const lista = d.querySelector('ul');
  const dica = d.querySelector('.paleta-dica');
  let resultados = [];
  let ativo = 0;
  entrada.value = inicial;

  const pintar = () => {
    lista.hidden = !resultados.length;
    dica.hidden = !!resultados.length;
    if (!resultados.length) {
      lista.innerHTML = '';
      entrada.removeAttribute('aria-activedescendant');
      dica.textContent = entrada.value.trim().length > 1 ? 'Nada encontrado. Tente outra palavra.' : 'Digite pelo menos duas letras.';
      return;
    }
    lista.innerHTML = resultados.map((r, i) => `<li role="option" id="op-${i}" aria-selected="${i === ativo}"><a href="${escapar(r.link)}">${icone(ICONES[r.tipo] ?? 'busca')}<span><strong>${escapar(r.titulo)}</strong><small>${escapar(r.tipo)}${r.sub ? ` · ${escapar(r.sub)}` : ''}</small></span></a></li>`).join('');
    entrada.setAttribute('aria-activedescendant', `op-${ativo}`);
    entrada.setAttribute('aria-expanded', 'true');
    lista.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  };

  const w = obterTrabalhador();
  const aoResponder = ({ data }) => { if (data.id === sequencia) { resultados = data.resultados; ativo = 0; pintar(); } };
  w.addEventListener('message', aoResponder);
  const consultar = debounce(() => {
    const termo = entrada.value.trim();
    if (termo.length < 2) { resultados = []; pintar(); return; }
    w.postMessage({ id: ++sequencia, consulta: termo, comQuestoes: termo.length >= 3 });
  }, 90);

  entrada.addEventListener('input', consultar);
  entrada.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); ativo = Math.min(resultados.length - 1, ativo + 1); pintar(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); ativo = Math.max(0, ativo - 1); pintar(); }
    if (e.key === 'Enter' && resultados[ativo]) { e.preventDefault(); location.hash = resultados[ativo].link; d.close(); }
    // no Chrome o primeiro Esc só limpa o input[type=search]; aqui ele sempre fecha a paleta
    if (e.key === 'Escape') { e.preventDefault(); d.close(); }
  });
  lista.addEventListener('click', (e) => { if (e.target.closest('a')) d.close(); });
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  d.addEventListener('close', () => { w.removeEventListener('message', aoResponder); d.remove(); });
  d.showModal();
  entrada.focus();
  if (inicial) consultar();
}
