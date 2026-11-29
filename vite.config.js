import { defineConfig } from 'vite';
import { createHash } from 'node:crypto';
import { gerarIndice } from './scripts/gerar-indice.js';

// regenera o índice de conteúdo no build e sempre que um arquivo de conteúdo muda no dev
function indiceDeConteudo() {
  return {
    name: 'indice-de-conteudo',
    async buildStart() { await gerarIndice(); },
    async handleHotUpdate({ file }) {
      if (file.includes('.gerado.')) return;
      if (/src\/(conteudo\/(aulas|questoes|mapas|redacao|geradores)|conteudo\/flashcards|laboratorios\/registro)/.test(file)) await gerarIndice();
    }
  };
}

// service worker com cache versionado: o shell entra no precache, conteúdo pesado só quando o estudante pede
function trabalhadorDeServico() {
  return {
    name: 'service-worker',
    apply: 'build',
    generateBundle(_, pacote) {
      const shell = ['./', './index.html', './manifest.webmanifest', './fontes/sora-latin.woff2', './fontes/sora-latin-ext.woff2', './icones/icone.svg', './icones/icone-192.png', './icones/icone-512.png'];
      const conteudo = [];
      for (const [arquivo, item] of Object.entries(pacote)) {
        const ehConteudo = item.type === 'chunk' && item.moduleIds?.some((m) => /src\/conteudo\/(aulas|questoes|mapas|redacao)\//.test(m)) && !item.isEntry;
        (ehConteudo ? conteudo : shell).push(`./${arquivo}`);
      }
      const versao = createHash('sha1').update(Object.keys(pacote).sort().join('|')).digest('hex').slice(0, 12);
      const codigo = `// Gerado no build — RNCWEB
const VERSAO = '${versao}';
const SHELL = ${JSON.stringify(shell)};
const CONTEUDO = ${JSON.stringify(conteudo)};
const CACHE_SHELL = 'enem-shell-' + VERSAO;
const CACHE_CONTEUDO = 'enem-conteudo';
const VALIDOS = new Set([...SHELL, ...CONTEUDO].map((u) => new URL(u, self.registration.scope).href));

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_SHELL).then((c) => c.addAll(SHELL)));
});

self.addEventListener('message', (e) => {
  if (e.data === 'ativar') self.skipWaiting();
  if (e.data?.tipo === 'listar-conteudo') e.source?.postMessage({ tipo: 'lista-conteudo', CONTEUDO });
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const nome of await caches.keys()) if (nome.startsWith('enem-shell-') && nome !== CACHE_SHELL) await caches.delete(nome);
    const conteudo = await caches.open(CACHE_CONTEUDO);
    for (const req of await conteudo.keys()) if (!VALIDOS.has(req.url)) await conteudo.delete(req);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('./index.html', { ignoreSearch: true }).then((r) => r || caches.match('./'))));
    return;
  }
  e.respondWith((async () => {
    const emCache = await caches.match(req, { ignoreSearch: true });
    if (emCache) return emCache;
    const resposta = await fetch(req);
    if (resposta.ok && VALIDOS.has(url.href)) {
      const destino = SHELL.some((s) => new URL(s, self.registration.scope).href === url.href) ? CACHE_SHELL : CACHE_CONTEUDO;
      (await caches.open(destino)).put(req, resposta.clone());
    }
    return resposta;
  })());
});
`;
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: codigo });
      this.emitFile({ type: 'asset', fileName: 'versao.json', source: JSON.stringify({ versao, conteudo: conteudo.length, shell: shell.length }) });
    }
  };
}

export default defineConfig({
  base: './',
  plugins: [indiceDeConteudo(), trabalhadorDeServico()],
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    sourcemap: false,
    modulePreload: { polyfill: false },
    chunkSizeWarningLimit: 400
  },
  worker: { format: 'es' },
  server: { port: 5173, host: true },
  preview: { port: 4173, host: true },
  test: { environment: 'node', include: ['testes/**/*.test.js'], setupFiles: ['testes/preparar.js'] }
});
// RNCWEB
