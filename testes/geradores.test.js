// Geradores: mesma semente → mesma questão; gabarito sempre entre as 5 alternativas distintas. RNCWEB
import { describe, it, expect } from 'vitest';
import { MODELOS, variacoesDoModelo, questaoGeradaPorId } from '../src/conteudo/geradores/index.js';
import { criarSorteio, montarAlternativas } from '../src/conteudo/geradores/base.js';
import { escolherQuestoes } from '../src/servicos/simulados.js';

describe('geradores de questões', () => {
  it('sorteio é determinístico', () => {
    const a = criarSorteio('x'), b = criarSorteio('x');
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });

  it('reconstrói a questão pelo id', () => {
    const q = variacoesDoModelo(MODELOS[0])[7];
    expect(questaoGeradaPorId(q.id)).toEqual(q);
  });

  it('todas as variações têm 5 alternativas distintas e gabarito válido', () => {
    for (const m of MODELOS) {
      for (const q of variacoesDoModelo(m)) {
        expect(new Set(q.alternativas).size).toBe(5);
        expect(q.porQue[q.correta]).toBe('Correta.');
        expect(q.gerada).toBe(true);
      }
    }
  });

  it('distrator igual ao gabarito é descartado', () => {
    const r = criarSorteio('t');
    const { alternativas, correta } = montarAlternativas(r, 10, [{ valor: 10, porque: 'igual' }, { valor: 20, porque: 'dobro' }], String);
    expect(alternativas.filter((a) => a === '10')).toHaveLength(1);
    expect(alternativas[correta]).toBe('10');
  });

  it('simulado prioriza escritas e usa no máximo uma gerada por modelo', () => {
    const banco = [
      { id: 'a', gerada: false }, { id: 'b', gerada: false },
      ...Array.from({ length: 10 }, (_, i) => ({ id: `g${i}`, gerada: true, modelo: i < 6 ? 'm1' : 'm2' }))
    ];
    const sel = escolherQuestoes(banco, 4);
    expect(sel.filter((q) => !q.gerada)).toHaveLength(2);
    expect(new Set(sel.filter((q) => q.gerada).map((q) => q.modelo)).size).toBe(sel.filter((q) => q.gerada).length);
  });
});
