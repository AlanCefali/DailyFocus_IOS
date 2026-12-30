'use strict';
/* Guarda os arquivos do aplicativo no iPhone: ele abre na hora e funciona sem internet.
   Ao mudar qualquer arquivo da pasta app/, aumente a VERSAO: é por ela que o iPhone percebe que há uma versão nova. */
const VERSAO = '1.0', CAIXA = `dailyfocus-${VERSAO}`;
const ARQUIVOS = [
  './', 'app.webmanifest', 'css/app.css', 'licencas.txt',
  'fontes/ubuntu-400.woff2', 'fontes/ubuntu-500.woff2', 'fontes/ubuntu-700.woff2', 'fontes/UFL.txt',
  'img/icone.svg', 'img/icone-180.png', 'img/icone-192.png', 'img/icone-512.png',
  'js/tema.js', 'js/lingua.js', 'js/agenda.js', 'js/cores.js', 'js/icones.js', 'js/dados.js', 'js/calendario.js', 'js/telas.js', 'js/juntar.js', 'js/app.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const caixa = await caches.open(CAIXA);
    await Promise.all(ARQUIVOS.map(async (a) => {
      const r = await fetch(new Request(`${a}?v=${VERSAO}`, { cache: 'reload' })); // passa por cima das cópias antigas do servidor
      if (!r.ok) throw new Error(`${a}: ${r.status}`);
      await caixa.put(a, new Response(await r.blob(), { headers: { 'Content-Type': r.headers.get('Content-Type') } }));
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const n of await caches.keys()) if (n.startsWith('dailyfocus-') && n !== CAIXA) await caches.delete(n);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const caixa = await caches.open(CAIXA);
    return (await caixa.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' && (await caixa.match('./'))) || fetch(e.request);
  })());
});
