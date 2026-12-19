import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Standalone config: this folder builds and runs on its own and is not part of the production site.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { port: 5182 }
})
