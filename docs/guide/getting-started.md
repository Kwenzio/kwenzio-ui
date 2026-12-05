# Getting started

## Install

```sh
pnpm add kwenzio-ui primevue vue
```

`vue` and `primevue` are peer dependencies. Use PrimeVue 4, not PrimeVue 5.

## Add the styles

Your app must use Tailwind CSS v4. Import the Kwenzio theme after Tailwind:

```css
@import "tailwindcss";
@import "kwenzio-ui/theme.css";
```

## Install the plugin

`KwenzioUI` also installs PrimeVue for you, in unstyled mode:

```ts
import { createApp } from "vue";
import { KwenzioUI } from "kwenzio-ui";
import App from "./App.vue";
import "./styles.css";

createApp(App).use(KwenzioUI).mount("#app");
```
