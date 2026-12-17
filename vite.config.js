import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-m3s2/
export default defineConfig({
  base: '/joye-m3s2/',
  server: {
    port: 5190,
    open: false
  },
  preview: {
    port: 4190
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
