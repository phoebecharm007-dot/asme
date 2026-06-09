import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Served from https://<user>.github.io/asme/ — assets must resolve under /asme/.
  base: '/asme/',
  plugins: [react()],
})
