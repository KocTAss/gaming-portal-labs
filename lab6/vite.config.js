import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Конфигурация сборщика Vite: подключён плагин для React (JSX, Fast Refresh)
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false
  }
});
