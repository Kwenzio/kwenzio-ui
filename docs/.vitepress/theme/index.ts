import { watch } from "vue";
import { inBrowser, useData, type Theme } from "vitepress";
// without-fonts: the site uses the brand fonts (fonts.css), not Inter
import DefaultTheme from "vitepress/theme-without-fonts";
import { KwenzioUI } from "kwenzio-ui";
import "./fonts.css";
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
