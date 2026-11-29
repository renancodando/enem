import { describe, it, expect } from 'vitest';
import { gerarItens, linkDoItem } from '../src/servicos/plano.js';

const perfil = { minutosPorDia: [0, 120, 120, 120, 120, 120, 60], niveis: { linguagens: 3, humanas: 3, natureza: 3, matematica: 1, redacao: 3 } };
const aulas = [
  { id: 'm1', tituloCurto: 'M1', disciplina: 'matematica', area: 'matematica', duracaoMin: 45, nQuestoes: 3, topico: 't1' },
  { id: 'm2', tituloCurto: 'M2', disciplina: 'matematica', area: 'matematica', duracaoMin: 45, nQuestoes: 0, topico: 't2' },
  { id: 'h1', tituloCurto: 'H1', disciplina: 'historia', area: 'humanas', duracaoMin: 50, nQuestoes: 2, topico: 't3' },
  { id: 'b1', tituloCurto: 'B1', disciplina: 'biologia', area: 'natureza', duracaoMin: 50, nQuestoes: 2, topico: 't4' }
];

describe('planejador', () => {
  // 2027-01-03 é domingo
  const itens = gerarItens({ perfil, aulas, inicio: '2027-01-03', dias: 14 });

  it('respeita dias de descanso', () => {
    expect(itens.some((i) => i.data === '2027-01-03')).toBe(false);
  });

  it('não passa da disponibilidade diária', () => {
    const porDia = new Map();
    for (const i of itens) porDia.set(i.data, (porDia.get(i.data) ?? 0) + i.duracaoMin);
    for (const [dia, total] of porDia) {
      const disponivel = perfil.minutosPorDia[new Date(`${dia}T12:00`).getDay()];
      expect(total).toBeLessThanOrEqual(disponivel + 15);
    }
  });

  it('agenda cada aula uma vez e ignora as já concluídas', () => {
    const ids = itens.filter((i) => i.tipo === 'aula').map((i) => i.refId);
    expect(new Set(ids).size).toBe(ids.length);
    const sem = gerarItens({ perfil, aulas, inicio: '2027-01-03', dias: 14, excluidas: new Set(['m1']) });
    expect(sem.some((i) => i.refId === 'm1')).toBe(false);
  });

  it('prioriza a área declarada como mais fraca', () => {
    const primeira = itens.find((i) => i.tipo === 'aula');
    expect(primeira.area).toBe('matematica');
  });

  it('inclui revisão diária, redação semanal e simulado quinzenal quando há tempo', () => {
    const longo = gerarItens({ perfil: { ...perfil, minutosPorDia: [240, 120, 120, 120, 120, 120, 240] }, aulas, inicio: '2027-01-03', dias: 14 });
    expect(longo.some((i) => i.tipo === 'flashcards')).toBe(true);
    expect(longo.some((i) => i.tipo === 'redacao')).toBe(true);
    expect(longo.some((i) => i.tipo === 'simulado')).toBe(true);
  });

  it('gera links válidos para cada tipo', () => {
    expect(linkDoItem({ tipo: 'aula', refId: 'm1' })).toBe('#/aula/m1');
    expect(linkDoItem({ tipo: 'questoes', refId: 'topico:t1' })).toBe('#/questoes?topico=t1');
  });
});
// RNCWEB
