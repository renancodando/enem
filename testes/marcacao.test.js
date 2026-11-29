import { describe, it, expect } from 'vitest';
import { converter, inline, textoPuro } from '../src/nucleo/marcacao.js';

describe('marcação das aulas', () => {
  it('renderiza frações, sobrescritos e negrito', () => {
    const h = inline('**a** = [[1 | 2]] e x^{2}');
    expect(h).toContain('<strong>a</strong>');
    expect(h).toContain('class="fracao"');
    expect(h).toContain('<sup>2</sup>');
  });

  it('não quebra a tabela quando a célula tem fração', () => {
    const h = converter('| a | b |\n|---|---|\n| [[1 | 2]] | 0,5 |');
    expect((h.match(/<td>/g) ?? []).length).toBe(2);
  });

  it('cria blocos especiais e exemplo com passos', () => {
    const h = converter(':::atencao\nCuidado\n:::\n\n:::exemplo\nEnunciado\n>> passo 1\n>> passo 2\n=> resposta\n:::');
    expect(h).toContain('bloco-atencao');
    expect(h).toContain('data-exemplo');
    expect((h.match(/<li/g) ?? []).length).toBe(2);
  });

  it('escapa HTML do conteúdo', () => {
    expect(converter('<script>alert(1)</script>')).not.toContain('<script>');
  });

  it('gera texto puro para busca', () => {
    expect(textoPuro('**negrito** e [[1 | 2]]')).toBe('negrito e 1 / 2');
  });
});
// RNCWEB
