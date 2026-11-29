import { describe, it, expect } from 'vitest';
import { calcularSequencia, calcularMaiorSequencia, nivelDoXp, xpDoNivel, diaValido } from '../src/servicos/registro.js';

describe('sequência, níveis e dia válido', () => {
  it('conta a sequência até hoje (ou até ontem, se hoje ainda não estudou)', () => {
    const dias = ['2027-05-01', '2027-05-02', '2027-05-03'];
    expect(calcularSequencia(dias, '2027-05-03')).toBe(3);
    expect(calcularSequencia(dias, '2027-05-04')).toBe(3);
    expect(calcularSequencia(dias, '2027-05-05')).toBe(0);
  });

  it('acha a maior sequência histórica', () => {
    expect(calcularMaiorSequencia(['2027-01-01', '2027-01-02', '2027-01-05', '2027-01-06', '2027-01-07'])).toBe(3);
  });

  it('nível é coerente com o XP necessário', () => {
    for (const n of [1, 2, 5, 10]) expect(nivelDoXp(xpDoNivel(n))).toBe(n);
    expect(nivelDoXp(0)).toBe(1);
  });

  it('dia só conta com estudo real', () => {
    expect(diaValido({ ativoMs: 60_000, contadores: {} })).toBe(false);
    expect(diaValido({ ativoMs: 300_000, contadores: {} })).toBe(true);
    expect(diaValido({ ativoMs: 0, contadores: { questao: 1 } })).toBe(true);
  });
});
// RNCWEB
