// Export z Figma Make. Interné pluginy prostredia Figma Make (site.json, error overlay,
// make-kit, linked-package sourcemaps) nie sú súčasťou exportu do repozitára.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
