import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import Vue from '@vitejs/plugin-vue'

// import AutoImport from 'unplugin-auto-import/vite'
// import Components from 'unplugin-vue-components/vite'
// import { NaiveUiResolver } from 'unplugin-vue-components/resolvers'
// import VueRouter from 'unplugin-vue-router/vite'


export default defineConfig({
  plugins: [
    Vue({
      compilerOptions: {
        isCustomElement: tag => tag.startsWith('cropper-')
      }
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  compilerOptions: {
        isCustomElement: tag => tag.startsWith('cropper-')
      },
  base: './',
})
