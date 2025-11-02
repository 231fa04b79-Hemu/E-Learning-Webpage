import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  base: "/",
  plugins: [react()],
  build: {
    // Increase warning limit so Vite doesn't warn for slightly bigger chunks
    chunkSizeWarningLimit: 1000, // in kB (default is 500)
    rollupOptions: {
      output: {
        // Manual chunking to split large vendor bundles into smaller pieces
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom')) {
              return 'vendor-react';
            }
            if (id.includes('@mui') || id.includes('@emotion') || id.includes('mdb-react-ui-kit')) {
              return 'vendor-mui';
            }
            if (id.includes('axios')) {
              return 'vendor-axios';
            }
            // fallback for other node_modules
            return 'vendor';
          }
        },
      },
    },
  },
});
