import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: '/world-clock/',
  server: {
    port: 3000,
    open: false
  },
  build: {
    outDir: 'dist'
  }
})
