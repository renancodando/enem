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
  const pacotesMapas = await importarPasta('mapas');
  const temas = (await importarArquivo('redacao/temas.js', 'TEMAS')) ?? [];
  const cartoesAvulsos = (await importarArquivo('flashcards.js')) ?? [];
  const labs = (await importarArquivo('../laboratorios/registro.js', 'LABORATORIOS')) ?? [];

  const questoesPorTopico = {};
  const questoesPorDisciplina = {};
  const questoesPorArea = {};
  const questoesPorAula = {};
  let totalQuestoes = 0;
  for (const { nome, dados } of pacotesQuestoes) {
    questoesPorDisciplina[nome] = dados.length;
    for (const q of dados) {
      totalQuestoes++;
      questoesPorTopico[q.topico] = (questoesPorTopico[q.topico] ?? 0) + 1;
      questoesPorArea[q.area] = (questoesPorArea[q.area] ?? 0) + 1;
      if (q.aula) questoesPorAula[q.aula] = (questoesPorAula[q.aula] ?? 0) + 1;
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
  }

  let totalCartoes = cartoesAvulsos.reduce((s, b) => s + (b.cartoes?.length ?? 0), 0);
  const aulas = [];
  for (const { nome, dados } of pacotesAulas) {
    for (const a of dados) {
      totalCartoes += a.flashcards?.length ?? 0;
      aulas.push({
        id: a.id, titulo: a.titulo, tituloCurto: a.tituloCurto ?? a.titulo, area: a.area, disciplina: a.disciplina,
        arquivo: nome, topico: a.topico, ordem: a.ordem ?? 99, duracaoMin: a.duracaoMin, nivel: a.nivel,
        habilidades: a.habilidades ?? [], prerequisitos: a.prerequisitos ?? [], resumoCurto: a.resumoCurto ?? '',
        nFlashcards: a.flashcards?.length ?? 0, nQuestoes: questoesPorAula[a.id] ?? 0, revisao: a.revisao?.status ?? 'pendente',
        laboratorios: (a.secoes ?? []).filter((s) => s.laboratorio).map((s) => s.laboratorio)
      });
    }
  }
  aulas.sort((x, y) => x.area.localeCompare(y.area) || x.disciplina.localeCompare(y.disciplina) || x.ordem - y.ordem);

  const mapas = [];
  for (const { dados } of pacotesMapas) for (const m of dados) mapas.push({ id: m.id, titulo: m.titulo, disciplina: m.disciplina, area: m.area, nos: contarNos(m.raiz) });

  const indice = {
    totais: {
      aulas: aulas.length,
      questoes: totalQuestoes,
      questoesGeradas: totalGeradas,
      modelosQuestoes: MODELOS.length,
      temasRedacao: temas.length,
      mapas: mapas.length,
      flashcards: totalCartoes,
      laboratorios: labs.length
    },
    aulas,
    mapas,
    questoesPorDisciplina,
    questoesPorTopico,
    questoesPorArea,
    geradasPorDisciplina,
    geradasPorTopico,
    arquivosQuestoes: pacotesQuestoes.map((p) => p.nome)
  };
  const corpo = JSON.stringify(indice);
  const versao = createHash('sha1').update(corpo).digest('hex').slice(0, 10);
  const texto = `// Arquivo gerado por scripts/gerar-indice.js — não edite à mão. RNCWEB\nexport const INDICE = ${corpo};\nexport const VERSAO_CONTEUDO = '${versao}';\n`;
  const destino = path.join(pastaConteudo, 'indice.gerado.js');
  const anterior = await readFile(destino, 'utf8').catch(() => '');
  if (anterior !== texto) await writeFile(destino, texto);
  return indice;
}

function contarNos(no) {
  return 1 + (no.filhos ?? []).reduce((s, f) => s + contarNos(f), 0);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const i = await gerarIndice();
  console.log('Índice gerado:', i.totais);
}
