// Repetição espaçada (variação do SM-2) para flashcards + revisões de aula. RNCWEB
import { todos, salvar, obter, remover } from '../nucleo/banco.js';
import { hoje, somarDias, idAleatorio } from '../nucleo/util.js';
import { INDICE } from '../conteudo/indice.gerado.js';
import { carregarAulasDoArquivo } from '../conteudo/carregar.js';
import { nomeDisciplina } from '../conteudo/catalogo.js';
import { registrarAcao, XP } from './registro.js';

export const NOVOS_POR_DIA = 20;
export const DIAS_APRENDIDO = 21;

// função pura — testada em testes/repeticao.test.js
export function agendar(estado, qualidade, dia = hoje()) {
  let { ef = 2.5, intervalo = 0, repeticoes = 0 } = estado ?? {};
  if (qualidade < 3) {
    repeticoes = 0;
    intervalo = 1;
  } else {
    intervalo = repeticoes === 0 ? 1 : repeticoes === 1 ? 4 : Math.round(intervalo * ef);
    if (qualidade === 5) intervalo = Math.round(intervalo * 1.3);
    repeticoes += 1;
  }
  ef = Math.max(1.3, ef + (0.1 - (5 - qualidade) * (0.08 + (5 - qualidade) * 0.02)));
  return { ef: +ef.toFixed(3), intervalo, repeticoes, proxima: somarDias(dia, intervalo) };
}

let cacheAvulsos = null;
async function baralhosAvulsos() {
  cacheAvulsos ??= Promise.all([import('../conteudo/flashcards.js'), import('../conteudo/flashcards-derivados.js')]).then(([a, d]) => [...a.default, ...d.default]);
  return cacheAvulsos;
}

// todos os cartões de uma disciplina: os das aulas + os avulsos + os criados pelo estudante
export async function cartoesDaDisciplina(disciplina) {
  const arquivos = [...new Set(INDICE.aulas.filter((a) => a.disciplina === disciplina).map((a) => a.arquivo))];
  const cartoes = [];
  for (const arq of arquivos) {
    for (const aula of await carregarAulasDoArquivo(arq)) {
      if (aula.disciplina !== disciplina) continue;
      (aula.flashcards ?? []).forEach((c, i) => cartoes.push({ id: `aula:${aula.id}:${i}`, frente: c.frente, verso: c.verso, origem: aula.tituloCurto ?? aula.titulo, disciplina }));
      (aula.formulas ?? []).forEach((f, i) => cartoes.push({ id: `formula:${aula.id}:${i}`, frente: `Fórmula: ${f.nome}`, verso: `${f.expressao}${f.explicacao ? ` — ${f.explicacao}` : ''}`, origem: aula.tituloCurto ?? aula.titulo, disciplina }));
    }
  }
  for (const b of await baralhosAvulsos()) {
    if (b.disciplina !== disciplina) continue;
    b.cartoes.forEach((c, i) => cartoes.push({ id: `deck:${b.id}:${i}`, frente: c.frente, verso: c.verso, origem: b.titulo, disciplina }));
  }
  for (const c of await todos('cartoesProprios')) if (c.disciplina === disciplina) cartoes.push({ ...c, origem: 'Criado por você', proprio: true });
  return cartoes;
}

export async function disciplinasComCartoes() {
  const contagem = {};
  for (const a of INDICE.aulas) contagem[a.disciplina] = (contagem[a.disciplina] ?? 0) + a.nFlashcards + (a.nFormulas ?? 0);
  for (const b of await baralhosAvulsos()) contagem[b.disciplina] = (contagem[b.disciplina] ?? 0) + b.cartoes.length;
  for (const c of await todos('cartoesProprios')) contagem[c.disciplina] = (contagem[c.disciplina] ?? 0) + 1;
  return Object.entries(contagem).filter(([, n]) => n).map(([disciplina, total]) => ({ disciplina, nome: nomeDisciplina(disciplina), total }));
}

export async function estadosCartoes() {
  return new Map((await todos('cartoes')).map((e) => [e.cartaoId, e]));
}

export function resumoBaralho(cartoes, estados, dia = hoje()) {
  let novos = 0, vencidos = 0, aprendidos = 0;
  for (const c of cartoes) {
    const e = estados.get(c.id);
    if (!e) novos++;
    else {
      if (e.proxima <= dia) vencidos++;
      if (e.intervalo >= DIAS_APRENDIDO) aprendidos++;
    }
  }
  return { total: cartoes.length, novos, vencidos, aprendidos };
}

export async function filaDeEstudo(cartoes, { limiteNovos = NOVOS_POR_DIA } = {}) {
  const estados = await estadosCartoes();
  const dia = hoje();
  const novosHoje = (await todos('cartoes')).filter((e) => e.primeiroEstudo === dia).length;
  const vencidos = cartoes.filter((c) => estados.get(c.id)?.proxima <= dia).sort((a, b) => estados.get(a.id).proxima.localeCompare(estados.get(b.id).proxima));
  const novos = cartoes.filter((c) => !estados.has(c.id)).slice(0, Math.max(0, limiteNovos - novosHoje));
  return [...vencidos, ...novos];
}

export async function responderCartao(cartao, qualidade) {
  const anterior = await obter('cartoes', cartao.id);
  const novo = agendar(anterior, qualidade);
  await salvar('cartoes', {
    cartaoId: cartao.id, disciplina: cartao.disciplina, ...novo,
    primeiroEstudo: anterior?.primeiroEstudo ?? hoje(),
    historico: [...(anterior?.historico ?? []).slice(-19), { dia: hoje(), q: qualidade }]
  });
  await registrarAcao('cartao', { xp: XP.cartao, disciplina: cartao.disciplina });
  return novo;
}

export async function criarCartaoProprio({ frente, verso, disciplina }) {
  const c = { id: idAleatorio('prop:'), frente, verso, disciplina, criadoEm: Date.now() };
  await salvar('cartoesProprios', c);
  return c;
}

export async function excluirCartaoProprio(id) {
  await remover('cartoesProprios', id);
  await remover('cartoes', id);
}

export async function cartoesVencidosTodos() {
  const dia = hoje();
  const vencidos = await todos('cartoes', { indice: 'proxima', ate: dia });
  if (!vencidos.length) return [];
  const porDisciplina = new Map();
  for (const v of vencidos) {
    if (!porDisciplina.has(v.disciplina)) porDisciplina.set(v.disciplina, await cartoesDaDisciplina(v.disciplina));
  }
  const ids = new Set(vencidos.map((v) => v.cartaoId));
  return [...porDisciplina.values()].flat().filter((c) => ids.has(c.id));
}

export async function revisoesDeAula() {
  return (await todos('revisoes')).sort((a, b) => a.data.localeCompare(b.data));
}

export async function concluirRevisaoAula(id) {
  const r = await obter('revisoes', id);
  if (!r || r.feita) return;
  r.feita = true;
  r.feitaEm = Date.now();
  r.noPrazo = hoje() <= somarDias(r.data, 1);
  await salvar('revisoes', r);
  await registrarAcao('revisao', { xp: XP.revisaoAula, descricao: `Revisou a aula “${r.titulo}” (${r.etapa}ª revisão)`, refId: r.aulaId, disciplina: r.disciplina });
}
