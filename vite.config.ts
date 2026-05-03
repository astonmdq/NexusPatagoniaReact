import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5075',
        changeOrigin: true, // La URL donde corre tu API de .NET
        secure: false
      }
    }
  }
})
