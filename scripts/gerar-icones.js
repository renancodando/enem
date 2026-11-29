// Rasteriza o ícone SVG em PNG para o manifest (Chrome exige 192 e 512). RNCWEB
import { carregarPlaywright } from './playwright.js';
const { chromium } = await carregarPlaywright();
import { readFile } from 'node:fs/promises';
const svg = await readFile(new URL('../public/icones/icone.svg', import.meta.url), 'utf8');
const navegador = await chromium.launch();
for (const tamanho of [192, 512]) {
  const pagina = await navegador.newPage({ viewport: { width: tamanho, height: tamanho } });
  await pagina.setContent(`<style>html,body{margin:0;background:#020f0e}svg{width:${tamanho}px;height:${tamanho}px;display:block}</style>${svg}`);
  await pagina.screenshot({ path: new URL(`../public/icones/icone-${tamanho}.png`, import.meta.url).pathname });
  await pagina.close();
}
await navegador.close();
console.log('ícones gerados');
