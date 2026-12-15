
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/myportfolio/",
  plugins: [
    react({
      jsxRuntime: "classic"
    })
  ],
  server: {
    proxy: {
      "/api": "http://localhost:5000"
    }
  }
});
