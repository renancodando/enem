// Validação automática do conteúdo: estrutura das aulas, questões, gabaritos, referências e vínculos. RNCWEB
import { readdir } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pasta = (sub) => path.join(raiz, 'src/conteudo', sub);
const importar = async (arquivo) => (await import(pathToFileURL(arquivo).href + `?t=${Date.now()}`));
const listar = async (sub) => (await readdir(pasta(sub))).filter((a) => a.endsWith('.js')).map((a) => path.join(pasta(sub), a));

export async function validarConteudo() {
  const erros = [];
  const avisos = [];
  const { TOPICOS } = await importar(path.join(raiz, 'src/conteudo/topicos.js'));
  const { DISCIPLINAS, AREAS } = await importar(path.join(raiz, 'src/conteudo/catalogo.js'));
  const { MATRIZ } = await importar(path.join(raiz, 'src/conteudo/matriz.js'));
  const { LABORATORIOS } = await importar(path.join(raiz, 'src/laboratorios/registro.js'));
  const topicos = new Map(Object.entries(TOPICOS).flatMap(([d, l]) => l.map((t) => [t.id, d])));
  const habilidades = new Set(Object.values(MATRIZ).flat().flatMap((c) => c.habilidades.map((h) => h.id)));
  const labs = new Set(LABORATORIOS.map((l) => l.id));

  const aulas = [];
  for (const arq of await listar('aulas')) for (const a of (await importar(arq)).default) aulas.push({ ...a, _arq: path.basename(arq) });
  const idsAulas = new Set();
  for (const a of aulas) {
    const onde = `aula ${a.id}`;
    if (idsAulas.has(a.id)) erros.push(`${onde}: id duplicado`);
    idsAulas.add(a.id);
    for (const campo of ['titulo', 'tituloCurto', 'area', 'disciplina', 'topico', 'duracaoMin', 'nivel', 'resumoCurto']) if (!a[campo]) erros.push(`${onde}: campo “${campo}” ausente`);
    if (!DISCIPLINAS[a.disciplina]) erros.push(`${onde}: disciplina desconhecida ${a.disciplina}`);
    if (DISCIPLINAS[a.disciplina]?.area !== a.area) erros.push(`${onde}: área não bate com a disciplina`);
    if (topicos.get(a.topico) !== a.disciplina) erros.push(`${onde}: tópico ${a.topico} não pertence a ${a.disciplina}`);
    if (!a.secoes?.length || a.secoes.length < 2) erros.push(`${onde}: precisa de pelo menos 2 seções`);
    for (const s of a.secoes ?? []) {
      if (!s.titulo || !s.texto?.trim()) erros.push(`${onde}: seção sem título ou texto`);
      if (s.laboratorio && !labs.has(s.laboratorio)) erros.push(`${onde}: laboratório inexistente ${s.laboratorio}`);
      const abertos = (s.texto.match(/^:::\w+/gm) ?? []).length;
      const fechados = (s.texto.match(/^:::\s*$/gm) ?? []).length;
      if (abertos !== fechados) erros.push(`${onde}: blocos ::: desbalanceados na seção “${s.titulo}”`);
      if ((s.texto.match(/\[\[/g) ?? []).length !== (s.texto.match(/\]\]/g) ?? []).length) erros.push(`${onde}: fração [[ ]] desbalanceada em “${s.titulo}”`);
    }
    for (const h of a.habilidades ?? []) if (!habilidades.has(h)) erros.push(`${onde}: habilidade inexistente ${h}`);
    for (const [i, ex] of (a.exercicios ?? []).entries()) {
      if (!ex.pergunta || ex.resposta == null || !ex.explicacao) erros.push(`${onde}: exercício ${i + 1} incompleto`);
      if (ex.tipo === 'escolha' && (!ex.opcoes || ex.resposta >= ex.opcoes.length)) erros.push(`${onde}: exercício ${i + 1} com gabarito fora das opções`);
    }
    if (!a.resumo?.length) erros.push(`${onde}: sem resumo`);
    if (!a.flashcards?.length) avisos.push(`${onde}: sem flashcards`);
    if (!a.referencias?.length) erros.push(`${onde}: sem referências`);
    if (a.revisao?.status !== 'revisado') avisos.push(`${onde}: revisão técnica pendente (sinalizada na interface)`);
  }
  for (const a of aulas) for (const p of a.prerequisitos ?? []) if (!idsAulas.has(p)) avisos.push(`aula ${a.id}: pré-requisito ${p} ainda sem aula publicada`);

  const idsQuestoes = new Set();
  const enunciados = new Map();
  const validarQuestao = (q) => {
    const onde = `questão ${q.id}`;
    if (idsQuestoes.has(q.id)) erros.push(`${onde}: id duplicado`);
    idsQuestoes.add(q.id);
    if (!q.autoral) erros.push(`${onde}: toda questão do banco deve ser marcada como autoral`);
    if (!DISCIPLINAS[q.disciplina] || DISCIPLINAS[q.disciplina].area !== q.area) erros.push(`${onde}: área/disciplina inconsistentes`);
    if (topicos.get(q.topico) !== q.disciplina) erros.push(`${onde}: tópico ${q.topico} não pertence a ${q.disciplina}`);
    if (q.habilidade && !habilidades.has(q.habilidade)) erros.push(`${onde}: habilidade inexistente ${q.habilidade}`);
    if (q.habilidade && q.habilidade.split('-')[0] !== AREAS.find((x) => x.id === q.area)?.sigla) erros.push(`${onde}: habilidade de outra área`);
    if (![1, 2, 3].includes(q.dificuldade)) erros.push(`${onde}: dificuldade inválida`);
    if (q.alternativas?.length !== 5) erros.push(`${onde}: precisa de 5 alternativas`);
    if (new Set(q.alternativas).size !== q.alternativas?.length) erros.push(`${onde}: alternativas repetidas`);
    if (!(q.correta >= 0 && q.correta < 5)) erros.push(`${onde}: gabarito fora do intervalo`);
    if (!q.enunciado?.trim() || !q.resolucao?.trim()) erros.push(`${onde}: enunciado ou resolução vazios`);
    if (q.porQue?.length !== 5 || q.porQue.some((t) => !t?.trim())) erros.push(`${onde}: falta explicação por alternativa`);
    if (q.aula && !idsAulas.has(q.aula)) erros.push(`${onde}: aula vinculada inexistente ${q.aula}`);
    if (/NaN|undefined|Infinity|\[object/.test(`${q.enunciado} ${q.resolucao} ${q.alternativas?.join(' ')}`)) erros.push(`${onde}: valor numérico quebrado no texto`);
    const chave = q.enunciado?.replace(/\s+/g, ' ').trim();
    if (enunciados.has(chave)) erros.push(`${onde}: enunciado repetido de ${enunciados.get(chave)}`);
    enunciados.set(chave, q.id);
  };
  let totalQuestoes = 0;
  for (const arq of await listar('questoes')) for (const q of (await importar(arq)).default) { totalQuestoes++; validarQuestao(q); }

  // geradas: mesmas regras, mais a checagem de quantas precisaram de distrator de reserva (sinal de modelo fraco)
  const { MODELOS, variacoesDoModelo } = await importar(path.join(pasta('geradores'), 'index.js'));
  let totalGeradas = 0;
  const { questoesDeCartoes } = await importar(path.join(pasta('geradores'), 'cartoes.js'));
  const deCartoes = questoesDeCartoes(aulas);
  for (const q of deCartoes) validarQuestao(q);
  for (const m of MODELOS) {
    const vs = variacoesDoModelo(m);
    totalGeradas += vs.length;
    if (vs.length < 5) avisos.push(`modelo ${m.id}: só ${vs.length} variações distintas`);
    let reserva = 0;
    for (const q of vs) {
      validarQuestao(q);
      if (q.porQue.some((t) => t.startsWith('Não corresponde'))) reserva++;
    }
    if (reserva / vs.length > 0.4) avisos.push(`modelo ${m.id}: ${reserva} de ${vs.length} variações usam distrator de reserva`);
  }

  for (const arq of await listar('mapas')) {
    for (const m of (await importar(arq)).default) {
      if (!m.id || !m.titulo || !m.raiz?.rotulo) erros.push(`mapa ${m.id}: estrutura incompleta`);
      if (m.aula && !idsAulas.has(m.aula)) erros.push(`mapa ${m.id}: aula inexistente`);
      if (!DISCIPLINAS[m.disciplina]) erros.push(`mapa ${m.id}: disciplina inválida`);
    }
  }

  const { TEMAS } = await importar(path.join(pasta('redacao'), 'temas.js'));
  const idsTemas = new Set();
  for (const t of TEMAS) {
    if (idsTemas.has(t.id)) erros.push(`tema ${t.id}: id duplicado`);
    idsTemas.add(t.id);
    if (!t.oficial && (t.motivadores?.length ?? 0) < 2) erros.push(`tema ${t.id}: tema autoral precisa de pelo menos 2 textos motivadores`);
  }
  const { default: modelos } = await importar(path.join(pasta('redacao'), 'modelos.js'));
  for (const m of modelos) if (!idsTemas.has(m.temaId)) erros.push(`modelo ${m.id}: tema inexistente ${m.temaId}`);

  const baralhos = [...(await importar(path.join(raiz, 'src/conteudo/flashcards.js'))).default, ...(await importar(path.join(raiz, 'src/conteudo/flashcards-derivados.js'))).default];
  for (const b of baralhos) {
    if (!DISCIPLINAS[b.disciplina]) erros.push(`baralho ${b.id}: disciplina inválida`);
    for (const c of b.cartoes) if (!c.frente?.trim() || !c.verso?.trim()) erros.push(`baralho ${b.id}: cartão vazio`);
  }

  const urls = [...new Set(aulas.flatMap((a) => (a.referencias ?? []).map((r) => r.url).filter(Boolean)))];
  for (const u of urls) if (!/^https?:\/\//.test(u)) erros.push(`referência com URL inválida: ${u}`);

  return { erros, avisos, totais: { aulas: aulas.length, questoes: totalQuestoes, questoesGeradas: totalGeradas, questoesCartoes: deCartoes.length, modelos: MODELOS.length, temas: TEMAS.length, baralhos: baralhos.length } };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const { erros, avisos, totais } = await validarConteudo();
  console.log('Totais:', totais);
  if (process.argv.includes('--avisos')) for (const a of avisos) console.log('aviso:', a);
  else console.log(`${avisos.length} aviso(s) (use --avisos para listar)`);
  for (const e of erros) console.error('ERRO:', e);
  console.log(erros.length ? `${erros.length} erro(s) encontrado(s).` : 'Conteúdo válido.');
  process.exit(erros.length ? 1 : 0);
}
