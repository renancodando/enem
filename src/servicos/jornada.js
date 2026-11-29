// Agregações da Minha Jornada. Tudo sai das lojas reais; período vazio mostra vazio.
import { todos } from '../nucleo/banco.js';
import { hoje, somarDias, deDia, diferencaDias } from '../nucleo/util.js';
import { INDICE } from '../conteudo/indice.gerado.js';
import { TOPICOS, topicoPorId } from '../conteudo/topicos.js';
import { AREAS, nomeDisciplina } from '../conteudo/catalogo.js';
import { obterResumo } from './registro.js';
import { obterPerfil } from './perfil.js';
import { agregarDesempenho, questoesDoCaderno } from './questoes.js';
import { competenciaDaHabilidade } from './simulados.js';
import { estimativaConclusao } from './plano.js';
import { CONQUISTAS } from './conquistas.js';
import { DIAS_APRENDIDO } from './repeticao.js';

export const PERIODOS = { 7: 'Últimos 7 dias', 30: 'Últimos 30 dias', 90: 'Últimos 90 dias', 365: 'Último ano', tudo: 'Desde o início' };

function inicioDaSemana(dia) {
  const d = deDia(dia);
  const deslocamento = (d.getDay() + 6) % 7;
  return somarDias(dia, -deslocamento);
}

