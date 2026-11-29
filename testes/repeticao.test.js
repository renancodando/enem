import { describe, it, expect } from 'vitest';
import { agendar, resumoBaralho } from '../src/servicos/repeticao.js';

describe('repetição espaçada (SM-2)', () => {
  it('primeiro acerto agenda para o dia seguinte', () => {
    const e = agendar(null, 4, '2027-01-10');
    expect(e).toMatchObject({ intervalo: 1, repeticoes: 1, proxima: '2027-01-11' });
  });

  it('intervalos crescem com acertos seguidos', () => {
    let e = agendar(null, 4, '2027-01-01');
    e = agendar(e, 4, '2027-01-02');
    expect(e.intervalo).toBe(4);
    e = agendar(e, 4, '2027-01-06');
    expect(e.intervalo).toBeGreaterThan(4);
  });

  it('erro zera as repetições e volta para 1 dia, sem deixar o fator cair abaixo de 1,3', () => {
    let e = { ef: 1.35, intervalo: 30, repeticoes: 5 };
    e = agendar(e, 1, '2027-03-01');
    expect(e).toMatchObject({ intervalo: 1, repeticoes: 0, proxima: '2027-03-02' });
    expect(e.ef).toBeGreaterThanOrEqual(1.3);
  });

  it('“fácil” dá intervalo maior que “bom”', () => {
    const base = { ef: 2.5, intervalo: 4, repeticoes: 2 };
    expect(agendar(base, 5).intervalo).toBeGreaterThan(agendar(base, 4).intervalo);
  });

  it('resume o baralho a partir dos estados reais', () => {
    const cartoes = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
    const estados = new Map([['a', { proxima: '2027-01-01', intervalo: 30 }], ['b', { proxima: '2027-02-01', intervalo: 2 }]]);
    expect(resumoBaralho(cartoes, estados, '2027-01-15')).toEqual({ total: 3, novos: 1, vencidos: 1, aprendidos: 1 });
  });
});
// RNCWEB
