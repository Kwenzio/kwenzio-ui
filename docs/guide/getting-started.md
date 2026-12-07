# Getting started

## Install

Your app must already use Vue 3.5 and Tailwind CSS v4. Then add kwenzio-ui:

::: code-group

```sh [pnpm]
pnpm add kwenzio-ui
```

```sh [npm]
npm install kwenzio-ui
```

```sh [bun]
bun add kwenzio-ui
```

```sh [yarn]
yarn add kwenzio-ui primevue@^4.5.0
```

:::

`vue` and `primevue` are peer dependencies. pnpm, npm and bun install PrimeVue 4 for you, if your app does not have it. Yarn does not install peer dependencies, so the Yarn command adds PrimeVue too.

::: warning
If you add PrimeVue yourself, write `primevue@^4.5.0`. A plain `primevue` installs PrimeVue 5, which kwenzio-ui does not support.
:::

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
