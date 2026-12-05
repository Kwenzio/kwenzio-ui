import { describe, expect, it, vi } from "vitest";
import { render } from "vitest-browser-vue";
import { createApp, defineComponent, h, type Plugin } from "vue";
import PrimeVue from "primevue/config";
import Button from "primevue/button";
import { KwenzioUI, type KwenzioConfig } from "./config";
import { usePassThrough } from "./composables/usePassThrough";
import type { PassThrough } from "./utils/pt";

// preset mock tests
vi.mock("./theme/primevue", () => ({
  primevuePT: { button: { root: { class: "preset-btn" } } },
}));
vi.mock("./theme/kwenzio", () => ({
  kwenzioPT: { testBox: { root: { class: "preset-box" } } },
}));

// test-only key
declare module "./config" {
  interface KwenzioGlobalPT {
    testBox?: PassThrough<"root", Record<string, never>>;
  }
}

const TestBox = defineComponent({
  setup() {
    const { ptm } = usePassThrough("testBox", () => undefined, () => ({}));
    return () => h("div", ptm("root"), "box");
  },
});

const App = defineComponent({
  props: { buttonPt: { type: Object, default: undefined } },
  setup: (props) => () => [
    h(Button, { label: "Save", pt: props.buttonPt }),
    h(TestBox),
  ],
});

async function setup(config?: KwenzioConfig, before: [Plugin, object][] = []) {
  const screen = await render(App, {
    global: { plugins: [...before, [KwenzioUI, config]] },
  });
  return {
    button: screen.getByRole("button").element() as HTMLElement,
    box: screen.getByText("box").element() as HTMLElement,
  };
}

describe("KwenzioUI", () => {
  it("installs PrimeVue unstyled and applies both presets by default", async () => {
    const { button, box } = await setup();
    expect(button.className).toBe("preset-btn");
    expect(button.classList).not.toContain("p-button"); // styled-mode class
    expect(box.className).toBe("preset-box");
  });

  it("does not apply the presets with `unstyled: true`", async () => {
    const { button, box } = await setup({ unstyled: true });
    expect(button.className).toBe("");
    expect(button.classList).not.toContain("p-button");
    expect(box.className).toBe("");
  });

  it("does not install PrimeVue with `primevue: false`", () => {
    const app = createApp({});
    app.use(KwenzioUI, { primevue: false });
    expect(app.config.globalProperties.$primevue).toBeUndefined();
  });

  it("still applies kwenzioPT with `primevue: false`", async () => {
    const screen = await render(TestBox, {
      global: { plugins: [[KwenzioUI, { primevue: false }]] },
    });
    expect(screen.getByText("box").element().className).toBe("preset-box");
  });

  it("applies no preset with `primevue: false, unstyled: true`", async () => {
    const app = createApp({});
    app.use(KwenzioUI, { primevue: false, unstyled: true });
    expect(app.config.globalProperties.$primevue).toBeUndefined();
    const screen = await render(TestBox, {
      global: { plugins: [[KwenzioUI, { primevue: false, unstyled: true }]] },
    });
    expect(screen.getByText("box").element().className).toBe("");
  });

  it("updates PrimeVue when the app already has it", async () => {
    const earlier = { pt: { button: { root: { class: "earlier-btn" } } } };
    const { button } = await setup(undefined, [[PrimeVue, earlier]]);
    expect(button.classList).not.toContain("p-button");
    expect(button.className).toBe("preset-btn earlier-btn");
  });

  it("adds the user's PrimeVue PT to the preset", async () => {
    const { button } = await setup({
      primevue: { pt: { button: { root: { class: "user-btn" } } } },
    });
    expect(button.className).toBe("preset-btn user-btn");
  });

  it("adds a local `pt` prop to the global PT", async () => {
    const screen = await render(App, {
      props: { buttonPt: { root: { class: "local-btn" } } },
      global: { plugins: [[KwenzioUI]] },
    });
    expect(screen.getByRole("button").element().className).toBe(
      "preset-btn local-btn",
    );
  });
});
