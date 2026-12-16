import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-k3wv/
export default defineConfig({
  base: '/joye-k3wv/',
  server: {
    port: 5179,
    open: false
  },
  preview: {
    port: 4179
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
