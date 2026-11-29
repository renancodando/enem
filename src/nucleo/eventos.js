const barramento = new EventTarget();

export function emitir(nome, detalhe) {
  barramento.dispatchEvent(new CustomEvent(nome, { detail: detalhe }));
}

export function ouvir(nome, fn) {
  const ouvinte = (e) => fn(e.detail);
  barramento.addEventListener(nome, ouvinte);
  return () => barramento.removeEventListener(nome, ouvinte);
}
// RNCWEB
