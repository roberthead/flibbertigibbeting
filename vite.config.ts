import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// `vite` (dev) serves index.html + demo/; `vite build` emits the library only.
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: 'index',
    },
    rollupOptions: {
      external: ['react', 'react/jsx-runtime'],
    },
  },
  test: {
    environment: 'jsdom',
  },
});
