import { describe, it, expect } from 'vitest';
import { analisarRedacao, estimarLinhas } from '../src/servicos/redacao.js';

const boa = `A Constituição de 1988 garante a educação como direito de todos. No entanto, muitos jovens abandonam o ensino médio no Brasil, sobretudo por causa da pressão econômica e da falta de sentido do currículo.

Em primeiro lugar, a necessidade de trabalhar afasta os estudantes da escola, visto que a renda familiar é insuficiente. Dessa forma, o direito à educação compete com a sobrevivência e perde espaço no cotidiano das famílias mais pobres.

Além disso, o currículo distante da realidade agrava o problema. Nesse sentido, Paulo Freire criticava a educação bancária, em que o aluno apenas recebe conteúdos, o que ajuda a explicar a evasão.

Portanto, o Ministério da Educação deve ampliar bolsas de permanência, por meio de repasses mensais a estudantes de baixa renda, a fim de reduzir o trabalho precoce, isto é, garantir que o jovem possa priorizar os estudos.`;

describe('análise automática de redação', () => {
  it('conta estrutura e reconhece os cinco elementos da proposta', () => {
    const a = analisarRedacao(boa, { tema: 'Os desafios para a permanência dos jovens no ensino médio brasileiro' });
    expect(a.paragrafos).toBe(4);
    expect(a.elementosProposta).toBe(5);
    expect(a.totalConectivosDistintos).toBeGreaterThanOrEqual(5);
    expect(a.alertas.filter((x) => x.nivel === 'grave')).toHaveLength(0);
  });

  it('alerta texto insuficiente (até 7 linhas)', () => {
    const a = analisarRedacao('Texto curto demais para uma redação.');
    expect(a.alertas.some((x) => x.nivel === 'grave' && x.texto.includes('7 linhas'))).toBe(true);
  });

  it('aponta marcas de oralidade e primeira pessoa', () => {
    const a = analisarRedacao('Eu acho que a gente precisa mudar isso pra ontem, né.\n\nOutro parágrafo.\n\nMais um.');
    expect(a.oralidade.map(([t]) => t)).toEqual(expect.arrayContaining(['a gente', 'pra', 'né']));
    expect(a.primeiraPessoa.length).toBeGreaterThan(0);
  });

  it('detecta trechos copiados dos textos motivadores', () => {
    const motivador = 'Entre os motivos mais citados por jovens que deixam a escola estão a necessidade de trabalhar para complementar a renda da família';
    const a = analisarRedacao(`${motivador}. ${motivador}.\n\nOutro parágrafo qualquer com ideias.\n\nConclusão.`, { motivadores: [motivador] });
    expect(a.linhasCopiadas).toBeGreaterThan(0);
  });

  it('estima linhas pelo tamanho de cada parágrafo', () => {
    expect(estimarLinhas('a'.repeat(140))).toBe(2);
    expect(estimarLinhas('curto\ncurto')).toBe(2);
  });
});
// RNCWEB