export async function dadosJornada(periodo = '30') {
  const dia = hoje();
  const desde = periodo === 'tudo' ? '0000-00-00' : somarDias(dia, -(Number(periodo) - 1));
  const [resumo, perfil, tentativas, aulas, simulados, redacoes, cartoes, revisoes, atividades, conquistas, labs, anotacoes, plano, metasQ, caderno, estimativa] = await Promise.all([
    obterResumo(), obterPerfil(), todos('tentativas'), todos('aulas'), todos('simulados'), todos('redacoes'), todos('cartoes'), todos('revisoes'),
    todos('atividades', { indice: 'data', de: periodo === 'tudo' ? 0 : deDia(desde).getTime() }), todos('conquistas'), todos('laboratorios'), todos('anotacoes'),
    todos('plano', { indice: 'data', de: somarDias(dia, -13), ate: dia }), todos('questoesMeta'), questoesDoCaderno(), estimativaConclusao()
  ]);
  const diarios = resumo.diarios.filter((d) => d.dia >= desde);
  const mapaDiario = new Map(resumo.diarios.map((d) => [d.dia, d]));
  const tentPeriodo = tentativas.filter((t) => t.dia >= desde);

  const porDisciplinaMs = {};
  const porAreaMs = {};
  for (const d of diarios) {
    for (const [k, v] of Object.entries(d.porDisciplina ?? {})) porDisciplinaMs[k] = (porDisciplinaMs[k] ?? 0) + v;
    for (const [k, v] of Object.entries(d.porArea ?? {})) porAreaMs[k] = (porAreaMs[k] ?? 0) + v;
  }
  const nDias = periodo === 'tudo' ? Math.max(1, diarios.length ? diferencaDias(diarios.map((d) => d.dia).sort()[0], dia) + 1 : 1) : Number(periodo);
  const serieDias = Array.from({ length: Math.min(nDias, 90) }, (_, i) => {
    const d = somarDias(dia, -(Math.min(nDias, 90) - 1 - i));
    return { dia: d, ms: mapaDiario.get(d)?.ativoMs ?? 0 };
  });
  const semanas = new Map();
  for (const d of diarios) {
    const s = inicioDaSemana(d.dia);
    semanas.set(s, (semanas.get(s) ?? 0) + d.ativoMs);
  }
  const meses = new Map();
  for (const d of diarios) meses.set(d.dia.slice(0, 7), (meses.get(d.dia.slice(0, 7)) ?? 0) + d.ativoMs);

  const inicioSemana = inicioDaSemana(dia);
  const inicioMes = `${dia.slice(0, 8)}01`;
  const somaEntre = (de, ate) => resumo.diarios.filter((d) => d.dia >= de && d.dia <= ate).reduce((s, d) => s + d.ativoMs, 0);
  const metas = {
    dia: { feito: mapaDiario.get(dia)?.ativoMs ?? 0, meta: perfil.metaDiariaMin * 60_000 },
    semana: { feito: somaEntre(inicioSemana, dia), meta: perfil.metaSemanalMin * 60_000 },
    mes: { feito: somaEntre(inicioMes, dia), meta: perfil.metaMensalMin * 60_000 }
  };

  const mapaCalor = [];
  const inicioMapa = inicioDaSemana(somarDias(dia, -364));
  for (let d = inicioMapa; d <= somarDias(inicioDaSemana(dia), 6); d = somarDias(d, 1)) {
    const ms = mapaDiario.get(d)?.ativoMs ?? 0;
    const nivel = ms === 0 ? 0 : ms < 15 * 60_000 ? 1 : ms < 45 * 60_000 ? 2 : ms < 90 * 60_000 ? 3 : 4;
    mapaCalor.push({ dia: d, ms, nivel, futuro: d > dia });
  }

  const acertos = tentPeriodo.filter((t) => t.correta).length;
  const evolucaoSemanal = [...agregarDesempenho(tentPeriodo, (t) => inicioDaSemana(t.dia))].sort((a, b) => a.chave.localeCompare(b.chave));

  const porTopico = agregarDesempenho(tentativas, 'topico');
  const concluidas = new Set(aulas.filter((a) => a.concluidaEm).map((a) => a.aulaId));
  const dominio = [];
  for (const [disciplina, lista] of Object.entries(TOPICOS)) {
    for (const t of lista) {
      const est = porTopico.find((p) => p.chave === t.id);
      const aulasTopico = INDICE.aulas.filter((a) => a.topico === t.id);
      const aulaOk = aulasTopico.length && aulasTopico.every((a) => concluidas.has(a.id));
      let status = 'sem-dados';
      if (est && est.total >= 3) status = est.taxa >= .8 ? 'dominado' : est.taxa >= .5 ? 'parcial' : 'dificuldade';
      else if (aulaOk) status = 'estudado';
      dominio.push({ id: t.id, nome: t.nome, disciplina, status, est });
    }
  }
  const comDados = porTopico.filter((t) => t.total >= 3);
  const fortes = [...comDados].sort((a, b) => b.taxa - a.taxa).slice(0, 5);
  const fracos = [...comDados].sort((a, b) => a.taxa - b.taxa).filter((t) => t.taxa < .7).slice(0, 5);

  const aulasIniciadas = aulas.filter((a) => a.iniciadaEm && !a.concluidaEm);
  const aulasPendentes = INDICE.aulas.filter((a) => !aulas.some((p) => p.aulaId === a.id && (p.iniciadaEm || p.concluidaEm)));

  const plannedVsDone = Array.from({ length: 14 }, (_, i) => {
    const d = somarDias(dia, -13 + i);
    return { dia: d, planejado: plano.filter((p) => p.data === d).reduce((s, p) => s + p.duracaoMin, 0), realizado: Math.round((mapaDiario.get(d)?.ativoMs ?? 0) / 60_000) };
  });

  return {
    periodo, desde, resumo, perfil, metas, mapaCalor, serieDias,
    semanas: [...semanas].sort(([a], [b]) => a.localeCompare(b)), meses: [...meses].sort(([a], [b]) => a.localeCompare(b)),
    porDisciplinaMs, porAreaMs, tempoPeriodoMs: diarios.reduce((s, d) => s + d.ativoMs, 0),
    questoes: {
      total: tentPeriodo.length, acertos, erros: tentPeriodo.length - acertos, taxa: tentPeriodo.length ? acertos / tentPeriodo.length : 0,
      tempoMedioMs: tentPeriodo.length ? tentPeriodo.reduce((s, t) => s + (t.tempoMs ?? 0), 0) / tentPeriodo.length : 0,
      porArea: agregarDesempenho(tentPeriodo, 'area'), porDisciplina: agregarDesempenho(tentPeriodo, 'disciplina'),
      porTopico: agregarDesempenho(tentPeriodo, 'topico'), porHabilidade: agregarDesempenho(tentPeriodo, 'habilidade'),
      porCompetencia: agregarDesempenho(tentPeriodo, (t) => competenciaDaHabilidade(t.habilidade)), evolucaoSemanal
    },
    aulas: { concluidas: aulas.filter((a) => a.concluidaEm).sort((a, b) => b.concluidaEm - a.concluidaEm), iniciadas: aulasIniciadas, pendentes: aulasPendentes, favoritas: aulas.filter((a) => a.favorita) },
    simulados: simulados.filter((s) => s.status === 'concluido').sort((a, b) => a.concluidoEm - b.concluidoEm),
    redacoes: redacoes.filter((r) => r.status === 'finalizada').sort((a, b) => a.finalizadaEm - b.finalizadaEm),
    cartoes: { estudados: cartoes.length, aprendidos: cartoes.filter((c) => c.intervalo >= DIAS_APRENDIDO).length, vencidos: cartoes.filter((c) => c.proxima <= dia).length },
    revisoes: { pendentes: revisoes.filter((r) => !r.feita && r.data <= dia).length, feitas: revisoes.filter((r) => r.feita).length, futuras: revisoes.filter((r) => !r.feita && r.data > dia).length },
    atividades: atividades.sort((a, b) => b.data - a.data),
    conquistas: CONQUISTAS.map((c) => ({ ...c, obtida: conquistas.find((o) => o.id === c.id) })),
    laboratorios: labs, anotacoes, favoritasQuestoes: metasQ.filter((m) => m.favorita), caderno,
    dominio, fortes, fracos, estimativa, plannedVsDone, tentativasTodas: tentativas
  };
}

