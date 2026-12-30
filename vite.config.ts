import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import type { Connect } from 'vite';

// Platforma instructorilor (public/admin) este o pagină separată de aplicația React.
// Local, Vite ar trimite /admin la site; aici îl trimitem la pagina ei. Pe Vercel merge direct.
const serveAdmin = (server: { middlewares: Connect.Server }) => {
  server.middlewares.use((req, _res, next) => {
    if (req.url) req.url = req.url.replace(/^\/admin\/?(?=\?|$)/, '/admin/index.html');
    next();
  });
};

export default defineConfig({
  plugins: [
    react(),
    { name: 'serve-admin', configureServer: serveAdmin, configurePreviewServer: serveAdmin },
  ],
  optimizeDeps: {
    exclude: ["lucide-react"],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Vendor chunks
          if (id.includes('node_modules')) {
            if (id.includes('react-dom') || id.includes('react-router')) {
              return 'vendor-react';
            }
            if (id.includes('framer-motion')) {
              return 'vendor-framer';
            }
            if (id.includes('swiper')) {
              return 'vendor-swiper';
            }
            // Other vendor libs
            return 'vendor';
          }
        },
      },
    },
    // Increase chunk size warning limit
    chunkSizeWarningLimit: 600,
    // Enable minification with esbuild (built-in, faster)
    minify: 'esbuild',
    // Disable source maps for smaller production bundle
    sourcemap: false,
  },
  server: {
    // Only this computer: with `host: true` anyone on the same Wi-Fi can reach the dev server.
    host: 'localhost',
    port: 5173,
    strictPort: false,
    open: true,
    headers: {
      'Cache-Control': 'no-store',
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true,
    // Full-page renders (header + booking flow) are slow in jsdom.
    testTimeout: 20000,
  },
});
