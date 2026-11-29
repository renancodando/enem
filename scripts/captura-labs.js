// Captura de tela de alguns laboratórios para conferência visual. RNCWEB
import { preview } from 'vite';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const [destino, ...ids] = process.argv.slice(2);
const s = await preview({ preview: { port: 4183, strictPort: true }, logLevel: 'silent' });
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
for (const id of ids) {
  await p.goto(`http://localhost:4183/#/laboratorios/${id}`);
  await p.waitForSelector('.lab canvas'); await p.waitForTimeout(500);
  await (await p.$('.lab')).screenshot({ path: `${destino}/lab-${id}.png` });
}
await b.close(); await s.close();
