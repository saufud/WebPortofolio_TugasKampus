import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/WebPortofolio_TugasKampus/',
  plugins: [react(), tailwindcss()],
  build: {
    // Three.js vendor bundle is ~565 kB minified (~141 kB gzipped) as an atomic WebGL engine
    chunkSizeWarningLimit: 600,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|scheduler)/,
              priority: 30,
            },
            {
              name: 'motion',
              test: /node_modules[\\/](motion|framer-motion)/,
              priority: 20,
            },
            {
              name: 'three',
              test: /node_modules[\\/]three/,
              priority: 15,
            },
            {
              name: 'icons',
              test: /node_modules[\\/](lucide-react|react-icons)/,
              priority: 10,
            },
          ],
        },
      },
    },
  },
})
