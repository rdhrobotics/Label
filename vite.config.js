import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative base ensures assets resolve properly on GitHub Pages (<user>.github.io/<repo>/)
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
