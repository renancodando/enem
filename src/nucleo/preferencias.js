// Preferências de exibição ficam no localStorage porque precisam valer antes do IndexedDB abrir (evita piscar). RNCWEB
const CHAVE = 'enem-uniao:preferencias';
const PADRAO = { movimento: 'auto', economia: 'auto', contraste: 'normal', escala: 0, leituraFonte: 1.06, leituraTema: 'escuro' };

let atuais = { ...PADRAO };
try {
  atuais = { ...PADRAO, ...JSON.parse(localStorage.getItem(CHAVE) || '{}') };
} catch { /* modo privado bloqueia storage; segue com o padrão */ }

export const preferencias = () => ({ ...atuais });

export function definirPreferencia(chave, valor) {
  atuais[chave] = valor;
  try { localStorage.setItem(CHAVE, JSON.stringify(atuais)); } catch { /* ignora */ }
  aplicarPreferencias();
}

function dispositivoModesto() {
  const memoria = navigator.deviceMemory ?? 8;
  const nucleos = navigator.hardwareConcurrency ?? 8;
  const economiaDados = navigator.connection?.saveData;
  return economiaDados || memoria <= 2 || nucleos <= 2;
}

let economiaMedida = false;

export function aplicarPreferencias() {
  const raiz = document.documentElement;
  raiz.dataset.movimento = atuais.movimento === 'auto' ? '' : atuais.movimento;
  if (!raiz.dataset.movimento) delete raiz.dataset.movimento;
  const economia = atuais.economia === 'ligado' || (atuais.economia === 'auto' && (dispositivoModesto() || economiaMedida));
  raiz.toggleAttribute('data-economia', economia);
  raiz.dataset.contraste = atuais.contraste;
  if (atuais.escala) raiz.dataset.escala = String(atuais.escala);
  else delete raiz.dataset.escala;
}

// mede ~1,5s de frames depois do carregamento; se a média passar de 32ms o aparelho não aguenta as animações contínuas
export function medirCapacidade() {
  if (atuais.economia !== 'auto' || document.hidden) return;
  const amostras = [];
  let anterior = performance.now();
  const passo = (agora) => {
    amostras.push(agora - anterior);
    anterior = agora;
    if (amostras.length < 90) return requestAnimationFrame(passo);
    const ordenadas = amostras.slice(10).sort((a, b) => a - b);
    const mediana = ordenadas[Math.floor(ordenadas.length / 2)];
    if (mediana > 32) {
      economiaMedida = true;
      aplicarPreferencias();
    }
  };
  requestAnimationFrame(passo);
}

export const movimentoReduzido = () =>
  atuais.movimento === 'reduzido' || (atuais.movimento === 'auto' && matchMedia('(prefers-reduced-motion: reduce)').matches);
