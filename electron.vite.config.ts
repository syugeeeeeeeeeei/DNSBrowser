import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import { resolve } from 'path'

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()],
    build: {
      outDir: 'app-build/main'
    }
  },
  preload: {
    plugins: [externalizeDepsPlugin()],
    build: {
      outDir: 'app-build/preload'
    }
  },
  renderer: {
    build: {
      outDir: 'app-build/renderer'
    },
    publicDir: 'public',
    resolve: {
      alias: {
        '@': resolve('src/renderer/src/')
      }
    },
    plugins: [react(), tailwindcss()]
  }
})
