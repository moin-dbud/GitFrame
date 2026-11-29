import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],

  build: {
    modulePreload: false,
    // Increase warning threshold since we're splitting chunks below
    chunkSizeWarningLimit: 300,

    rolldownOptions: {
      output: {
        // Manual chunk splitting to parallelise load and improve caching.
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('gsap')) return 'vendor-gsap';
            if (id.includes('framer-motion') || id.includes('motion-dom')) return 'vendor-motion';
            if (id.includes('lucide-react')) return 'vendor-icons';
            if (id.includes('jszip')) return 'vendor-zip';
            if (id.includes('lenis')) return 'vendor-lenis';
            if (id.includes('react-dom') || id.includes('/react/')) return 'vendor-react';
          }
        },
      },
    },
  },
})
