import { describe, it, expect } from 'vitest';
import { validarConteudo } from '../scripts/validar-conteudo.js';
import { competenciaDaHabilidade, calcularResultado } from '../src/servicos/simulados.js';

describe('conteúdo publicado', () => {
  it('passa em todas as validações (estrutura, gabaritos, vínculos, referências)', async () => {
    const { erros, totais } = await validarConteudo();
    expect(erros).toEqual([]);
    expect(totais.aulas).toBeGreaterThan(0);
    expect(totais.questoes).toBeGreaterThan(0);
  }, 30_000);
});

describe('simulados', () => {
  it('mapeia habilidade para competência conforme a matriz', () => {
    expect(competenciaDaHabilidade('MT-H5')).toBe('MT-C1');
    expect(competenciaDaHabilidade('MT-H27')).toBe('MT-C7');
    expect(competenciaDaHabilidade('CN-H30')).toBe('CN-C8');
    expect(competenciaDaHabilidade('LC-H28')).toBe('LC-C9');
    expect(competenciaDaHabilidade('CH-H11')).toBe('CH-C3');
  });

  it('calcula acertos, brancos e pontos fracos', () => {
    const questoes = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
    const t = [
      { correta: true, topico: 'x', tempoMs: 1000, area: 'matematica' },
      { correta: false, topico: 'y', tempoMs: 2000, area: 'matematica' },
      { correta: false, topico: 'y', emBranco: true, tempoMs: 0, area: 'matematica' }
    ];
    const r = calcularResultado(questoes, {}, t);
    expect(r).toMatchObject({ total: 3, acertos: 1, emBranco: 1 });
    expect(r.pontosFracos).toEqual(['y']);
  });
});
// RNCWEB
