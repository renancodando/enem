import { emitir } from './eventos.js';
import { movimentoReduzido } from './preferencias.js';

// cada rota carrega o módulo da página só quando alguém visita — divisão de código por página
const ROTAS = [
  ['', 'inicio', () => import('../paginas/inicio.js'), 'Início'],
  ['trilhas', 'trilhas', () => import('../paginas/trilhas.js'), 'Trilhas'],
  ['trilhas/:area', 'trilhas', () => import('../paginas/trilhas.js'), 'Trilhas'],
  ['aulas', 'aulas', () => import('../paginas/aulas.js'), 'Aulas'],
  ['aula/:id', 'aulas', () => import('../paginas/aula.js'), 'Aula'],
  ['questoes', 'questoes', () => import('../paginas/questoes.js'), 'Questões'],
  ['questoes/:id', 'questoes', () => import('../paginas/questoes.js'), 'Questão'],
  ['simulados', 'simulados', () => import('../paginas/simulados.js'), 'Simulados'],
  ['listas', 'simulados', () => import('../paginas/listas.js'), 'Listas de Exercícios'],
  ['simulados/:id', 'simulados', () => import('../paginas/simulado-execucao.js'), 'Simulado'],
  ['redacao', 'redacao', () => import('../paginas/redacao.js'), 'Redação'],
  ['redacao/:aba', 'redacao', () => import('../paginas/redacao.js'), 'Redação'],
  ['redacao/:aba/:id', 'redacao', () => import('../paginas/redacao.js'), 'Redação'],
  ['provas', 'provas', () => import('../paginas/provas.js'), 'Provas Anteriores'],
  ['plano', 'plano', () => import('../paginas/plano.js'), 'Plano de Estudos'],
  ['revisao', 'revisao', () => import('../paginas/revisao.js'), 'Revisão Espaçada'],
  ['jornada', 'jornada', () => import('../paginas/jornada.js'), 'Minha Jornada'],
  ['flashcards', 'flashcards', () => import('../paginas/flashcards.js'), 'Flashcards'],
  ['flashcards/:baralho', 'flashcards', () => import('../paginas/flashcards.js'), 'Flashcards'],
  ['mapas', 'mapas', () => import('../paginas/mapas.js'), 'Mapas Mentais'],
  ['mapas/:id', 'mapas', () => import('../paginas/mapas.js'), 'Mapa Mental'],
  ['erros', 'erros', () => import('../paginas/erros.js'), 'Caderno de Erros'],
  ['materiais', 'materiais', () => import('../paginas/materiais.js'), 'Materiais Extras'],
  ['materiais/:ferramenta', 'materiais', () => import('../paginas/materiais.js'), 'Materiais Extras'],
  ['laboratorios', 'materiais', () => import('../paginas/laboratorios.js'), 'Laboratórios'],
  ['laboratorios/:id', 'materiais', () => import('../paginas/laboratorios.js'), 'Laboratório'],
  ['configuracoes', 'configuracoes', () => import('../paginas/configuracoes.js'), 'Configurações'],
  ['diagnostico', 'plano', () => import('../paginas/diagnostico.js'), 'Diagnóstico']
].map(([padrao, secao, carregar, titulo]) => ({
  partes: padrao ? padrao.split('/') : [],
  secao, carregar, titulo
}));

let limpezaAtual = null;
let navegacaoId = 0;
let alvoConteudo;

export function lerHash() {
  const bruto = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
  const [caminho, busca = ''] = bruto.split('?');
  return { caminho: caminho.replace(/\/$/, ''), consulta: new URLSearchParams(busca) };
}

function casar(caminho) {
  const segmentos = caminho ? caminho.split('/') : [];
  for (const rota of ROTAS) {
    if (rota.partes.length !== segmentos.length) continue;
    const params = {};
    const ok = rota.partes.every((p, i) => (p.startsWith(':') ? ((params[p.slice(1)] = segmentos[i]), true) : p === segmentos[i]));
    if (ok) return { rota, params };
  }
  return null;
}

export const navegar = (caminho) => { location.hash = `#/${caminho.replace(/^[#/]+/, '')}`; };

async function trocar() {
  const id = ++navegacaoId;
  const { caminho, consulta } = lerHash();
  const achado = casar(caminho);
  if (limpezaAtual) {
    try { limpezaAtual(); } catch (e) { console.error(e); }
    limpezaAtual = null;
  }
  if (!achado) {
    alvoConteudo.innerHTML = `<section class="pagina vazio"><strong>Página não encontrada</strong><p>O endereço <code>${caminho.replace(/[<>&"]/g, '')}</code> não existe.</p><a class="botao botao-primario" href="#/">Voltar ao início</a></section>`;
    emitir('rota:mudou', { secao: '' });
    return;
  }
  const { rota, params } = achado;
  emitir('rota:mudou', { secao: rota.secao, caminho });
  document.title = `${rota.titulo} · ENEM União`;
  const lento = setTimeout(() => { if (id === navegacaoId) alvoConteudo.innerHTML = '<div class="carregando" aria-label="Carregando"></div>'; }, 120);
  let modulo;
  try {
    modulo = await rota.carregar();
  } catch (erro) {
    clearTimeout(lento);
    if (id !== navegacaoId) return;
    console.error(erro);
    alvoConteudo.innerHTML = `<section class="pagina vazio"><strong>Não deu pra carregar esta página.</strong><p>${navigator.onLine ? 'Tente recarregar.' : 'Você está offline e esta parte ainda não foi salva no aparelho.'}</p><button class="botao botao-primario" onclick="location.reload()">Recarregar</button></section>`;
    return;
  }
  clearTimeout(lento);
  if (id !== navegacaoId) return;

  const montar = async () => {
    alvoConteudo.innerHTML = '';
    const resultado = await modulo.default(alvoConteudo, { params, consulta, caminho });
    if (id === navegacaoId) limpezaAtual = typeof resultado === 'function' ? resultado : null;
    else if (typeof resultado === 'function') resultado();
  };
  const mesmaPagina = alvoConteudo.dataset.rota === rota.secao + rota.partes.join('/');
  alvoConteudo.dataset.rota = rota.secao + rota.partes.join('/');
  try {
    if (document.startViewTransition && !movimentoReduzido() && !mesmaPagina && !document.hidden) {
      await document.startViewTransition(montar).updateCallbackDone;
    } else {
      await montar();
    }
  } catch (erro) {
    console.error(erro);
    alvoConteudo.innerHTML = `<section class="pagina vazio"><strong>Algo quebrou ao montar esta página.</strong><p>${String(erro.message ?? erro).replace(/[<>&"]/g, '')}</p><a class="botao" href="#/">Ir para o início</a></section>`;
  }
  if (!mesmaPagina && !consulta.has('secao')) {
    scrollTo({ top: 0, behavior: 'instant' });
    alvoConteudo.focus({ preventScroll: true });
  }
}

export function iniciarRoteador(alvo) {
  alvoConteudo = alvo;
  addEventListener('hashchange', trocar);
  return trocar();
}

export const prefetchRota = (caminho) => casar(caminho)?.rota.carregar().catch(() => {});
// RNCWEB
