import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

const external = [
  /^vue($|\/)/,
  /^primevue($|\/)/,
  /^@primevue\//,
  /^@primeuix\//,
];

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: {
        index: fileURLToPath(new URL("./src/index.ts", import.meta.url)),
      },
      formats: ["es"],
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    rolldownOptions: {
      external,
    },
    minify: false,
    sourcemap: false,
    copyPublicDir: false,
  },
});
