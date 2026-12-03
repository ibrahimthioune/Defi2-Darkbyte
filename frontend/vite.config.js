import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    // Optionnel : proxy /api vers Django pour éviter CORS en dev.
    // proxy: { '/api': { target: 'http://localhost:8000', changeOrigin: true } },
  },
})
