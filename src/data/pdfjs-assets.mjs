import { createReadStream } from 'node:fs';
import { cp, mkdir, readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { pdfPublicationEntries } from './pdf-publication.ts';

const packageRoot = new URL('../', import.meta.resolve('pdfjs-dist'));
const support = ['cmaps', 'iccs', 'standard_fonts', 'wasm', 'LICENSE'];
const prefix = '/assets/pdfjs/';
const publicPdfs = pdfPublicationEntries().map(([, pdf]) => pdf);
const ownerCache = '.local/research-document-review/';

async function verifiedPdf(url, { path, sha256 }) {
  const bytes = await readFile(url).catch((error) => {
    if (error.code === 'ENOENT') throw new Error('Registered PDF missing: ' + path);
    throw error;
  });
  if (bytes.subarray(0, 5).toString() !== '%PDF-' || createHash('sha256').update(bytes).digest('hex') !== sha256) {
    throw new Error('PDF differs from the verified original: ' + path);
  }
  return bytes;
}

async function validatePublishedPdfs(publicDir) {
  const allowed = new Set(publicPdfs.map(({ path }) => path));
  for (const folder of ['research', 'certifications', 'achievements']) {
    const root = new URL(`./assets/${folder}/`, publicDir);
    const entries = await readdir(root, { withFileTypes: true, recursive: true }).catch((error) => {
      if (error.code === 'ENOENT') return [];
      throw error;
    });
    for (const entry of entries) {
      if (/\.pdf$/i.test(entry.name) && (!entry.isFile() ||
          !allowed.has('/' + join(entry.parentPath, entry.name).slice(fileURLToPath(publicDir).length)))) {
        throw new Error('Review and register PDFs before placing them in public/assets/' + folder);
      }
    }
  }
  await Promise.all(publicPdfs.map((pdf) => verifiedPdf(new URL('.' + encodeURI(pdf.path), publicDir), pdf)));
}

export default function pdfjsAssets() {
  const virtualId = 'virtual:portfolio-pdfs';
  const resolvedId = '\0' + virtualId;
  let ownerReview = false;
  let localPdfs = new Map();

  return {
    name: 'pdfjs-support-assets',
    hooks: {
      'astro:config:setup'({ command, config, updateConfig, addWatchFile }) {
        ownerReview = command === 'dev' && process.env.PORTFOLIO_OWNER_REVIEW === '1';
        if (ownerReview && config.server.host !== '127.0.0.1') {
          throw new Error('Owner PDF review requires the 127.0.0.1 bind address.');
        }
        const visible = Object.fromEntries(pdfPublicationEntries(ownerReview).map(([id, { path, source }]) =>
          [id, { path, source }]));
        addWatchFile(new URL('./src/data/pdf-publication.ts', config.root));
        updateConfig({
          vite: {
            ...(ownerReview && { cacheDir: fileURLToPath(new URL('./node_modules/.vite-owner-pdf-review/', config.root)) }),
            plugins: [{
              name: 'portfolio-pdf-registry',
              resolveId(id) { return id === virtualId ? resolvedId : null; },
              load(id) { return id === resolvedId ? 'export const documents = ' + JSON.stringify(visible) : null; },
            }],
          },
        });
      },
      async 'astro:config:done'({ config }) {
        await validatePublishedPdfs(config.publicDir);
        if (!ownerReview) return;
        const cache = new URL(ownerCache, config.root);
        const privateRecords = pdfPublicationEntries(true).filter(([, pdf]) => pdf.publication !== 'public');
        localPdfs = new Map(await Promise.all(privateRecords.map(async ([, pdf]) =>
          [encodeURI(pdf.path), await verifiedPdf(new URL(pdf.cacheFile, cache), pdf)])));
      },
      async 'astro:build:done'({ dir }) {
        const output = new URL(`.${prefix}`, dir);
        await mkdir(output, { recursive: true });
        await Promise.all(support.map((name) =>
          cp(new URL(name, packageRoot), new URL(name, output), { recursive: true })));
      },
      'astro:server:setup'({ server }) {
        if (ownerReview) {
          server.middlewares.use((request, response, next) => {
            const bytes = localPdfs.get(request.url?.split('?')[0]);
            if (!bytes) return next();
            const host = '127.0.0.1:' + request.socket.localPort;
            const site = request.headers['sec-fetch-site'];
            if (request.socket.remoteAddress !== '127.0.0.1' || request.headers.host !== host ||
                (request.headers.origin && request.headers.origin !== 'http://' + host) ||
                (site && site !== 'same-origin' && site !== 'none')) {
              response.statusCode = 403;
              return response.end();
            }
            if (request.method !== 'GET' && request.method !== 'HEAD') {
              response.statusCode = 405;
              response.setHeader('Allow', 'GET, HEAD');
              return response.end();
            }
            response.setHeader('Content-Type', 'application/pdf');
            response.setHeader('Content-Length', bytes.length);
            response.setHeader('Cache-Control', 'no-store');
            response.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
            response.setHeader('X-Content-Type-Options', 'nosniff');
            return response.end(request.method === 'HEAD' ? undefined : bytes);
          });
        }
        server.middlewares.use(prefix, async (request, response, next) => {
          const path = request.url?.split('?')[0] ?? '';
          const match = /^\/(cmaps|iccs|standard_fonts|wasm)\/([A-Za-z0-9._-]+)$/.exec(path);
          if (!match || match[2] === '.' || match[2] === '..') return next();
          const file = join(fileURLToPath(packageRoot), match[1], match[2]);
          const info = await stat(file).catch(() => undefined);
          if (!info?.isFile()) return next();
          response.setHeader('content-type', file.endsWith('.wasm') ? 'application/wasm' : 'application/octet-stream');
          response.setHeader('content-length', info.size);
          createReadStream(file).on('error', () => response.destroy()).pipe(response);
        });
      },
    },
  };
}