export function recomendacoes(d) {
  const r = [];
  if (d.revisoes.pendentes) r.push({ icone: 'revisao', texto: `Faça as ${d.revisoes.pendentes} revisões de aula vencidas — revisar no prazo rende mais que estudar conteúdo novo.`, link: '#/revisao' });
  if (d.cartoes.vencidos) r.push({ icone: 'flashcard', texto: `${d.cartoes.vencidos} flashcards vencidos esperando (leva poucos minutos).`, link: '#/revisao' });
  for (const f of d.fracos.slice(0, 2)) {
    const aula = INDICE.aulas.find((a) => a.topico === f.chave);
    r.push({ icone: 'alerta', texto: `Seu acerto em “${topicoPorId(f.chave)?.nome ?? f.chave}” está em ${Math.round(f.taxa * 100)}%. ${aula ? 'Reveja a aula e' : 'Treine'} refaça as questões erradas.`, link: aula ? `#/aula/${aula.id}` : `#/questoes?topico=${f.chave}` });
  }
  const pendErros = d.caderno.filter((c) => !c.dominada).length;
  if (pendErros >= 5) r.push({ icone: 'alerta', texto: `Há ${pendErros} questões no caderno de erros. Refazer erros é o estudo com melhor retorno.`, link: '#/erros' });
  const tocadas = new Set(Object.keys(d.porAreaMs));
  const paradas = AREAS.filter((a) => !tocadas.has(a.id));
  if (d.resumo.diasEstudados >= 3 && paradas.length) r.push({ icone: 'camadas', texto: `Você não estudou ${paradas.map((a) => a.nome).join(', ')} no período. Equilibre as áreas: todas valem o mesmo peso no Enem.`, link: '#/plano' });
  if (!d.simulados.length && d.questoes.total >= 30) r.push({ icone: 'documento', texto: 'Você já tem ritmo de questões: faça um simulado cronometrado para treinar gestão de tempo.', link: '#/simulados' });
  if (!d.redacoes.length) r.push({ icone: 'lapis', texto: 'Escreva sua primeira redação completa — a redação sozinha pode valer até 1000 pontos.', link: '#/redacao/escrever' });
  if (d.aulas.iniciadas.length) r.push({ icone: 'play-circulo', texto: `Termine “${INDICE.aulas.find((a) => a.id === d.aulas.iniciadas[0].aulaId)?.tituloCurto ?? 'a aula iniciada'}”, que ficou pela metade.`, link: `#/aula/${d.aulas.iniciadas[0].aulaId}` });
  if (d.metas.dia.feito < d.metas.dia.meta && d.metas.dia.feito > 0) r.push({ icone: 'relogio', texto: `Faltam ${Math.ceil((d.metas.dia.meta - d.metas.dia.feito) / 60_000)} min para a meta de hoje.`, link: '#/plano?vista=hoje' });
  if (!r.length) r.push({ icone: 'raio', texto: 'Comece pela próxima aula do seu plano — o resto se ajusta conforme você estuda.', link: '#/plano?vista=hoje' });
  return r.slice(0, 6);
}

export function nomeChave(tipo, chave) {
  if (tipo === 'area') return AREAS.find((a) => a.id === chave)?.nome ?? chave;
  if (tipo === 'disciplina') return nomeDisciplina(chave);
  if (tipo === 'topico') return topicoPorId(chave)?.nome ?? chave;
  return String(chave ?? '').replace('-', ' ');
}

export function csvTentativas(tentativas) {
  const cab = ['data', 'questao', 'area', 'disciplina', 'topico', 'habilidade', 'dificuldade', 'alternativa', 'correta', 'tempo_segundos', 'origem'];
  const linhas = tentativas.sort((a, b) => a.data - b.data).map((t) => [new Date(t.data).toISOString(), t.questaoId, t.area, t.disciplina, t.topico, t.habilidade, t.dificuldade, t.alternativa, t.correta ? 1 : 0, Math.round((t.tempoMs ?? 0) / 1000), t.origem]);
  return [cab, ...linhas].map((l) => l.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(';')).join('\n');
}

// RNCWEB
