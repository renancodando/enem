// Abre cada laboratório no navegador, mexe nos controles até o máximo e procura erro, leitura quebrada e vazamento horizontal. RNCWEB
import { preview } from 'vite';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const { LABORATORIOS } = await import('../src/laboratorios/registro.js');
const servidor = await preview({ preview: { port: 4182, strictPort: true }, logLevel: 'silent' });
const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 360, height: 800 } });
const erros = [];
pagina.on('pageerror', (e) => erros.push(`${pagina.url()} ${e.message}`));
pagina.on('console', (m) => m.type() === 'error' && erros.push(`${pagina.url()} ${m.text()}`));
const leituras = () => pagina.evaluate(() => [...document.querySelectorAll('[data-leitura]')].map((e) => e.textContent));

for (const l of LABORATORIOS) {
  await pagina.goto(`http://localhost:4182/#/laboratorios/${l.id}`);
  await pagina.waitForSelector('.lab canvas', { timeout: 8000 }).catch(() => erros.push(`${l.id}: sem canvas`));
  await pagina.waitForTimeout(200);
  const r = await leituras();
  if (r.some((t) => /NaN|undefined|Infinity/.test(t))) erros.push(`${l.id}: ${r.join(' | ')}`);
  for (const limite of ['max', 'min']) {
    for (const c of await pagina.$$('.lab input[type=range]')) await c.evaluate((e, k) => { e.value = e[k]; e.dispatchEvent(new Event('input', { bubbles: true })); }, limite);
    await pagina.waitForTimeout(60);
    const r2 = await leituras();
    if (r2.some((t) => /NaN|undefined/.test(t))) erros.push(`${l.id} (${limite}): ${r2.join(' | ')}`);
  }
  const largura = await pagina.evaluate(() => document.documentElement.scrollWidth);
  if (largura > 360) erros.push(`${l.id}: vazamento horizontal (${largura}px)`);
}
console.log(`${LABORATORIOS.length} laboratórios verificados.`);
console.log(erros.length ? erros.join('\n') : 'Nenhum problema encontrado.');
await navegador.close();
await servidor.close();
process.exit(erros.length ? 1 : 0);
