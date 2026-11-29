// Uso: node scripts/captura.js <rota> <largura> <altura> <saida.png> [escala] [pagina-inteira]. RNCWEB
import { carregarPlaywright } from './playwright.js';
const [rota = '', largura = '1672', altura = '941', saida = 'captura.png', escala = '1', inteira = ''] = process.argv.slice(2);
const { chromium } = await carregarPlaywright();
const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: +largura, height: +altura }, deviceScaleFactor: +escala });
const erros = [];
pagina.on('pageerror', (e) => erros.push(e.message));
pagina.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
await pagina.goto(`http://localhost:${process.env.PORTA ?? 4173}/#/${rota}`, { waitUntil: 'networkidle' });
await pagina.waitForTimeout(+(process.env.ESPERA ?? 2200));
const largo = await pagina.evaluate(() => document.documentElement.scrollWidth - innerWidth);
await pagina.screenshot({ path: saida, fullPage: !!inteira });
console.log(JSON.stringify({ transbordoHorizontal: largo, erros }));
await navegador.close();
