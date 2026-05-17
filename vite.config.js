import { defineConfig } from 'vite';
  import react from '@vitejs/plugin-react';

  export default defineConfig({
    plugins: [react()],
    server: {
      port: 3000,
      // Proxy forwards /api/internships to Internshala to bypass browser CORS
      proxy: {
        '/api/internships': {
          target: 'https://internshala.com',
          changeOrigin: true,
          rewrite: () => '/hiring/search',
        },
      },
    },
  });
  