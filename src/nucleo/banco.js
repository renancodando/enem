// Camada fina sobre IndexedDB. Se o navegador bloquear (modo privado antigo), cai pra memória e avisa. RNCWEB
const NOME_BANCO = 'enem-uniao';
const VERSAO_BANCO = 1;

export const LOJAS = {
  perfil: { keyPath: 'chave' },
  diario: { keyPath: 'dia' },
  sessoes: { keyPath: 'id', autoIncrement: true, indices: ['dia'] },
  aulas: { keyPath: 'aulaId' },
  tentativas: { keyPath: 'id', autoIncrement: true, indices: ['questaoId', 'data'] },
  questoesMeta: { keyPath: 'questaoId' },
  simulados: { keyPath: 'id', indices: ['status'] },
  redacoes: { keyPath: 'id' },
  cartoes: { keyPath: 'cartaoId', indices: ['proxima'] },
  cartoesProprios: { keyPath: 'id' },
  revisoes: { keyPath: 'id', indices: ['data'] },
  plano: { keyPath: 'id', indices: ['data'] },
  anotacoes: { keyPath: 'id' },
  atividades: { keyPath: 'id', autoIncrement: true, indices: ['data'] },
  conquistas: { keyPath: 'id' },
  provas: { keyPath: 'id' },
  laboratorios: { keyPath: 'labId' }
};

let promessaBanco = null;
let memoria = null;

function abrir() {
  if (promessaBanco) return promessaBanco;
  promessaBanco = new Promise((resolver) => {
    if (typeof indexedDB === 'undefined') return resolver(null);
    let pedido;
    try {
      pedido = indexedDB.open(NOME_BANCO, VERSAO_BANCO);
    } catch {
      return resolver(null);
    }
    pedido.onupgradeneeded = () => {
      const db = pedido.result;
      for (const [nome, cfg] of Object.entries(LOJAS)) {
        if (db.objectStoreNames.contains(nome)) continue;
        const loja = db.createObjectStore(nome, { keyPath: cfg.keyPath, autoIncrement: !!cfg.autoIncrement });
        for (const indice of cfg.indices ?? []) loja.createIndex(indice, indice);
      }
    };
    pedido.onsuccess = () => {
      const db = pedido.result;
      db.onversionchange = () => db.close();
      resolver(db);
    };
    pedido.onerror = () => resolver(null);
    pedido.onblocked = () => resolver(null);
  });
  return promessaBanco;
}

function lojaMemoria(nome) {
  memoria ??= {};
  memoria[nome] ??= { dados: new Map(), seq: 0 };
  return memoria[nome];
}

const promessa = (pedido) => new Promise((ok, erro) => {
  pedido.onsuccess = () => ok(pedido.result);
  pedido.onerror = () => erro(pedido.error);
});

async function executar(nome, modo, fn) {
  const db = await abrir();
  if (!db) return fn(null, lojaMemoria(nome));
  const tx = db.transaction(nome, modo);
  const resultado = await fn(tx.objectStore(nome));
  if (modo === 'readwrite') {
    await new Promise((ok, erro) => {
      tx.oncomplete = ok;
      tx.onerror = () => erro(tx.error);
      tx.onabort = () => erro(tx.error);
    });
  }
  return resultado;
}

const chaveDe = (nome, valor, mem) => {
  const cfg = LOJAS[nome];
  if (valor[cfg.keyPath] == null && cfg.autoIncrement) valor[cfg.keyPath] = ++mem.seq;
  return valor[cfg.keyPath];
};

export const bancoDisponivel = async () => !!(await abrir());

export function obter(nome, chave) {
  return executar(nome, 'readonly', (loja, mem) => (loja ? promessa(loja.get(chave)) : structuredClone(mem.dados.get(chave))));
}

export function salvar(nome, valor) {
  return executar(nome, 'readwrite', (loja, mem) => {
    if (loja) return promessa(loja.put(valor));
    const k = chaveDe(nome, valor, mem);
    mem.dados.set(k, structuredClone(valor));
    return k;
  });
}

export function salvarVarios(nome, valores) {
  return executar(nome, 'readwrite', (loja, mem) => {
    for (const v of valores) {
      if (loja) loja.put(v);
      else mem.dados.set(chaveDe(nome, v, mem), structuredClone(v));
    }
  });
}

export function remover(nome, chave) {
  return executar(nome, 'readwrite', (loja, mem) => (loja ? promessa(loja.delete(chave)) : mem.dados.delete(chave)));
}

export function limpar(nome) {
  return executar(nome, 'readwrite', (loja, mem) => (loja ? promessa(loja.clear()) : mem.dados.clear()));
}

export function contar(nome) {
  return executar(nome, 'readonly', (loja, mem) => (loja ? promessa(loja.count()) : mem.dados.size));
}

// todos(loja) ou todos(loja, { indice, de, ate }) — intervalo inclusivo
export function todos(nome, { indice, de, ate, limite } = {}) {
  return executar(nome, 'readonly', (loja, mem) => {
    if (!loja) {
      let lista = [...mem.dados.values()].map((v) => structuredClone(v));
      if (indice) lista = lista.filter((v) => (de == null || v[indice] >= de) && (ate == null || v[indice] <= ate));
      return limite ? lista.slice(0, limite) : lista;
    }
    const fonte = indice ? loja.index(indice) : loja;
    let faixa = null;
    if (de != null && ate != null) faixa = IDBKeyRange.bound(de, ate);
    else if (de != null) faixa = IDBKeyRange.lowerBound(de);
    else if (ate != null) faixa = IDBKeyRange.upperBound(ate);
    return promessa(fonte.getAll(faixa, limite));
  });
}

export async function exportarTudo() {
  const dados = {};
  for (const nome of Object.keys(LOJAS)) dados[nome] = await todos(nome);
  return dados;
}

export async function importarTudo(dados) {
  for (const nome of Object.keys(LOJAS)) {
    if (!Array.isArray(dados[nome])) continue;
    await limpar(nome);
    await salvarVarios(nome, dados[nome]);
  }
}

export async function apagarTudo() {
  for (const nome of Object.keys(LOJAS)) await limpar(nome);
}
