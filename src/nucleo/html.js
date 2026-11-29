const MAPA_ESCAPE = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export const escapar = (valor) => String(valor ?? '').replace(/[&<>"']/g, (c) => MAPA_ESCAPE[c]);

class Bruto {
  constructor(texto) { this.texto = texto; }
  toString() { return this.texto; }
}

export const bruto = (texto) => new Bruto(String(texto ?? ''));

// booleano vira texto: aria-pressed="${true}" precisa sair "true", não vazio
function serializar(valor) {
  if (valor == null) return '';
  if (valor instanceof Bruto) return valor.texto;
  if (Array.isArray(valor)) return valor.map(serializar).join('');
  return escapar(valor);
}

// template tag que escapa tudo por padrão; só passa direto o que vier embrulhado em bruto()
export function html(partes, ...valores) {
  let saida = partes[0];
  for (let i = 0; i < valores.length; i++) saida += serializar(valores[i]) + partes[i + 1];
  return new Bruto(saida);
}

export function renderizar(alvo, conteudo) {
  alvo.innerHTML = conteudo instanceof Bruto ? conteudo.texto : String(conteudo);
  return alvo;
}

export const $ = (seletor, raiz = document) => raiz.querySelector(seletor);
export const $$ = (seletor, raiz = document) => Array.from(raiz.querySelectorAll(seletor));

// delegação: um listener por raiz, ações via data-acao="nome"
export function delegar(raiz, evento, acoes) {
  const ouvinte = (e) => {
    const alvo = e.target.closest('[data-acao]');
    if (!alvo || !raiz.contains(alvo)) return;
    const fn = acoes[alvo.dataset.acao];
    if (fn) fn(e, alvo);
  };
  raiz.addEventListener(evento, ouvinte);
  return () => raiz.removeEventListener(evento, ouvinte);
}
// RNCWEB
