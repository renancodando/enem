// Perfil de CPU de uma rota com CPU 4× mais lenta: lista as funções que mais consomem tempo. RNCWEB
// uso: node scripts/perfilar.js jornada
import { preview } from 'vite';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const rota = process.argv[2] ?? '';
const s = await preview({ build: { outDir: process.env.SAIDA ?? 'dist' }, preview: { port: 4184, strictPort: true }, logLevel: 'silent' });
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 412, height: 823 } });
const cdp = await p.context().newCDPSession(p);
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
await cdp.send('Profiler.enable');
await cdp.send('Profiler.setSamplingInterval', { interval: 200 });
await cdp.send('Profiler.start');
await p.goto(`http://localhost:4184/#/${rota}`, { waitUntil: 'networkidle' });
await p.waitForTimeout(2500);
const { profile } = await cdp.send('Profiler.stop');
const proprio = new Map();
const dt = profile.timeDeltas;
const porId = new Map(profile.nodes.map((n) => [n.id, n]));
profile.samples.forEach((id, i) => { const n = porId.get(id); const k = `${n.callFrame.functionName || '(anônima)'} ${n.callFrame.url.split('/').pop()}:${n.callFrame.lineNumber}`; proprio.set(k, (proprio.get(k) ?? 0) + (dt[i] ?? 0) / 1000); });
console.log([...proprio].sort((a, b2) => b2[1] - a[1]).slice(0, 18).map(([k, v]) => `${v.toFixed(0).padStart(6)} ms  ${k}`).join('\n'));
await b.close(); await s.close();
