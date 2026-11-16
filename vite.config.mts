import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    // Exclude large directories from file watching to improve HMR startup speed
    watch: {
      ignored: ['**/node_modules/**', '**/sdnext/**', '**/.git/**', '**/dist/**'],
    },
  },
  optimizeDeps: {
    exclude: ['sdnext', 'portable'],
    entries: ['src/**/*.{ts,tsx}', 'index.html'],
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    minify: true,
    target: 'esnext',
    rolldownOptions: {
      treeshake: true,
      output: {
        comments: { legal: false },
        manualChunks(id) {
          const normalizedId = id.replace(/\\/g, '/');
          if (/\/node_modules\/(?:react|react-dom)\//.test(normalizedId)) return 'react-vendor';
          if (/\/node_modules\/@xterm\/(?:xterm|addon-fit)\//.test(normalizedId)) return 'xterm-vendor';
        },
      },
    },
  },
  resolve: {
    alias: {
      '@renderer': path.resolve(rootDir, 'src/renderer'),
      '@shared': path.resolve(rootDir, 'src/shared'),
    },
  },
});
