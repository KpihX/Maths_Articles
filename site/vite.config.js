import { defineConfig } from 'vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');

export default defineConfig({
  root: here,
  base: '/',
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
