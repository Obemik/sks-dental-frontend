import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Порт 3000 вказано в CLIENT_URL бекенда (CORS).
// strictPort: якщо порт зайнятий, Vite покаже помилку, а не перейде на інший.
export default defineConfig({
  plugins: [react()],
  server: { port: 3000, strictPort: true },
  preview: { port: 3000, strictPort: true },
});
