import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// When the backend is ready, proxy API calls: server: { proxy: { '/api': 'http://localhost:5000' } }
export default defineConfig({ plugins: [react()] });
