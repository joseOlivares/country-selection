import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api/countries': {
        target: 'https://restcountries.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/countries/, '/v3.1/all'),
        secure: false, // bypass cert validation on the server side
      },
    },
  },
  test: {
    include: ['tests/*.test.{js,jsx}'],
    environment: 'jsdom',
    setupFiles: 'setupTests.js',
    globals: true,
  },
})
