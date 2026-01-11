import { defineConfig } from "vite";
import { resolve } from "path";
import react from "@vitejs/plugin-react";

export default defineConfig(() => {
  // 构建模式：构建库
  return {
    plugins: [react()],
    build: {
      lib: {
        entry: {
          index: resolve(__dirname, "src/index.ts"),
          tokens: resolve(__dirname, "src/tokens/index.ts"),
          web: resolve(__dirname, "src/web/index.ts"),
          mobile: resolve(__dirname, "src/mobile/index.ts"),
        },
        formats: ["es", "cjs"],
        fileName: (format, entryName) => {
          const ext = format === "es" ? "mjs" : "cjs";
          return `${entryName}/index.${ext}`;
        },
      },
      rollupOptions: {
        external: ["react", "react-dom", "react-native"],
        output: {
          preserveModules: false,
          sourcemap: true,
          globals: {
            react: "React",
            "react-dom": "ReactDOM",
          },
        },
      },
      outDir: "dist",
      emptyOutDir: true,
      sourcemap: true,
      minify: false,
    },
  };
});
