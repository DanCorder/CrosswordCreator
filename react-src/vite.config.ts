import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: './',
  // In dev mode, serve static files (reset.css, word list json) from the docs folder
  publicDir: command === 'serve' ? '../docs' : false,
  server: {
    // Not /index-react.html: publicDir takes priority, so that would serve the old build in docs
    open: '/',
  },
  build: {
    outDir: '../docs',
    emptyOutDir: false,
    rollupOptions: {
      input: 'index-react.html',
      output: {
        entryFileNames: 'build/bundle-react.js',
        chunkFileNames: 'build/bundle-react-[hash].js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name?.endsWith('.css')) {
            return 'build/bundle-react.css';
          }
          return 'assets/[name]-[hash][extname]';
        },
      },
    },
  },
}));
