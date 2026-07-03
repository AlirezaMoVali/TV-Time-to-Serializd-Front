import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/migrate": {
        target: "http://localhost:8080",
        changeOrigin: true,
      },
      "/tvtime": {
        target: "http://localhost:8080",
        changeOrigin: true,
      },
    },
  },
});
