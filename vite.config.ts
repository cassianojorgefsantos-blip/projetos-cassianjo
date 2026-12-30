import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react()],
  build: {
    assetsDir: '_app',
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        mare: resolve(import.meta.dirname, 'projetos/barbearia-mare-alta/index.html'),
        brasa: resolve(import.meta.dirname, 'projetos/brasa-arretada/index.html'),
        orla: resolve(import.meta.dirname, 'projetos/orla-estetica/index.html'),
        alinhavo: resolve(import.meta.dirname, 'projetos/alinhavo/index.html'),
        cobogo: resolve(import.meta.dirname, 'projetos/cobogo/index.html'),
        brutalter: resolve(import.meta.dirname, 'projetos/brutalter/index.html'),
      },
    },
  },
})
