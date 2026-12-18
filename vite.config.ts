import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH is set by CI from the repo name (see .github/workflows/deploy.yml).
// Locally it defaults to "/".
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  build: { target: 'es2020', cssCodeSplit: false },
});
