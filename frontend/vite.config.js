import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/cst-eng-saisandeepgude-main/',   // IMPORTANT
})