import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// If you deploy to a sub-folder (e.g. example.com/gym/), set base: '/gym/'.
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
