import { fileURLToPath, URL } from "node:url";
import { readFileSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";
import vue from "@vitejs/plugin-vue";

const external = [
  /^vue($|\/)/,
  /^primevue($|\/)/,
  /^@primevue\//,
  /^@primeuix\//,
  // a dependency: the user's bundler includes only the icons that are used
  /^@lucide\/vue($|\/)/,
];

// copy the theme CSS into dist/ unchanged, at the same relative path as in src/,
// so its @source "../" points at dist/ in the installed package
function copyTheme(): Plugin {
  return {
    name: "kwenzio:copy-theme",
    apply: "build",
    generateBundle() {
      const file = fileURLToPath(new URL("./src/theme/theme.css", import.meta.url));
      this.emitFile({
        type: "asset",
        fileName: "theme/theme.css",
        source: readFileSync(file, "utf8"),
      });
    },
  };
}

export default defineConfig({
  plugins: [vue(), copyTheme()],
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
