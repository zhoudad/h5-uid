import { fileURLToPath, URL } from 'node:url'
import viewport from 'postcss-mobile-forever'
import autoprefixer from 'autoprefixer'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: 'https://wx.hzgzk.cn/welfare/',
  plugins: [vue(), vueDevTools(), tailwindcss()],
  css: {
    postcss: {
      plugins: [
        autoprefixer(),
        viewport({
          appSelector: '#app',
          viewportWidth: 375,
          maxDisplayWidth: 600,
          desktopWidth: 375,
          border: false,
          disableMobile: false,
          disableDesktop: true,
          disableLandscape: false,
        }),
      ],
    },
  },

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: true,
    port: 3000,
  },
  build: {
    outDir: 'welfare',
  },
})
