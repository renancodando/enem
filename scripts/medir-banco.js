// Mede o tempo até o banco de questões ficar pronto com CPU 4× mais lenta e a maior tarefa longa. RNCWEB
import { preview } from 'vite';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const s = await preview({ preview: { port: 4181, strictPort: true }, logLevel: 'silent' });
const b = await chromium.launch();
const p = await b.newPage();
await (await p.context().newCDPSession(p)).send('Emulation.setCPUThrottlingRate', { rate: 4 });
await p.goto('http://localhost:4181/#/inicio'); await p.waitForTimeout(1500);
await p.evaluate(() => { window.__lt = []; new PerformanceObserver((o) => window.__lt.push(...o.getEntries().map((e) => e.duration))).observe({ type: 'longtask' }); });
const t0 = Date.now();
await p.evaluate(() => { location.hash = '#/questoes'; });
await p.waitForFunction(() => /de \d/.test(document.querySelector('[data-contagem]')?.textContent ?? ''), null, { timeout: 60000 });
console.log('banco pronto em', Date.now() - t0, 'ms (CPU 4×);', await p.textContent('[data-contagem]'));
console.log('maiores tarefas longas (ms):', (await p.evaluate(() => window.__lt)).sort((a, b) => b - a).slice(0, 4).map(Math.round));
const t1 = Date.now(); await p.selectOption('[data-filtro="origem"]', 'geradas'); await p.waitForTimeout(30); console.log('filtro de origem:', Date.now() - t1, 'ms');
await b.close(); await s.close();
