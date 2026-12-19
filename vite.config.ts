import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('prettier')) return 'prettier-vendor';
          if (id.includes('terser')) return 'terser-vendor';
          if (id.includes('react-router')) return 'router-vendor';
        },
      },
    },
  },
});
