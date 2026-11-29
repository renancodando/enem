// Índice de busca fora da thread principal: monta uma vez, responde consultas rápidas. RNCWEB
import { INDICE } from '../conteudo/indice.gerado.js';
import { TOPICOS } from '../conteudo/topicos.js';
import { DISCIPLINAS, nomeDisciplina } from '../conteudo/catalogo.js';
import { carregarQuestoes } from '../conteudo/carregar.js';
import { textoPuro } from '../nucleo/marcacao.js';
import { MAPAS_INDICE } from '../conteudo/indice-mapas.gerado.js';

const normalizar = (t) => String(t ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const PAGINAS = [
  ['Início', '#/', 'painel inicio'], ['Trilhas', '#/trilhas', 'areas matriz topicos'], ['Aulas', '#/aulas', 'aulas conteudo'], ['Banco de questões', '#/questoes', 'exercicios questoes'],
  ['Simulados', '#/simulados', 'prova cronometro'], ['Redação', '#/redacao', 'redacao texto dissertativo'], ['Escrever redação', '#/redacao/escrever', 'editor redacao'],
  ['Temas de redação', '#/redacao/temas', 'temas propostas'], ['Repertório sociocultural', '#/redacao/repertorio', 'repertorio citacoes'], ['Provas anteriores', '#/provas', 'inep gabarito edicoes'],
  ['Plano de estudos', '#/plano', 'cronograma agenda'], ['Revisão espaçada', '#/revisao', 'revisar memoria'], ['Minha Jornada / estatísticas', '#/jornada', 'estatisticas progresso desempenho'],
  ['Flashcards', '#/flashcards', 'cartoes memoria'], ['Mapas mentais', '#/mapas', 'mapa mental'], ['Caderno de erros', '#/erros', 'erros revisar'],
  ['Tabela periódica', '#/materiais/tabela-periodica', 'quimica elementos'], ['Calculadora científica', '#/materiais/calculadora', 'conta calculo'],
  ['Construtor de gráficos', '#/materiais/graficos', 'funcao plotar'], ['Formulário', '#/materiais/formulario', 'formulas'], ['Glossário', '#/materiais/glossario', 'termos definicoes'],
  ['Linha do tempo', '#/materiais/linha-do-tempo', 'historia datas'], ['Mapa do Brasil', '#/materiais/mapa-brasil', 'estados capitais geografia'], ['Anotações', '#/materiais/anotacoes', 'notas'],
  ['Pomodoro e modo foco', '#/materiais/pomodoro', 'concentracao timer'], ['Laboratórios virtuais', '#/laboratorios', 'simuladores experimentos'], ['Configurações e backup', '#/configuracoes', 'backup offline acessibilidade'],
  ['Diagnóstico inicial', '#/diagnostico', 'nivel teste']
];

let documentos = null;
let questoesCarregadas = false;

async function montarIndice() {
  const docs = PAGINAS.map(([titulo, link, extra]) => ({ tipo: 'Página', titulo, link, texto: extra }));
  for (const a of INDICE.aulas) docs.push({ tipo: 'Aula', titulo: a.titulo, link: `#/aula/${a.id}`, texto: `${a.resumoCurto} ${nomeDisciplina(a.disciplina)}`, sub: nomeDisciplina(a.disciplina) });
  for (const [disc, lista] of Object.entries(TOPICOS)) for (const t of lista) docs.push({ tipo: 'Assunto', titulo: t.nome, link: `#/trilhas/${DISCIPLINAS[disc].area}?disciplina=${disc}`, texto: nomeDisciplina(disc), sub: nomeDisciplina(disc) });
  for (const m of MAPAS_INDICE) docs.push({ tipo: 'Mapa mental', titulo: m.titulo, link: `#/mapas/${m.id}`, texto: nomeDisciplina(m.disciplina), sub: nomeDisciplina(m.disciplina) });
  const [{ default: glossario }, { TEMAS }] = await Promise.all([import('../conteudo/glossario.js'), import('../conteudo/redacao/temas.js')]);
  for (const g of glossario) docs.push({ tipo: 'Glossário', titulo: g.termo, link: `#/materiais/glossario?termo=${encodeURIComponent(g.termo)}`, texto: g.definicao, sub: nomeDisciplina(g.disciplina) });
  for (const t of TEMAS) docs.push({ tipo: 'Tema de redação', titulo: t.titulo, link: `#/redacao/escrever?tema=${t.id}`, texto: t.oficial ? `enem ${t.ano} oficial` : 'autoral', sub: t.oficial ? `Enem ${t.ano}` : 'Autoral' });
  for (const d of docs) { d._t = normalizar(d.titulo); d._x = normalizar(d.texto); }
  documentos = docs;
}

async function incluirQuestoes() {
  if (questoesCarregadas) return;
  questoesCarregadas = true;
  for (const q of await carregarQuestoes()) {
    const enunciado = textoPuro(q.enunciado);
    documentos.push({ tipo: 'Questão', titulo: `${q.id.toUpperCase()} — ${enunciado.slice(0, 80)}…`, link: `#/questoes/${q.id}`, texto: enunciado, sub: nomeDisciplina(q.disciplina), _t: normalizar(q.id), _x: normalizar(enunciado) });
  }
}

function buscar(consulta) {
  const termos = normalizar(consulta).split(/\s+/).filter((t) => t.length > 1);
  if (!termos.length) return [];
  const resultados = [];
  for (const d of documentos) {
    let pontos = 0;
    for (const t of termos) {
      if (d._t.startsWith(t)) pontos += 6;
      else if (d._t.includes(` ${t}`)) pontos += 4;
      else if (d._t.includes(t)) pontos += 3;
      else if (d._x.includes(t)) pontos += 1;
      else { pontos = 0; break; }
    }
    if (pontos) resultados.push({ ...d, pontos: pontos + (d.tipo === 'Aula' ? 1.5 : d.tipo === 'Página' ? 1 : 0) });
  }
  return resultados.sort((a, b) => b.pontos - a.pontos).slice(0, 40).map(({ tipo, titulo, link, sub }) => ({ tipo, titulo, link, sub }));
}

self.addEventListener('message', async ({ data }) => {
  if (!documentos) await montarIndice();
  if (data.comQuestoes) await incluirQuestoes();
  self.postMessage({ id: data.id, resultados: buscar(data.consulta) });
});
