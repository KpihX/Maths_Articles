import { defineConfig } from 'vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');

export default defineConfig({
  root: here,
  // Built assets live in dist/assets/ and are referenced as /assets/* by pageHtml.
  // Vite must emit CSS font/chunk URLs under /assets/ too (KaTeX woff2, dynamic chunks).
  base: '/assets/',
  build: {
    outDir: path.join(root, 'dist', 'assets'),
    emptyOutDir: false,
    target: 'es2022',
    sourcemap: false,
    minify: 'esbuild',
    rollupOptions: {
      input: { site: path.join(here, 'src', 'client', 'main.js') },
      output: {
        format: 'es',
        entryFileNames: 'site.js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: (asset) =>
          asset.name && /\.(woff2?|ttf|otf)$/i.test(asset.name)
            ? 'fonts/[name][extname]'
            : '[name][extname]',
      },
    },
  },
});
