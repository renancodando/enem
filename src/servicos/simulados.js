import { obter, salvar, todos, remover, salvarVarios } from '../nucleo/banco.js';
import { hoje, idAleatorio, embaralhar } from '../nucleo/util.js';
import { carregarQuestoes, carregarQuestoesPorId, disciplinasComQuestoes } from '../conteudo/carregar.js';
import { topicoPorId } from '../conteudo/topicos.js';
import { INDICE } from '../conteudo/indice.gerado.js';
import { AREAS, nomeDisciplina } from '../conteudo/catalogo.js';
import { registrarAcao, XP } from './registro.js';
import { agregarDesempenho } from './questoes.js';

// formato oficial: 45 questões por área; 1º dia 5h30 (com redação), 2º dia 5h
export const FORMATOS = {
  dia1: { titulo: 'Simulado ENEM — 1º dia', areas: ['linguagens', 'humanas'], porArea: 45, tempoMin: 330, descricao: 'Linguagens + Ciências Humanas, como no primeiro domingo de prova. A redação faz parte do dia e pode ser escrita no editor.' },
  dia2: { titulo: 'Simulado ENEM — 2º dia', areas: ['natureza', 'matematica'], porArea: 45, tempoMin: 300, descricao: 'Ciências da Natureza + Matemática, como no segundo domingo de prova.' }
};

// média de 3 minutos por questão é a referência clássica de ritmo no Enem
export const MINUTOS_POR_QUESTAO = 3;

// escritas à mão têm prioridade; geradas completam o que faltar, uma por modelo, pra não virar a mesma conta repetida
export function escolherQuestoes(banco, quantidade) {
  const escritas = embaralhar(banco.filter((q) => !q.gerada));
  if (escritas.length >= quantidade) return escritas.slice(0, quantidade);
  const porModelo = new Map();
  for (const q of embaralhar(banco.filter((q) => q.gerada))) if (!porModelo.has(q.modelo)) porModelo.set(q.modelo, q);
  return [...escritas, ...embaralhar([...porModelo.values()])].slice(0, quantidade);
}

export async function questoesParaFiltro(filtro = {}) {
  const todas = filtro.origem === 'escritas' ? INDICE.arquivosQuestoes : disciplinasComQuestoes();
  const arquivos = filtro.disciplina ? [filtro.disciplina] : filtro.topico ? [topicoPorId(filtro.topico)?.disciplina].filter(Boolean) : filtro.area
    ? todas.filter((d) => AREAS.find((a) => a.id === filtro.area)?.disciplinas.includes(d))
    : todas;
  const lista = await carregarQuestoes(arquivos, { geradas: filtro.origem !== 'escritas' });
  return lista.filter((q) =>
    (!filtro.area || q.area === filtro.area) &&
    (!filtro.disciplina || q.disciplina === filtro.disciplina) &&
    (!filtro.topico || q.topico === filtro.topico) &&
    (!filtro.origem || (filtro.origem === 'geradas') === !!q.gerada) &&
    (!filtro.dificuldade || String(q.dificuldade) === String(filtro.dificuldade)) &&
    (!filtro.habilidade || q.habilidade === filtro.habilidade) &&
    (!filtro.competencia || competenciaDaHabilidade(q.habilidade) === filtro.competencia));
}

export function competenciaDaHabilidade(h) {
  if (!h) return null;
  const [sigla, n] = h.split('-H');
  const numero = Number(n);
  const faixas = {
    MT: [5, 9, 14, 18, 23, 26, 30], CN: [4, 7, 12, 16, 19, 23, 27, 30], CH: [5, 10, 15, 20, 25, 30], LC: [4, 8, 11, 14, 17, 20, 24, 27, 30]
  }[sigla];
  if (!faixas) return null;
  return `${sigla}-C${faixas.findIndex((lim) => numero <= lim) + 1}`;
}

