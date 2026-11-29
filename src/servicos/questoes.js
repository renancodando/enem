import { todos, salvar, obter } from '../nucleo/banco.js';
import { hoje } from '../nucleo/util.js';
import { registrarAcao, XP } from './registro.js';

export async function registrarTentativa(questao, alternativa, tempoMs, origem = 'banco') {
  const correta = alternativa === questao.correta;
  const tentativa = {
    questaoId: questao.id, alternativa, correta, tempoMs: Math.round(tempoMs), data: Date.now(), dia: hoje(), origem,
    area: questao.area, disciplina: questao.disciplina, topico: questao.topico, habilidade: questao.habilidade, dificuldade: questao.dificuldade
  };
  await salvar('tentativas', tentativa);
  if (!origem.startsWith('simulado')) {
    await registrarAcao('questao', {
      xp: correta ? XP.questaoCerta : XP.questaoErrada,
      descricao: `${correta ? 'Acertou' : 'Errou'} a questão ${questao.id}`,
      refId: questao.id, duracaoMs: tempoMs, disciplina: questao.disciplina, area: questao.area
    });
  }
  return tentativa;
}

export async function metaQuestao(id) {
  return (await obter('questoesMeta', id)) ?? { questaoId: id, favorita: false, anotacao: '', resolvidaNoCaderno: false };
}

export async function atualizarMetaQuestao(id, mudancas) {
  const atual = await metaQuestao(id);
  const novo = { ...atual, ...mudancas };
  await salvar('questoesMeta', novo);
  return novo;
}

// estado de cada questão a partir do histórico: última tentativa manda
export async function estadoDasQuestoes() {
  const [tentativas, metas] = await Promise.all([todos('tentativas'), todos('questoesMeta')]);
  const mapa = new Map();
  for (const t of tentativas.sort((a, b) => a.data - b.data)) {
    const e = mapa.get(t.questaoId) ?? { tentativas: 0, acertos: 0, ultima: null, jaErrou: false };
    e.tentativas++;
    if (t.correta) e.acertos++;
    else e.jaErrou = true;
    e.ultima = t;
    mapa.set(t.questaoId, e);
  }
  for (const m of metas) {
    const e = mapa.get(m.questaoId) ?? { tentativas: 0, acertos: 0, ultima: null, jaErrou: false };
    e.favorita = m.favorita;
    e.anotacao = m.anotacao;
    mapa.set(m.questaoId, e);
  }
  return mapa;
}

export function statusQuestao(estado) {
  if (!estado || !estado.tentativas) return 'pendente';
  return estado.ultima.correta ? 'acertada' : 'errada';
}

// caderno de erros: tudo que já foi errado alguma vez e ainda não foi dominado (duas certas seguidas depois do erro)
export async function questoesDoCaderno() {
  const tentativas = (await todos('tentativas')).sort((a, b) => a.data - b.data);
  const porQuestao = new Map();
  for (const t of tentativas) {
    if (!porQuestao.has(t.questaoId)) porQuestao.set(t.questaoId, []);
    porQuestao.get(t.questaoId).push(t);
  }
  const lista = [];
  for (const [id, ts] of porQuestao) {
    const primeiroErro = ts.findIndex((t) => !t.correta);
    if (primeiroErro < 0) continue;
    const depois = ts.slice(primeiroErro + 1);
    let seguidas = 0;
    for (const t of depois) seguidas = t.correta ? seguidas + 1 : 0;
    lista.push({ questaoId: id, erros: ts.filter((t) => !t.correta).length, tentativas: ts.length, dominada: seguidas >= 2, ultimaData: ts.at(-1).data, origem: ts[primeiroErro].origem, disciplina: ts[0].disciplina, area: ts[0].area, topico: ts[0].topico });
  }
  return lista.sort((a, b) => b.ultimaData - a.ultimaData);
}

export function agregarDesempenho(tentativas, chave) {
  const mapa = new Map();
  for (const t of tentativas) {
    const k = typeof chave === 'function' ? chave(t) : t[chave];
    if (!k) continue;
    const e = mapa.get(k) ?? { chave: k, total: 0, acertos: 0, tempoMs: 0 };
    e.total++;
    if (t.correta) e.acertos++;
    e.tempoMs += t.tempoMs ?? 0;
    mapa.set(k, e);
  }
  return [...mapa.values()].map((e) => ({ ...e, taxa: e.acertos / e.total, tempoMedioMs: e.tempoMs / e.total }));
}
// RNCWEB
