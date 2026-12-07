import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { h, ref } from "vue";
import { render } from "vitest-browser-vue";
import { KwenzioUI } from "../../config";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwRadioButton from "./KwRadioButton.vue";

// a radio group of 3 plans with v-model
const group = (value: { value: string }) => ({
  setup: () => () =>
    h("div", { role: "radiogroup", "aria-label": "Plan" },
      ["free", "pro", "team"].map((p) =>
        h(KwRadioButton, { "aria-label": p, name: "plan", value: p, modelValue: value.value, "onUpdate:modelValue": (v: string) => (value.value = v) }),
      ),
    ),
});

describe("KwRadioButton", () => {
  it("changes v-model with the arrow keys", async () => {
    const value = ref("free");
    const screen = await render(group(value), { global: { plugins: [KwenzioUI] } });
    await userEvent.tab();
    await expect.element(screen.getByRole("radio", { name: "free" })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect.element(screen.getByRole("radio", { name: "pro" })).toHaveFocus();
    expect(value.value).toBe("pro");
  });

  it("shows checked in data-p for the box and the dot", async () => {
    const screen = await renderKw(KwRadioButton, { "aria-label": "Pro", value: "pro", modelValue: "pro" });
    const root = kwRoot(screen.container, "radio-button");
    expect(kwSection(root, "box")?.getAttribute("data-p")).toContain("checked");
    expect(kwSection(root, "icon")?.className).toContain("data-[p~=checked]:scale-100");
  });

  it("is disabled with the disabled prop", async () => {
    const screen = await renderKw(KwRadioButton, { "aria-label": "Off", value: "a", disabled: true });
    await expect.element(screen.getByRole("radio", { name: "Off" })).toBeDisabled();
  });

  it("shows the focus ring on the box when the input has keyboard focus", async () => {
    const screen = await renderKw(KwRadioButton, { "aria-label": "Pro", value: "pro" });
    await userEvent.tab();
    await expect.element(screen.getByRole("radio", { name: "Pro" })).toHaveFocus();
    const root = kwRoot(screen.container, "radio-button");
    expect(kwSection(root, "input")?.className).toContain("peer");
    expect(kwSection(root, "box")?.className).toContain("peer-focus-visible:outline-kw-focus");
  });

  it("has no axe violations", async () => {
    const screen = await render(group(ref("pro")), { global: { plugins: [KwenzioUI] } });
    await expectNoAxeViolations(screen.container);
  });
});
