import { watch } from "vue";
import { inBrowser, useData, type Theme } from "vitepress";
import DefaultTheme from "vitepress/theme";
import { KwenzioUI } from "kwenzio-ui";
import "./style.css";

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.use(KwenzioUI);
  },
  setup() {
    // VitePress marks dark mode with a .dark class; Kwenzio tokens read data-theme
    const { isDark } = useData();
    if (!inBrowser) return;
    watch(
      isDark,
      (dark) => {
        document.documentElement.dataset.theme = dark ? "dark" : "light";
      },
      { immediate: true },
    );
  },
} satisfies Theme;
