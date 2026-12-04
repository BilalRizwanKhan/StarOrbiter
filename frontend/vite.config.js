import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * @purpose Configures the Vite development server and React JSX build pipeline.
 * @inputs_outputs Takes no runtime inputs; exports a Vite configuration object with React plugin and `/api` dev proxy.
 * @why_built_this_way Proxying `/api` to FastAPI on port 8000 keeps frontend and backend on the same browser origin during local development, avoiding CORS preflight delays on audio uploads.
 * @failure_modes If the Phase 2 FastAPI server is not yet running on port 8000, `/api/*` requests fail with ECONNREFUSED until the backend starts (Phase 1 makes no `/api` calls).
 */
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
    },
  },
});
