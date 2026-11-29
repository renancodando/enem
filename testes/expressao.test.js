import { describe, it, expect } from 'vitest';
import { avaliar, compilar, formatarResultado, ErroExpressao } from '../src/nucleo/expressao.js';

describe('avaliador de expressões', () => {
  it.each([
    ['2+3*4', 14], ['(2+3)*4', 20], ['2^3^2', 512], ['-2^2', -4], ['2^-1', 0.5], ['2(3+1)', 8],
    ['√16+1', 5], ['5!', 120], ['50%*200', 100], ['10/4', 2.5], ['3,5×2', 7], ['log(1000)', 3], ['ln(e)', 1], ['-(-3)', 3]
  ])('%s = %d', (expr, esperado) => expect(avaliar(expr)).toBeCloseTo(esperado, 10));

  it('trigonometria em graus e radianos', () => {
    expect(avaliar('sen(30)', { graus: true })).toBeCloseTo(0.5);
    expect(avaliar('cos(π)')).toBeCloseTo(-1);
  });

  it('compila funções de x para o construtor de gráficos', () => {
    const f = compilar('x^2 - 4x + 3');
    expect(f(1)).toBe(0);
    expect(f(3)).toBe(0);
    expect(compilar('2x')(5)).toBe(10);
  });

  it('rejeita entradas inválidas sem usar eval', () => {
    expect(() => avaliar('2+')).toThrow(ErroExpressao);
    expect(() => avaliar('(2+3')).toThrow(ErroExpressao);
    expect(() => avaliar('alert(1)')).toThrow(ErroExpressao);
    expect(() => avaliar('3.5.2')).toThrow(ErroExpressao);
  });

  it('formata resultados em pt-BR', () => {
    expect(formatarResultado(2.5)).toBe('2,5');
    expect(formatarResultado(1 / 0)).toBe('∞');
  });
});
// RNCWEB
