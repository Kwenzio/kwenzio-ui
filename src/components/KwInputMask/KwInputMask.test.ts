import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { h, ref } from "vue";
import { render } from "vitest-browser-vue";
import { KwenzioUI } from "../../config";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, renderKw } from "../../test/render";
import KwInputMask from "./KwInputMask.vue";

describe("KwInputMask", () => {
  it("formats the typed value with the mask and updates v-model", async () => {
    const value = ref("");
    const screen = await render(
      { setup: () => () => h(KwInputMask, { "aria-label": "Phone", mask: "(999) 999-9999", modelValue: value.value, "onUpdate:modelValue": (v: string) => (value.value = v) }) },
      { global: { plugins: [KwenzioUI] } },
    );
    const input = screen.getByRole("textbox", { name: "Phone" });
    await userEvent.click(input);
    await userEvent.keyboard("5551234567");
    await expect.element(input).toHaveValue("(555) 123-4567");
    await userEvent.tab();
    expect(value.value).toBe("(555) 123-4567");
  });

  it("has the KwInputText styles and its own data-kw-name", async () => {
    const screen = await renderKw(KwInputMask, { "aria-label": "Phone", mask: "999" });
    const input = kwRoot(screen.container, "input-mask");
    expect(input.tagName).toBe("INPUT");
    expect(input.className).toContain("border-kw-border-strong");
    expect(input.className).toContain("focus-visible:outline-kw-focus");
  });

  it("adds the user's pt to the root", async () => {
    const screen = await renderKw(KwInputMask, { "aria-label": "Phone", mask: "999", pt: { root: { class: "my-mask" } } });
    expect(kwRoot(screen.container, "input-mask").classList).toContain("my-mask");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwInputMask, { "aria-label": "Phone", mask: "(999) 999-9999", modelValue: "(555) 123-4567" });
    await expectNoAxeViolations(screen.container);
  });
});
