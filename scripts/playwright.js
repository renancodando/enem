// O Playwright vem pré-instalado globalmente neste ambiente; em outra máquina basta `npm i -D playwright`. RNCWEB
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';

export async function carregarPlaywright() {
  try {
    return await import('playwright');
  } catch {
    const require = createRequire(import.meta.url);
    const caminhos = [process.env.NODE_PATH, execSync('npm root -g').toString().trim(), '/opt/node-tools/node_modules'].filter(Boolean);
    for (const base of caminhos) {
      try { return require(require.resolve('playwright', { paths: [base] })); } catch { /* tenta o próximo */ }
    }
    throw new Error('Playwright não encontrado. Rode: npm i -D playwright');
  }
}
