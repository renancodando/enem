// Gera src/conteudo/indice.gerado.js a partir do conteúdo real — os números da interface saem daqui, nunca digitados à mão. RNCWEB
import { readdir, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pastaConteudo = path.join(raiz, 'src/conteudo');

async function importarPasta(sub) {
  const pasta = path.join(pastaConteudo, sub);
  const arquivos = (await readdir(pasta).catch(() => [])).filter((a) => a.endsWith('.js')).sort();
  const saida = [];
  for (const arquivo of arquivos) {
    const url = pathToFileURL(path.join(pasta, arquivo)).href + `?t=${Date.now()}`;
    const modulo = await import(url);
    saida.push({ nome: arquivo.replace(/\.js$/, ''), dados: modulo.default ?? [] });
  }
  return saida;
}

async function importarArquivo(rel, exportacao = 'default') {
  const url = pathToFileURL(path.join(pastaConteudo, rel)).href + `?t=${Date.now()}`;
  try {
    return (await import(url))[exportacao];
  } catch (e) {
    if (e.code === 'ERR_MODULE_NOT_FOUND') return undefined;
    throw e;
  }
}

export async function gerarIndice() {
  const pacotesAulas = await importarPasta('aulas');
  const pacotesQuestoes = await importarPasta('questoes');
  const pacotesMapas = (await importarPasta('mapas')).filter((p) => p.nome !== 'derivados.gerado');
  const temas = (await importarArquivo('redacao/temas.js', 'TEMAS')) ?? [];
  const cartoesAvulsos = [...((await importarArquivo('flashcards.js')) ?? []), ...((await importarArquivo('flashcards-derivados.js')) ?? [])];
  const labs = (await importarArquivo('../laboratorios/registro.js', 'LABORATORIOS')) ?? [];

  const questoesPorTopico = {};
  const questoesPorDisciplina = {};
  const questoesPorArea = {};
  const questoesPorAula = {};
  const niveisPorTopico = {};
  const somarNivel = (topico, dif, n = 1) => { (niveisPorTopico[topico] ??= [0, 0, 0])[dif - 1] += n; };
  let totalQuestoes = 0;
  for (const { nome, dados } of pacotesQuestoes) {
    questoesPorDisciplina[nome] = dados.length;
    for (const q of dados) {
      totalQuestoes++;
      questoesPorTopico[q.topico] = (questoesPorTopico[q.topico] ?? 0) + 1;
      questoesPorArea[q.area] = (questoesPorArea[q.area] ?? 0) + 1;
      if (q.aula) questoesPorAula[q.aula] = (questoesPorAula[q.aula] ?? 0) + 1;
      somarNivel(q.topico, q.dificuldade);
    }
  }

  const { MODELOS, variacoesDoModelo } = await import(pathToFileURL(path.join(pastaConteudo, 'geradores/index.js')).href + `?t=${Date.now()}`);
  const geradasPorDisciplina = {};
  const geradasPorTopico = {};
  let totalGeradas = 0;
  for (const m of MODELOS) {
    const n = variacoesDoModelo(m).length;
    totalGeradas += n;
    geradasPorDisciplina[m.disciplina] = (geradasPorDisciplina[m.disciplina] ?? 0) + n;
    geradasPorTopico[m.topico] = (geradasPorTopico[m.topico] ?? 0) + n;
    somarNivel(m.topico, m.dificuldade, n);
  }

  const { questoesDeCartoes } = await import(pathToFileURL(path.join(pastaConteudo, 'geradores/cartoes.js')).href + `?t=${Date.now()}`);
  const deCartoes = questoesDeCartoes(pacotesAulas.flatMap((p) => p.dados));
  for (const q of deCartoes) {
    geradasPorDisciplina[q.disciplina] = (geradasPorDisciplina[q.disciplina] ?? 0) + 1;
    geradasPorTopico[q.topico] = (geradasPorTopico[q.topico] ?? 0) + 1;
    somarNivel(q.topico, q.dificuldade);
  }

  let totalCartoes = cartoesAvulsos.reduce((s, b) => s + (b.cartoes?.length ?? 0), 0);
  const aulas = [];
  for (const { nome, dados } of pacotesAulas) {
    for (const a of dados) {
      totalCartoes += (a.flashcards?.length ?? 0) + (a.formulas?.length ?? 0);
      aulas.push({
        id: a.id, titulo: a.titulo, tituloCurto: a.tituloCurto ?? a.titulo, area: a.area, disciplina: a.disciplina,
        arquivo: nome, topico: a.topico, ordem: a.ordem ?? 99, duracaoMin: a.duracaoMin, nivel: a.nivel,
        habilidades: a.habilidades ?? [], prerequisitos: a.prerequisitos ?? [], resumoCurto: a.resumoCurto ?? '',
        nFlashcards: a.flashcards?.length ?? 0, nFormulas: a.formulas?.length ?? 0, nQuestoes: questoesPorAula[a.id] ?? 0, revisao: a.revisao?.status ?? 'pendente',
        laboratorios: (a.secoes ?? []).filter((s) => s.laboratorio).map((s) => s.laboratorio)
      });
    }
  }
  aulas.sort((x, y) => x.area.localeCompare(y.area) || x.disciplina.localeCompare(y.disciplina) || x.ordem - y.ordem);

  const derivados = await gerarMapasDerivados(pacotesAulas.flatMap((p) => p.dados), pacotesMapas.flatMap((p) => p.dados));
  const mapas = [];
  for (const { nome, dados } of [...pacotesMapas, { nome: 'derivados.gerado', dados: derivados }]) {
    for (const m of dados) mapas.push({ id: m.id, titulo: m.titulo, disciplina: m.disciplina, area: m.area, arquivo: nome, derivado: !!m.derivado, nos: contarNos(m.raiz) });
  }

  const indice = {
    totais: {
      aulas: aulas.length,
      questoes: totalQuestoes,
      questoesGeradas: totalGeradas,
      questoesCartoes: deCartoes.length,
      modelosQuestoes: MODELOS.length,
      temasRedacao: temas.length,
      mapas: mapas.length,
      flashcards: totalCartoes,
      laboratorios: labs.length
    },
    aulas,
    questoesPorDisciplina,
    questoesPorTopico,
    questoesPorArea,
    geradasPorDisciplina,
    geradasPorTopico,
    niveisPorTopico,
    arquivosQuestoes: pacotesQuestoes.map((p) => p.nome)
  };
  // a lista de mapas mora num arquivo próprio: só a página de mapas e a busca precisam dela, e o índice principal vai em toda página
  const textoMapas = `// Arquivo gerado por scripts/gerar-indice.js — não edite à mão. RNCWEB\nexport const MAPAS_INDICE = ${JSON.stringify(mapas)};\n`;
  const destinoMapas = path.join(pastaConteudo, 'indice-mapas.gerado.js');
  if ((await readFile(destinoMapas, 'utf8').catch(() => '')) !== textoMapas) await writeFile(destinoMapas, textoMapas);
  const corpo = JSON.stringify(indice);
  const versao = createHash('sha1').update(corpo).digest('hex').slice(0, 10);
  const texto = `// Arquivo gerado por scripts/gerar-indice.js — não edite à mão. RNCWEB\nexport const INDICE = ${corpo};\nexport const VERSAO_CONTEUDO = '${versao}';\n`;
  const destino = path.join(pastaConteudo, 'indice.gerado.js');
  const anterior = await readFile(destino, 'utf8').catch(() => '');
  if (anterior !== texto) await writeFile(destino, texto);
  return indice;
}

// Mapas derivados das aulas: seções, termos em negrito, fórmulas e resumo viram nós. Disciplinas ganham um mapa-índice.
const limparMarcacao = (t) => t.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '$1/$2').replace(/[\^_]\{([^}]*)\}/g, '$1').replace(/√\{([^}]*)\}/g, '√$1').replace(/\*\*|\*/g, '').trim();
const no = (rotulo, filhos = [], nota) => ({ rotulo, ...(nota ? { nota } : {}), filhos });

