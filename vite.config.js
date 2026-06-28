import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  base: './',
  build: {
    // Inliner tous les assets dans le fichier HTML unique
    assetsInlineLimit: 100_000_000,
    cssCodeSplit: false,
  },
})