export async function criarSimulado({ tipo, filtro = {}, quantidade = 20, tempoMin = null, lingua = 'ingles', titulo }) {
  let selecionadas = [];
  let aviso = '';
  if (FORMATOS[tipo]) {
    const formato = FORMATOS[tipo];
    for (const area of formato.areas) {
      let banco = await questoesParaFiltro({ area });
      if (area === 'linguagens') {
        const lem = escolherQuestoes(banco.filter((q) => q.disciplina === lingua), 5);
        const resto = escolherQuestoes(banco.filter((q) => !['ingles', 'espanhol'].includes(q.disciplina)), formato.porArea - lem.length);
        banco = [...lem, ...resto];
      } else banco = escolherQuestoes(banco, formato.porArea);
      if (banco.length < formato.porArea) aviso += `${AREAS.find((a) => a.id === area).nome}: ${banco.length} de ${formato.porArea} questões disponíveis no banco. `;
      selecionadas.push(...banco);
    }
    tempoMin ??= formato.tempoMin;
    titulo ??= formato.titulo;
  } else {
    const banco = await questoesParaFiltro(filtro);
    selecionadas = escolherQuestoes(banco, quantidade);
    if (selecionadas.length < quantidade) aviso = `Só existem ${selecionadas.length} questões com esses filtros por enquanto.`;
  }
  if (!selecionadas.length) return null;
  const simulado = {
    id: idAleatorio('sim-'),
    tipo, titulo: titulo ?? 'Simulado personalizado', filtro, lingua,
    questoes: selecionadas.map((q) => q.id),
    respostas: {}, marcadas: [], tempos: {},
    tempoLimiteMs: tempoMin ? tempoMin * 60_000 : null,
    tempoGastoMs: 0,
    criadoEm: Date.now(), atualizadoEm: Date.now(), indiceAtual: 0,
    status: 'andamento', aviso: aviso.trim()
  };
  await salvar('simulados', simulado);
  return simulado;
}

export const obterSimulado = (id) => obter('simulados', id);
export const salvarSimulado = (s) => salvar('simulados', { ...s, atualizadoEm: Date.now() });
export const excluirSimulado = (id) => remover('simulados', id);
export const listarSimulados = async () => (await todos('simulados')).sort((a, b) => b.criadoEm - a.criadoEm);

export async function finalizarSimulado(simulado) {
  const questoes = await carregarQuestoesPorId(simulado.questoes);
  const tentativas = [];
  for (const q of questoes) {
    const r = simulado.respostas[q.id];
    tentativas.push({
      questaoId: q.id, alternativa: r ?? null, correta: r === q.correta, tempoMs: simulado.tempos[q.id] ?? 0, data: Date.now(), dia: hoje(),
      origem: `simulado:${simulado.id}`, area: q.area, disciplina: q.disciplina, topico: q.topico, habilidade: q.habilidade, dificuldade: q.dificuldade, emBranco: r == null
    });
  }
  await salvarVarios('tentativas', tentativas.filter((t) => !t.emBranco));
  const resultado = calcularResultado(questoes, simulado, tentativas);
  const final = { ...simulado, status: 'concluido', concluidoEm: Date.now(), fimDia: hoje(), resultado };
  await salvar('simulados', final);
  const feitas = tentativas.filter((t) => !t.emBranco);
  if (feitas.length) {
    const certas = feitas.filter((t) => t.correta).length;
    await registrarAcao('questao', { xp: certas * XP.questaoCerta + (feitas.length - certas) * XP.questaoErrada, quantidade: feitas.length });
  }
  await registrarAcao('simulado', {
    xp: XP.simulado, descricao: `Concluiu “${simulado.titulo}” com ${resultado.acertos}/${resultado.total} acertos`,
    refId: simulado.id, duracaoMs: simulado.tempoGastoMs
  });
  return final;
}

export function calcularResultado(questoes, simulado, tentativas) {
  const total = questoes.length;
  const acertos = tentativas.filter((t) => t.correta).length;
  const emBranco = tentativas.filter((t) => t.emBranco).length;
  const respondidas = tentativas.filter((t) => !t.emBranco);
  const resumo = (chave) => agregarDesempenho(tentativas, chave).map(({ chave: c, total: n, acertos: a, taxa, tempoMedioMs }) => ({ chave: c, total: n, acertos: a, taxa, tempoMedioMs }));
  const porTopico = resumo('topico');
  return {
    total, acertos, emBranco, taxa: total ? acertos / total : 0,
    tempoMedioMs: respondidas.length ? respondidas.reduce((s, t) => s + t.tempoMs, 0) / respondidas.length : 0,
    porArea: resumo('area'), porDisciplina: resumo('disciplina'), porTopico, porHabilidade: resumo('habilidade'),
    pontosFracos: porTopico.filter((t) => t.total >= 2 && t.taxa < .5).sort((a, b) => a.taxa - b.taxa).map((t) => t.chave),
    porDificuldade: resumo((t) => String(t.dificuldade))
  };
}

export const rotuloTipo = (s) => ({ dia1: '1º dia', dia2: '2º dia', area: 'Área', disciplina: 'Disciplina', topico: 'Assunto', dificuldade: 'Dificuldade', competencia: 'Competência', personalizado: 'Personalizado', lista: 'Lista de exercícios' }[s.tipo] ?? s.tipo);
export const descricaoFiltro = (f) => [f.area, f.disciplina && nomeDisciplina(f.disciplina), f.topico, f.dificuldade && `dificuldade ${f.dificuldade}`, f.competencia].filter(Boolean).join(' · ');
// RNCWEB
