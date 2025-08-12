
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  root: ".",
  server: {
    port: 5173,
    proxy: {
      '/text-to-image': 'http://localhost:3001',
      '/image-to-text': 'http://localhost:3001',
      '/outputs': 'http://localhost:3001',
    }
  },
  build: {
    outDir: 'dist'
  }
});
