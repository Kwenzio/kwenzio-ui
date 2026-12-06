import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { h, ref } from "vue";
import { render } from "vitest-browser-vue";
import { KwenzioUI } from "../../config";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, renderKw } from "../../test/render";
import KwToggleButton from "./KwToggleButton.vue";

describe("KwToggleButton", () => {
  it("toggles v-model and aria-pressed with Enter", async () => {
    const value = ref(false);
    const screen = await render(
      { setup: () => () => h(KwToggleButton, { onLabel: "Bold", offLabel: "Bold", modelValue: value.value, "onUpdate:modelValue": (v: boolean) => (value.value = v) }) },
      { global: { plugins: [KwenzioUI] } },
    );
    await userEvent.tab();
    const button = screen.getByRole("button", { name: "Bold" });
    await expect.element(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    expect(value.value).toBe(true);
    await expect.element(button).toHaveAttribute("aria-pressed", "true");
  });

  it("fills with the primary color when on", async () => {
    const screen = await renderKw(KwToggleButton, { onLabel: "On", offLabel: "Off", modelValue: true });
    const root = kwRoot(screen.container, "toggle-button");
    expect(root.className).toContain("bg-kw-primary");
    expect(root.className).toContain("focus-visible:outline-kw-focus");
  });

  it("forwards the default slot", async () => {
    const screen = await renderKw(KwToggleButton, { "aria-label": "Bold" }, { default: () => h("b", "B") });
    expect(kwRoot(screen.container, "toggle-button").querySelector("b")?.textContent).toBe("B");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwToggleButton, { onLabel: "On", offLabel: "Off" });
    await expectNoAxeViolations(screen.container);
  });
});
