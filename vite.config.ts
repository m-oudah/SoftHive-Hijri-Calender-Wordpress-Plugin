import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Output to 'dist' folder which the PHP file expects
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        // Force specific filenames to make it easier for PHP to enqueue (no hashes)
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name].[ext]'
      }
    }
  }
});
