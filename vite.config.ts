import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';

// Servido en local vía Warden detrás de Traefik en app.middleware-pfalimentos-node.test
// (TLS terminado por Traefik, HTTP plano hacia este contenedor).
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    allowedHosts: ['app.middleware-pfalimentos-node.test'],
    hmr: {
      clientPort: 443,
      host: 'app.middleware-pfalimentos-node.test',
    },
  },
});
