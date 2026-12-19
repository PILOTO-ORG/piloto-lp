// Emite um index.html por rota, com o <head> já correto, depois do `vite build`.
//
// POR QUE ISTO EXISTE
//
// O site é uma SPA: um único dist/index.html atende todas as rotas pelo
// catch-all do vercel.json. Isso significa que /nanda, /james e as demais
// serviam o <head> da home — mesmo título, mesma descrição e, pior, o mesmo
// `canonical` apontando para a home, o que manda o Google tratar as
// subpáginas como duplicata e não indexá-las.
//
// Atualizar a tag em tempo de execução (src/seo/Seo.tsx) resolve para o
// Google, que renderiza JavaScript, mas NÃO resolve para WhatsApp, LinkedIn e
// Facebook: esses rastreadores leem o HTML cru e vão embora. Daí a geração
// estática.
//
// POR QUE FUNCIONA NA VERCEL
//
// A ordem de resolução da Vercel é: redirects → sistema de arquivos →
// rewrites. Como dist/nanda/index.html passa a EXISTIR, ele é servido antes
// de o catch-all entrar em ação. O app React continua assumindo depois, na
// navegação pelo cliente.
//
// Se alguém trocar o catch-all por um `redirect`, isto para de valer: aí a
// regra roda ANTES do sistema de arquivos.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(raiz, 'dist');

// A tabela de rotas é TypeScript e este script é .mjs puro, rodando sem
// transpilador. Em vez de arrastar o tsx/esbuild para cá só por isso, o
// arquivo é lido como texto e os campos saem por regex. O formato é estável
// porque é escrito à mão, e qualquer divergência explode alto na verificação
// do fim deste script, não silenciosamente.
const lerRotas = async () => {
  const fonte = await readFile(join(raiz, 'src/seo/rotas.ts'), 'utf8');
  const bloco = fonte.slice(fonte.indexOf('export const ROTAS'));
  const rotas = [];
  const re = /\{\s*(?:\/\/[^\n]*\n\s*|\/\*[\s\S]*?\*\/\s*)*path:\s*'([^']+)',\s*title:\s*'((?:[^'\\]|\\.)*)',\s*description:\s*\n?\s*'((?:[^'\\]|\\.)*)',(\s*noindex:\s*true,)?/g;
  let m;
  while ((m = re.exec(bloco))) {
    rotas.push({
      path: m[1],
      title: m[2].replace(/\\'/g, "'"),
      description: m[3].replace(/\\'/g, "'"),
      noindex: Boolean(m[4]),
    });
  }
  return rotas;
};

const escapar = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const SITE = 'https://www.piloto.life';

const aplicar = (html, rota) => {
  const url = SITE + (rota.path === '/' ? '/' : rota.path);
  const t = escapar(rota.title);
  const d = escapar(rota.description);

  let saida = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)
    .replace(
      /<meta name="description" content="[\s\S]*?" \/>/,
      `<meta name="description" content="${d}" />`
    )
    .replace(
      /<link rel="canonical" href="[^"]*" \/>/,
      `<link rel="canonical" href="${url}" />`
    )
    .replace(
      /<meta property="og:title" content="[\s\S]*?" \/>/,
      `<meta property="og:title" content="${t}" />`
    )
    .replace(
      /<meta property="og:description" content="[\s\S]*?" \/>/,
      `<meta property="og:description" content="${d}" />`
    )
    .replace(
      /<meta property="og:url" content="[^"]*" \/>/,
      `<meta property="og:url" content="${url}" />`
    );

  if (rota.noindex) {
    saida = saida.replace(
      '<link rel="canonical"',
      '<meta name="robots" content="noindex, follow" />\n    <link rel="canonical"'
    );
  }
  return saida;
};

const base = await readFile(join(DIST, 'index.html'), 'utf8');
const rotas = await lerRotas();

if (rotas.length === 0) {
  throw new Error('Nenhuma rota lida de src/seo/rotas.ts. O formato do arquivo mudou?');
}

for (const rota of rotas) {
  const html = aplicar(base, rota);

  // Verificação por rota: se um replace não pegou, o HTML sai com o <head> da
  // home e o defeito volta calado. Melhor quebrar o build.
  if (!html.includes(`<title>${escapar(rota.title)}</title>`)) {
    throw new Error(`Título não aplicado em ${rota.path}`);
  }
  const urlEsperada = SITE + (rota.path === '/' ? '/' : rota.path);
  if (!html.includes(`<link rel="canonical" href="${urlEsperada}" />`)) {
    throw new Error(`Canonical não aplicado em ${rota.path}`);
  }

  const destino =
    rota.path === '/' ? join(DIST, 'index.html') : join(DIST, rota.path, 'index.html');
  await mkdir(dirname(destino), { recursive: true });
  await writeFile(destino, html, 'utf8');
  console.log(
    `  ${rota.path.padEnd(12)} -> ${destino.replace(DIST, 'dist')}${rota.noindex ? '  (noindex)' : ''}`
  );
}

console.log(`\n${rotas.length} rotas com <head> próprio.`);
