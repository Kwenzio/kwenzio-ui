import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { h, ref } from "vue";
import { render } from "vitest-browser-vue";
import { KwenzioUI } from "../../config";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, renderKw } from "../../test/render";
import KwInputText from "./KwInputText.vue";

describe("KwInputText", () => {
  it("updates v-model as the user types", async () => {
    const value = ref("");
    const screen = await render(
      { setup: () => () => h(KwInputText, { "aria-label": "Name", modelValue: value.value, "onUpdate:modelValue": (v: string) => (value.value = v) }) },
      { global: { plugins: [KwenzioUI] } },
    );
    await userEvent.type(screen.getByRole("textbox", { name: "Name" }), "Jane");
    expect(value.value).toBe("Jane");
  });

  it("puts the hooks and the field styles on the input", async () => {
    const screen = await renderKw(KwInputText, { "aria-label": "Name" });
    const root = kwRoot(screen.container, "input-text");
    expect(root.tagName).toBe("INPUT");
    expect(root.getAttribute("data-kw-section")).toBe("root");
    expect(root.className).toContain("border-kw-border-strong");
    expect(root.className).toContain("focus-visible:outline-kw-focus");
  });

  it("shows invalid, size and fluid in data-p for the styles", async () => {
    const screen = await renderKw(KwInputText, { "aria-label": "Name", invalid: true, size: "small", fluid: true });
    const dataP = kwRoot(screen.container, "input-text").getAttribute("data-p");
    expect(dataP).toContain("invalid");
    expect(dataP).toContain("small");
    expect(dataP).toContain("fluid");
  });

  it("is focusable with Tab, and not when disabled", async () => {
    const screen = await renderKw(KwInputText, { "aria-label": "Name" });
    await userEvent.tab();
    await expect.element(screen.getByRole("textbox")).toHaveFocus();
    const disabled = await renderKw(KwInputText, { "aria-label": "Off", disabled: true });
    await expect.element(disabled.getByRole("textbox", { name: "Off" })).toBeDisabled();
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwInputText, { "aria-label": "Name", invalid: true });
    await expectNoAxeViolations(screen.container);
  });
});
