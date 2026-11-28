import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// The hero photo is optional. Checking at build time means a missing file never triggers a 404.
const hasHero = fs.existsSync(path.resolve(__dirname, 'public/hero.jpg'))

export default defineConfig({
  plugins: [react()],
  define: { __HAS_HERO__: JSON.stringify(hasHero) },
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  server: { port: 5173 },
  build: { target: 'es2020' },
})
