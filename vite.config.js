import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { SITE } from './src/config/site.js'

// GitHub Pages serves the shop from /oynxcrystal/. Set VITE_BASE=/ for a custom domain or other hosts.
const base = process.env.VITE_BASE || '/oynxcrystal/'

export default defineConfig({
  base,
  plugins: [
    react(),
    tailwindcss(),
    { name: 'site-url', transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', SITE.url) },
  ],
  build: {
    outDir: 'build',
    emptyOutDir: true,
    sourcemap: false,
    chunkSizeWarningLimit: 700,
  },
})
