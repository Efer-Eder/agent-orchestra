// Builds the project page plus the web demo into dist-site/, mirroring the
// public path: dist-site/projeto/agent-orchestra/{index.html, demo/}.
import { execSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const base = '/projeto/agent-orchestra/';
const out = join(root, 'dist-site');
const target = join(out, ...base.split('/').filter(Boolean));

rmSync(out, { recursive: true, force: true });
mkdirSync(target, { recursive: true });

execSync(`npx vite build --base=${base}demo/ --outDir "${join(target, 'demo')}" --emptyOutDir`, {
  cwd: root,
  stdio: 'inherit',
});

// The Ponto mascot lives on the hosted pages only (served by the efer.online
// hub at /ponto.js). It is added here, not in index.html, so the desktop app
// never references it.
const demoIndex = join(target, 'demo', 'index.html');
const demoHtml = readFileSync(demoIndex, 'utf8');
if (!demoHtml.includes('</body>')) throw new Error('demo index.html sem </body>');
const metas = [
  '  <meta name="ponto-pagina" content="Demo do Agent Orchestra" />',
  '  <link rel="stylesheet" href="./ponto-tema.css" />',
  '  <meta name="ponto-ola" content="Esta é a demo: roda no seu navegador, por padrão com respostas fixas e sem rede. Se você configurar um provedor com a sua chave, a chamada vai direto do navegador a ele. Aprove ou rejeite o plano e eu comento." />',
].join('\n');
writeFileSync(
  demoIndex,
  demoHtml
    .replace('</head>', `${metas}\n  </head>`)
    .replace('</body>', '  <script src="/ponto.js?v=16" data-companion></script>\n  </body>'),
);
for (const file of ['index.html', 'aluminio.css', 'aluminio.js']) {
  cpSync(join(root, 'site', file), join(target, file));
}
cpSync(join(root, 'site', 'ponto-tema.css'), join(target, 'demo', 'ponto-tema.css'));

console.log(`\nSite pronto em ${target}`);
