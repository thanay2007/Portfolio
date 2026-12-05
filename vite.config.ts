import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

import chat from "./api/chat.js";

const chatApi: Plugin = {
  name: "portfolio-chat",
  configResolved(config) {
    const env = loadEnv(config.mode, config.envDir, "GROQ_");
    process.env.GROQ_API_KEY ??= env.GROQ_API_KEY || "";
  },
  configureServer(server) { server.middlewares.use("/api/chat", chat); },
  configurePreviewServer(server) { server.middlewares.use("/api/chat", chat); },
};
export default defineConfig({
  plugins: [react(), chatApi],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'three': ['three', 'three-stdlib'],
          'react-three': ['@react-three/fiber', '@react-three/drei'],
          'gsap': ['gsap'],
          'vendor': ['react', 'react-dom', 'react-router-dom']
        }
      }
    },
    chunkSizeWarningLimit: 1000,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    }
  },
  optimizeDeps: {
    include: ['three', 'gsap', 'lenis']
  }
});
