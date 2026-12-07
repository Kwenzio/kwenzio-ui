import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { h, ref } from "vue";
import { render } from "vitest-browser-vue";
import { KwenzioUI } from "../../config";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwCheckbox from "./KwCheckbox.vue";

describe("KwCheckbox", () => {
  it("toggles v-model with Space", async () => {
    const value = ref(false);
    const screen = await render(
      { setup: () => () => h(KwCheckbox, { "aria-label": "Terms", binary: true, modelValue: value.value, "onUpdate:modelValue": (v: boolean) => (value.value = v) }) },
      { global: { plugins: [KwenzioUI] } },
    );
    await userEvent.tab();
    await expect.element(screen.getByRole("checkbox", { name: "Terms" })).toHaveFocus();
    await userEvent.keyboard(" ");
    expect(value.value).toBe(true);
  });

  it("uses Lucide's Check and Minus icons", async () => {
    const checked = await renderKw(KwCheckbox, { "aria-label": "A", binary: true, modelValue: true });
    const icon = kwSection(kwRoot(checked.container, "checkbox"), "icon");
    expect(icon?.classList).toContain("lucide-check");
    expect(icon?.getAttribute("aria-hidden")).toBe("true");
    checked.unmount();
    const mixed = await renderKw(KwCheckbox, { "aria-label": "B", binary: true, indeterminate: true });
    expect(kwSection(kwRoot(mixed.container, "checkbox"), "icon")?.classList).toContain("lucide-minus");
    mixed.unmount();
    const off = await renderKw(KwCheckbox, { "aria-label": "C", binary: true });
    expect(kwSection(kwRoot(off.container, "checkbox"), "icon")).toBeNull();
  });

  it("gives a custom icon slot the state and the icon styles", async () => {
    const screen = await renderKw(KwCheckbox, { "aria-label": "A", binary: true, modelValue: true }, {
      icon: ({ checked, ...attrs }) => (checked ? h("svg", { ...attrs, class: ["my-icon", attrs.class] }) : null),
    });
    const icon = screen.container.querySelector("svg.my-icon");
    expect(icon?.getAttribute("data-kw-section")).toBe("icon");
    expect(screen.container.querySelector(".lucide-check")).toBeNull();
  });

  it("fills the box when checked or indeterminate", async () => {
    const off = await renderKw(KwCheckbox, { "aria-label": "A", binary: true });
    expect(kwSection(kwRoot(off.container, "checkbox"), "box")?.className).toContain("border-kw-border-strong");
    off.unmount();
    const mixed = await renderKw(KwCheckbox, { "aria-label": "B", binary: true, indeterminate: true });
    expect(kwSection(kwRoot(mixed.container, "checkbox"), "box")?.className).toContain("bg-kw-primary");
  });

  it("is not focusable when disabled", async () => {
    const screen = await renderKw(KwCheckbox, { "aria-label": "Off", binary: true, disabled: true });
    await expect.element(screen.getByRole("checkbox", { name: "Off" })).toBeDisabled();
  });

  it("shows the focus ring on the box when the input has keyboard focus", async () => {
    const screen = await renderKw(KwCheckbox, { "aria-label": "Terms", binary: true });
    await userEvent.tab();
    await expect.element(screen.getByRole("checkbox", { name: "Terms" })).toHaveFocus();
    const root = kwRoot(screen.container, "checkbox");
    expect(kwSection(root, "input")?.className).toContain("peer");
    expect(kwSection(root, "box")?.className).toContain("peer-focus-visible:outline-kw-focus");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwCheckbox, { "aria-label": "Terms", binary: true, modelValue: true, invalid: true });
    await expectNoAxeViolations(screen.container);
  });
});
