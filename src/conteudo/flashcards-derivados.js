// Baralhos montados a partir dos dados que já existem na plataforma (tabela periódica, glossário,
// linha do tempo, formulário, repertório e temas oficiais). Nada é digitado duas vezes. RNCWEB
import { ELEMENTOS, CATEGORIAS } from './elementos.js';
import glossario from './glossario.js';
import linhaTempo from './linha-tempo.js';
import formulas from './formulas.js';
import repertorio from './redacao/repertorio.js';
import { TEMAS_OFICIAIS } from './redacao/temas.js';

const ano = (a) => (a < 0 ? `${-a} a.C.` : String(a));
const baralho = (id, titulo, disciplina, cartoes) => ({ id, titulo, disciplina, derivado: true, cartoes });

const UFS = [
  ['Acre', 'AC', 'Rio Branco', 'Norte'], ['Amapá', 'AP', 'Macapá', 'Norte'], ['Amazonas', 'AM', 'Manaus', 'Norte'], ['Pará', 'PA', 'Belém', 'Norte'],
  ['Rondônia', 'RO', 'Porto Velho', 'Norte'], ['Roraima', 'RR', 'Boa Vista', 'Norte'], ['Tocantins', 'TO', 'Palmas', 'Norte'],
  ['Alagoas', 'AL', 'Maceió', 'Nordeste'], ['Bahia', 'BA', 'Salvador', 'Nordeste'], ['Ceará', 'CE', 'Fortaleza', 'Nordeste'], ['Maranhão', 'MA', 'São Luís', 'Nordeste'],
  ['Paraíba', 'PB', 'João Pessoa', 'Nordeste'], ['Pernambuco', 'PE', 'Recife', 'Nordeste'], ['Piauí', 'PI', 'Teresina', 'Nordeste'],
  ['Rio Grande do Norte', 'RN', 'Natal', 'Nordeste'], ['Sergipe', 'SE', 'Aracaju', 'Nordeste'],
  ['Distrito Federal', 'DF', 'Brasília', 'Centro-Oeste'], ['Goiás', 'GO', 'Goiânia', 'Centro-Oeste'], ['Mato Grosso', 'MT', 'Cuiabá', 'Centro-Oeste'], ['Mato Grosso do Sul', 'MS', 'Campo Grande', 'Centro-Oeste'],
  ['Espírito Santo', 'ES', 'Vitória', 'Sudeste'], ['Minas Gerais', 'MG', 'Belo Horizonte', 'Sudeste'], ['Rio de Janeiro', 'RJ', 'Rio de Janeiro', 'Sudeste'], ['São Paulo', 'SP', 'São Paulo', 'Sudeste'],
  ['Paraná', 'PR', 'Curitiba', 'Sul'], ['Rio Grande do Sul', 'RS', 'Porto Alegre', 'Sul'], ['Santa Catarina', 'SC', 'Florianópolis', 'Sul']
];

function elementos() {
  const desc = (e) => `${e.nome} (Z = ${e.z}) — ${(CATEGORIAS[e.categoria] ?? e.categoria).toLowerCase()}, ${e.periodo}º período${e.grupo ? `, grupo ${e.grupo}` : ''}; massa atômica ${e.massa}.`;
  return ELEMENTOS.flatMap((e) => [
    { frente: `Qual elemento tem o símbolo ${e.simbolo}?`, verso: desc(e) },
    { frente: `Símbolo químico do ${e.nome.toLowerCase()}`, verso: `${e.simbolo} (Z = ${e.z}).` }
  ]);
}

export default [
  baralho('der-elementos', 'Tabela periódica: símbolos e nomes', 'quimica', elementos()),
  ...Object.entries(Object.groupBy(glossario, (g) => g.disciplina)).map(([d, termos]) =>
    baralho(`der-glossario-${d}`, 'Glossário', d, termos.map((t) => ({ frente: t.termo, verso: t.definicao })))),
  baralho('der-linha-tempo', 'Linha do tempo: datas e fatos', 'historia', linhaTempo.flatMap((e) => [
    { frente: `Quando aconteceu: ${e.titulo}?`, verso: `${ano(e.a)} — ${e.descricao}` },
    { frente: `O que marcou o ano de ${ano(e.a)}${e.escopo === 'brasil' ? ' no Brasil' : ''}?`, verso: `${e.titulo}. ${e.descricao}` }
  ])),
  ...Object.entries(Object.groupBy(formulas, (f) => f.disciplina)).map(([d, lista]) =>
    baralho(`der-formulas-${d}`, 'Formulário', d, lista.map((f) => ({ frente: `${f.nome} (${f.grupo})`, verso: `${f.expressao}${f.explicacao ? ` — ${f.explicacao}` : ''}` })))),
  baralho('der-repertorio', 'Repertório para a redação', 'redacao', repertorio.map((r) => ({ frente: r.titulo, verso: `${r.texto}${r.uso ? ` Como usar: ${r.uso}` : ''}` }))),
  baralho('der-temas-oficiais', 'Temas oficiais da redação do Enem', 'redacao', TEMAS_OFICIAIS.map((t) => ({
    frente: `Tema da redação do Enem ${t.ano}${t.aplicacao && t.aplicacao !== 'Aplicação regular' ? ` (${t.aplicacao.toLowerCase()})` : ''}`, verso: t.titulo
  }))),
  baralho('der-ufs', 'Estados, capitais e regiões do Brasil', 'geografia', UFS.flatMap(([uf, sigla, capital, regiao]) => [
    { frente: `Capital de ${uf} (${sigla})`, verso: `${capital} — Região ${regiao}.` },
    { frente: `${capital} é capital de qual unidade da federação?`, verso: `${uf} (${sigla}), Região ${regiao}.` }
  ]))
].filter((b) => b.cartoes.length);