async function gerarMapasDerivados(aulas, manuais) {
  const { TOPICOS } = await importarArquivo('topicos.js', 'TOPICOS').then((t) => ({ TOPICOS: t }));
  const { DISCIPLINAS } = await import(pathToFileURL(path.join(pastaConteudo, 'catalogo.js')).href);
  const comMapa = new Set(manuais.map((m) => m.aula).filter(Boolean));
  const mapas = [];
  for (const a of aulas) {
    if (comMapa.has(a.id)) continue;
    const secoes = (a.secoes ?? []).map((s) => {
      const termos = [...new Set([...s.texto.matchAll(/\*\*([^*\n]{2,42})\*\*/g)].map((m) => limparMarcacao(m[1])))].slice(0, 5);
      const subtitulos = [...s.texto.matchAll(/^#{2,3}\s+(.+)$/gm)].map((m) => limparMarcacao(m[1])).slice(0, 4);
      return no(limparMarcacao(s.titulo), [...subtitulos, ...termos].slice(0, 6).map((r) => no(r)));
    });
    const extras = [];
    if (a.formulas?.length) extras.push(no('Fórmulas', a.formulas.map((f) => no(f.nome, [], limparMarcacao(f.expressao)))));
    if (a.resumo?.length) extras.push(no('Para lembrar', a.resumo.map((r) => no(limparMarcacao(r)))));
    mapas.push({ id: `mapa-aula-${a.id}`, titulo: a.tituloCurto ?? a.titulo, disciplina: a.disciplina, area: a.area, aula: a.id, derivado: true, raiz: no(a.tituloCurto ?? a.titulo, [...secoes, ...extras], a.resumoCurto) });
  }
  for (const [d, topicos] of Object.entries(TOPICOS)) {
    const daDisc = aulas.filter((a) => a.disciplina === d);
    if (!daDisc.length) continue;
    mapas.push({
      id: `mapa-disciplina-${d}`, titulo: `${DISCIPLINAS[d].nome}: visão geral`, disciplina: d, area: DISCIPLINAS[d].area, derivado: true,
      raiz: no(DISCIPLINAS[d].nome, topicos.map((t) => {
        const aula = daDisc.find((a) => a.topico === t.id);
        return no(t.nome, (aula?.secoes ?? []).map((s) => no(limparMarcacao(s.titulo))), aula?.resumoCurto);
      }))
    });
  }
  const texto = `// Gerado por scripts/gerar-indice.js a partir das aulas — não edite à mão. RNCWEB\nexport default ${JSON.stringify(mapas)};\n`;
  const destino = path.join(pastaConteudo, 'mapas/derivados.gerado.js');
  if ((await readFile(destino, 'utf8').catch(() => '')) !== texto) await writeFile(destino, texto);
  return mapas;
}

function contarNos(no) {
  return 1 + (no.filhos ?? []).reduce((s, f) => s + contarNos(f), 0);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const i = await gerarIndice();
  console.log('Índice gerado:', i.totais);
}
