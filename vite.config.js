import { defineConfig } from "vite";

export default defineConfig({
  base: "/hamilton-tatu-landing/",
  root: ".",
  server: {
    port: 3000,
    open: true,
    host: true
  },
  build: {
    outDir: "dist",
    minify: "esbuild",
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        manualChunks: undefined
      }
    }
  }
});
