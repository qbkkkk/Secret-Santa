import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves this project from /Secret-Santa/.
// Keep the root path for Vercel and local development.
const base = process.env.GITHUB_PAGES === 'true' ? '/Secret-Santa/' : '/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
})
