import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        // Librerías estables en chunks propios: mejor caché entre despliegues
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          // Vite normaliza los ids con "/" también en Windows
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'vendor-react';
          if (id.includes('react-router')) return 'vendor-router';
          if (id.includes('axios')) return 'vendor-axios';
          return undefined;
        },
      },
    },
  },
})
