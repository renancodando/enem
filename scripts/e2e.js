// Testes ponta a ponta no navegador real: fluxos de estudo, persistência, responsividade e acessibilidade. RNCWEB
// Uso: npm run build && npm run e2e
import { preview } from 'vite';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { carregarPlaywright } from './playwright.js';

const { chromium } = await carregarPlaywright();
const servidor = await preview({ preview: { port: 4179, strictPort: true }, logLevel: 'silent' });
const BASE = 'http://localhost:4179/';
const axe = await readFile(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

const resultados = [];
const testar = async (nome, fn) => {
  const inicio = Date.now();
  try {
    await fn();
    resultados.push({ nome, ok: true, ms: Date.now() - inicio });
    console.log(`✔ ${nome}`);
  } catch (erro) {
    resultados.push({ nome, ok: false, erro: erro.message });
    console.log(`✘ ${nome}\n   ${erro.message.split('\n')[0]}`);
  }
};
const afirmar = (cond, msg) => { if (!cond) throw new Error(msg); };

const navegador = await chromium.launch();
const contexto = await navegador.newContext({ viewport: { width: 1366, height: 860 }, acceptDownloads: true });
const pagina = await contexto.newPage();
const errosConsole = [];
pagina.on('pageerror', (e) => errosConsole.push(e.message));
pagina.on('console', (m) => { if (m.type() === 'error' && !/favicon|service worker/i.test(m.text())) errosConsole.push(m.text()); });
const ir = async (rota, espera = 500) => { await pagina.evaluate((r) => { location.hash = `#/${r}`; }, rota); await pagina.waitForTimeout(espera); };

await pagina.goto(BASE, { waitUntil: 'networkidle' });

await testar('Início mostra números reais do conteúdo e plano gerado', async () => {
  const totais = await pagina.$$eval('.faixa-celula strong', (els) => els.map((e) => Number(e.dataset.contar)));
  afirmar(totais.length === 5 && totais.every((n) => n > 0), `totais inválidos: ${totais}`);
  afirmar(await pagina.locator('.linha-plano li').count() > 0, 'plano vazio');
  afirmar((await pagina.textContent('[data-valor="xp"]')).includes('0 XP'), 'XP deveria começar em zero');
});

await testar('Responder questão certa e errada atualiza histórico e caderno de erros', async () => {
  await ir('questoes/mt-001', 900);
  await pagina.locator('.banco-detalhe label[for="mt-001-1"]').click();
  await pagina.locator('.banco-detalhe [data-acao="responder"]').click();
  await pagina.waitForSelector('.veredito[data-acertou="true"]');
  await ir('questoes/mt-002', 900);
  await pagina.locator('.banco-detalhe label[for="mt-002-0"]').click();
  await pagina.locator('.banco-detalhe [data-acao="responder"]').click();
  await pagina.waitForSelector('.veredito[data-acertou="false"]');
  await pagina.waitForTimeout(800);
  await pagina.reload({ waitUntil: 'networkidle' });
  await ir('erros', 800);
  afirmar(await pagina.locator('[data-item="mt-002"]').count() === 1, 'mt-002 deveria estar no caderno de erros');
  afirmar(await pagina.locator('[data-item="mt-001"]').count() === 0, 'mt-001 não deveria estar no caderno');
  const xp = await pagina.textContent('[data-valor="xp"]');
  afirmar(xp.startsWith('13'), `XP esperado 13 (10 + 3), veio ${xp}`);
});

await testar('Concluir aula agenda revisões de 1, 7 e 30 dias', async () => {
  await ir('aula/mt-porcentagem', 900);
  await pagina.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await pagina.locator('[data-acao="concluir"]').click();
  // a confirmação só aparece se poucas seções foram vistas; espera o que acontecer primeiro
  await pagina.waitForSelector('dialog.dialogo button[value="sim"], [data-acao="concluir"][disabled]');
  const confirmar = pagina.locator('dialog.dialogo button[value="sim"]');
  if (await confirmar.count()) await confirmar.click();
  await pagina.waitForSelector('[data-acao="concluir"][disabled]');
  await ir('revisao', 800);
  const proximas = await pagina.locator('.kpi').nth(2).locator('strong').textContent();
  afirmar(Number(proximas) >= 2, `revisões futuras esperadas ≥ 2, veio ${proximas}`);
});

await testar('Simulado: responder, sair, retomar e finalizar com correção', async () => {
  await ir('simulados', 700);
  await pagina.locator('[data-acao="novo"][data-tipo="disciplina"]').click();
  await pagina.selectOption('dialog select[name="disciplina"]', 'matematica');
  await pagina.fill('dialog input[name="quantidade"]', '5');
  await pagina.locator('dialog button[value="s"]').click();
  await pagina.waitForSelector('.barra-simulado');
  await pagina.locator('.alternativa label').first().click();
  await pagina.locator('[data-acao="proxima"]').click();
  await pagina.locator('.alternativa label').nth(2).click();
  await pagina.locator('[data-acao="sair"]').click();
  await pagina.waitForTimeout(800);
  const andamento = await pagina.textContent('.linha-item');
  afirmar(andamento.includes('2/5'), `esperado 2/5 respondidas, veio: ${andamento}`);
  await pagina.locator('.linha-item a.botao-primario').click();
  await pagina.waitForSelector('.barra-simulado');
  await pagina.locator('[data-acao="finalizar"]').click();
  await pagina.locator('dialog button[value="sim"]').click();
  await pagina.waitForSelector('text=Correção');
  afirmar(await pagina.locator('.kpi').first().textContent().then((t) => t.includes('/5')), 'resultado sem acertos/5');
});

await testar('Listas: uma lista de assunto abre um simulado só com questões daquele assunto', async () => {
  await ir('listas', 600);
  const botao = pagina.locator('[data-acao="lista"][data-topico="hi-guerra-fria"]').first();
  await botao.click();
  await pagina.waitForSelector('.barra-simulado');
  const etiquetas = await pagina.locator('.questao-meta').first().textContent();
  afirmar(/Guerra Fria/.test(etiquetas), `questão fora do assunto: ${etiquetas}`);
  await pagina.locator('[data-acao="sair"]').click();
  await pagina.waitForTimeout(500);
});

await testar('Redação: rascunho salvo automaticamente sobrevive a recarregar', async () => {
  await ir('redacao/escrever?tema=au-evasao', 900);
  const texto = 'A evasão escolar no ensino médio é um desafio persistente no Brasil, que exige políticas públicas consistentes.';
  await pagina.fill('#texto-redacao', texto);
  await pagina.waitForTimeout(1500);
  await pagina.reload({ waitUntil: 'networkidle' });
  await pagina.waitForTimeout(800);
  afirmar((await pagina.inputValue('#texto-redacao')) === texto, 'rascunho não foi restaurado');
});

await testar('Flashcards: sessão registra revisão com repetição espaçada', async () => {
  await ir('flashcards/matematica', 1200);
  await pagina.locator('[data-mostrar]').click();
  await pagina.locator('[data-q="4"]').click();
  await pagina.waitForTimeout(400);
  const estudados = await pagina.evaluate(() => new Promise((ok) => {
    const req = indexedDB.open('enem-uniao');
    req.onsuccess = () => { const c = req.result.transaction('cartoes').objectStore('cartoes').count(); c.onsuccess = () => ok(c.result); };
  }));
  afirmar(estudados === 1, `esperado 1 cartão com estado, veio ${estudados}`);
});

await testar('Backup exporta todo o histórico em JSON válido', async () => {
  await ir('configuracoes', 900);
  const [download] = await Promise.all([pagina.waitForEvent('download'), pagina.locator('[data-acao="exportar"]').click()]);
  const json = JSON.parse(await readFile(await download.path(), 'utf8'));
  afirmar(json.formato === 'enem-uniao-backup', 'formato errado');
  afirmar(json.dados.tentativas.length >= 2 && json.dados.simulados.length === 2, 'backup incompleto');
});

await testar('Busca global (Ctrl+K) encontra aulas pelo worker', async () => {
  await ir('', 600);
  await pagina.keyboard.press('Control+k');
  await pagina.fill('dialog.paleta input', 'porcentagem');
  await pagina.waitForSelector('.paleta-lista a');
  const primeiro = await pagina.textContent('.paleta-lista li:first-child');
  afirmar(/porcentagem/i.test(primeiro), `primeiro resultado inesperado: ${primeiro}`);
  await pagina.keyboard.press('Escape');
});

await testar('Minha Jornada reflete as atividades reais', async () => {
  await ir('jornada', 1200);
  const questoes = await pagina.locator('.kpi').nth(2).locator('strong').textContent();
  afirmar(Number(questoes) >= 4, `esperado ≥ 4 questões (2 do banco + 2 respondidas no simulado), veio ${questoes}`);
});

await testar('Nenhum erro de JavaScript durante os fluxos', async () => {
  afirmar(!errosConsole.length, errosConsole.join(' | '));
});

const ROTAS = ['', 'trilhas', 'trilhas/natureza', 'aulas', 'aula/fi-eletrodinamica', 'questoes', 'simulados', 'redacao', 'redacao/escrever', 'provas', 'plano', 'revisao', 'jornada', 'flashcards', 'mapas/mapa-ecologia', 'mapas/mapa-aula-fi-optica', 'listas', 'laboratorios/refracao', 'aula/hi-guerra-fria', 'erros', 'materiais/tabela-periodica', 'materiais/calculadora', 'laboratorios/circuito', 'configuracoes'];
const TELAS = [[320, 568], [360, 740], [375, 812], [414, 896], [568, 320], [812, 375], [768, 1024], [1024, 768], [1280, 800], [1440, 900], [1920, 1080], [2560, 1440], [3840, 2160]];

await testar(`Responsividade: ${ROTAS.length} rotas × ${TELAS.length} telas sem vazamento horizontal`, async () => {
  const falhas = [];
  for (const [w, h] of TELAS) {
    await pagina.setViewportSize({ width: w, height: h });
    for (const r of ROTAS) {
      await ir(r, 350);
      const sobra = await pagina.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (sobra > 0) falhas.push(`${w}×${h} #/${r}: +${sobra}px`);
    }
  }
  afirmar(!falhas.length, falhas.join('; '));
});

await testar('Acessibilidade (axe-core, WCAG 2.2 A/AA): sem violações graves ou críticas', async () => {
  await pagina.setViewportSize({ width: 1366, height: 860 });
  const falhas = [];
  for (const r of ROTAS) {
    await ir(r, 500);
    await pagina.addScriptTag({ content: axe });
    const v = await pagina.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] })).violations
      .filter((x) => ['serious', 'critical'].includes(x.impact)).map((x) => `${x.id} (${x.nodes.length}: ${x.nodes[0].target.join(' ')})`));
    if (v.length) falhas.push(`#/${r}: ${v.join(', ')}`);
  }
  afirmar(!falhas.length, falhas.join(' | '));
});

await navegador.close();
await new Promise((ok) => servidor.httpServer.close(ok));
const falhas = resultados.filter((r) => !r.ok);
console.log(`\n${resultados.length - falhas.length}/${resultados.length} testes ponta a ponta passaram.`);
process.exit(falhas.length ? 1 : 0);
