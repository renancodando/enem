// Materializa as variações dos modelos. Id = modelo + semente, então a mesma questão volta sempre igual. RNCWEB
import { criarSorteio } from './base.js';
import matematica from './matematica.js';
import natureza from './natureza.js';
import humanas from './humanas.js';
import exatas2 from './exatas-2.js';

export const MODELOS = [...matematica, ...natureza, ...humanas, ...exatas2];
export const VARIACOES_POR_MODELO = 160;

const modeloPorId = new Map(MODELOS.map((m) => [m.id, m]));

function materializar(modelo, n) {
  const { gerar, id, ...meta } = modelo;
  const q = gerar(criarSorteio(`${id}#${n}`));
  return { id: `${id}-${String(n).padStart(3, '0')}`, ...meta, aula: meta.aula ?? undefined, autoral: true, gerada: true, modelo: id, ...q };
}

// enunciados repetidos são descartados: modelos com poucas combinações geram menos variações, e o número mostrado é o real
export function variacoesDoModelo(modelo, limite = VARIACOES_POR_MODELO) {
  const vistos = new Set();
  const saida = [];
  for (let n = 0; n < limite * 4 && saida.length < limite; n++) {
    const q = materializar(modelo, n);
    if (vistos.has(q.enunciado)) continue;
    vistos.add(q.enunciado);
    saida.push(q);
  }
  return saida;
}

const cachePorDisciplina = new Map();
export function questoesGeradas(disciplina) {
  if (!cachePorDisciplina.has(disciplina)) cachePorDisciplina.set(disciplina, MODELOS.filter((m) => m.disciplina === disciplina).flatMap((m) => variacoesDoModelo(m)));
  return cachePorDisciplina.get(disciplina);
}

// versão que devolve o controle ao navegador entre modelos: o banco inteiro não vira uma tarefa longa travando a tela
const pausa = () => new Promise((r) => (globalThis.scheduler?.yield ? globalThis.scheduler.yield().then(r) : setTimeout(r, 0)));
const emAndamento = new Map();
export function questoesGeradasSemTravar(disciplina) {
  if (cachePorDisciplina.has(disciplina)) return Promise.resolve(cachePorDisciplina.get(disciplina));
  if (!emAndamento.has(disciplina)) {
    emAndamento.set(disciplina, (async () => {
      const saida = [];
      for (const m of MODELOS.filter((x) => x.disciplina === disciplina)) {
        saida.push(...variacoesDoModelo(m));
        await pausa();
      }
      cachePorDisciplina.set(disciplina, saida);
      emAndamento.delete(disciplina);
      return saida;
    })());
  }
  return emAndamento.get(disciplina);
}

export function questaoGeradaPorId(id) {
  const [, modeloId, n] = id.match(/^(g-.+)-(\d{3,})$/) ?? [];
  const modelo = modeloPorId.get(modeloId);
  return modelo ? materializar(modelo, Number(n)) : null;
}

export const disciplinasComGeradas = () => [...new Set(MODELOS.map((m) => m.disciplina))];
