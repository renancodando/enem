// Mede desempenho, acessibilidade e boas práticas com Lighthouse sobre o build de produção. RNCWEB
// Uso: npm run build && npm run medir
import { preview } from 'vite';
import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import * as chromeLauncher from 'chrome-launcher';
import { writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const CHROME = process.env.CHROME_PATH ?? ['/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'].find(existsSync);
// ROTAS=jornada npm run medir mede só as rotas pedidas, sem sobrescrever o relatório oficial
const ROTAS = process.env.ROTAS?.split(',') ?? ['', 'aula/mt-porcentagem', 'questoes', 'jornada'];
const servidor = await preview({ preview: { port: 4180, strictPort: true }, logLevel: 'silent' });
const chrome = await chromeLauncher.launch({ chromePath: CHROME, chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu'] });

const linhas = [];
for (const perfil of ['celular', 'desktop']) {
  for (const rota of ROTAS) {
    const url = `http://localhost:4180/#/${rota}`;
    const { lhr } = await lighthouse(url, { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] }, perfil === 'desktop' ? desktopConfig : undefined);
    const a = lhr.audits;
    const linha = {
      perfil, rota: `#/${rota}`,
      desempenho: Math.round(lhr.categories.performance.score * 100),
      acessibilidade: Math.round(lhr.categories.accessibility.score * 100),
      boasPraticas: Math.round(lhr.categories['best-practices'].score * 100),
      seo: Math.round(lhr.categories.seo.score * 100),
      fcp: a['first-contentful-paint'].displayValue,
      lcp: a['largest-contentful-paint'].displayValue,
      lcpMs: Math.round(a['largest-contentful-paint'].numericValue),
      tbt: a['total-blocking-time'].displayValue,
      cls: a['cumulative-layout-shift'].displayValue,
      si: a['speed-index'].displayValue,
      bytes: Math.round(a['total-byte-weight'].numericValue / 1024)
    };
    linhas.push(linha);
    console.log(`${perfil.padEnd(8)} ${linha.rota.padEnd(22)} desempenho ${linha.desempenho} · a11y ${linha.acessibilidade} · LCP ${linha.lcp} · TBT ${linha.tbt} · CLS ${linha.cls} · ${linha.bytes} KiB`);
  }
}
await chrome.kill();

// INP não existe em medição de navegação do Lighthouse: medimos a latência real das interações (Event Timing API)
const { carregarPlaywright } = await import('./playwright.js');
const { chromium } = await carregarPlaywright();
const nav = await chromium.launch();
const pagina = await nav.newPage({ viewport: { width: 412, height: 823 }, isMobile: true, hasTouch: true });
const cdp = await pagina.context().newCDPSession(pagina);
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
await pagina.addInitScript(() => {
  window.__latencias = [];
  new PerformanceObserver((lista) => { for (const e of lista.getEntries()) if (e.interactionId) window.__latencias.push({ nome: e.name, ms: e.duration }); })
    .observe({ type: 'event', durationThreshold: 16, buffered: true });
});
await pagina.goto('http://localhost:4180/#/', { waitUntil: 'networkidle' });
const tocar = async (seletor) => { await pagina.locator(seletor).first().tap(); await pagina.waitForTimeout(600); };
await tocar('.linha-plano .marcador');
await tocar('.linha-plano .marcador');
await tocar('.nav-inferior a[data-rota="questoes"]');
await pagina.waitForTimeout(800);
await tocar('.linha-questao');
await tocar('.banco-detalhe .alternativa label');
await tocar('.banco-detalhe [data-acao="responder"]');
await tocar('.nav-inferior a[data-rota="plano"]');
await tocar('#abrir-menu-inferior');
await tocar('.lateral a[data-rota="flashcards"]');
const latencias = await pagina.evaluate(() => window.__latencias);
await nav.close();
await new Promise((ok) => servidor.httpServer.close(ok));
const ordenadas = latencias.map((l) => l.ms).sort((x, y) => y - x);
const inp = { interacoes: latencias.length, maiorMs: ordenadas[0] ?? 0, p98Ms: ordenadas[Math.floor(ordenadas.length * 0.02)] ?? 0, condicao: 'celular 412×823, toque, CPU 4× mais lenta (CDP)' };
console.log(`\nLatência de interação (proxy de INP): ${inp.interacoes} interações, maior ${Math.round(inp.maiorMs)} ms`);

const condicoes = {
  data: new Date().toISOString(), lighthouse: '12.6.1', navegador: 'Chromium headless (Playwright 1243)',
  celular: 'perfil móvel padrão do Lighthouse: Moto G Power emulado, 4G lento simulado (150 ms RTT, ~1,6 Mbps), CPU 4× mais lenta',
  desktop: 'preset desktop do Lighthouse: 1350×940, conexão rápida simulada (40 ms RTT, 10 Mbps), sem limitação de CPU',
  servidor: 'vite preview local servindo o build de produção (sem CDN e sem compressão HTTP — em produção a compressão reduz ainda mais o tráfego)'
};
await mkdir('docs', { recursive: true });
if (!process.env.ROTAS) {
  await writeFile('docs/desempenho.json', JSON.stringify({ condicoes, resultados: linhas, latenciaInteracao: inp }, null, 2));
  console.log('\nResultados salvos em docs/desempenho.json');
}
