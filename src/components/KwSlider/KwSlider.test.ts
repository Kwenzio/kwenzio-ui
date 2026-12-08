import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { h, ref } from "vue";
import { render } from "vitest-browser-vue";
import { KwenzioUI } from "../../config";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwSlider from "./KwSlider.vue";

describe("KwSlider", () => {
  it("changes v-model with the arrow keys", async () => {
    const value = ref(50);
    const screen = await render(
      { setup: () => () => h(KwSlider, { ariaLabel: "Volume", modelValue: value.value, "onUpdate:modelValue": (v: number) => (value.value = v) }) },
      { global: { plugins: [KwenzioUI] } },
    );
    await userEvent.tab();
    const handle = screen.getByRole("slider", { name: "Volume" });
    await expect.element(handle).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(value.value).toBe(51);
    await expect.element(handle).toHaveAttribute("aria-valuenow", "51");
  });

  it("gives the handle the focus ring, and puts the orientation in data-p", async () => {
    const screen = await renderKw(KwSlider, { ariaLabel: "Volume", modelValue: 20 });
    const root = kwRoot(screen.container, "slider");
    expect(root.getAttribute("data-p")).toContain("horizontal");
    expect(kwSection(root, "handle")?.className).toContain("focus-visible:outline-kw-focus");
    expect(kwSection(root, "range")?.className).toContain("bg-kw-primary");
    screen.unmount();

    const vertical = await renderKw(KwSlider, { ariaLabel: "Volume", orientation: "vertical" });
    expect(kwRoot(vertical.container, "slider").getAttribute("data-p")).toContain("vertical");
    await expect.element(vertical.getByRole("slider")).toHaveAttribute("aria-orientation", "vertical");
  });

  it("has 2 handles in range mode", async () => {
    const screen = await renderKw(KwSlider, { range: true, modelValue: [20, 80], ariaLabel: "Price" });
    const root = kwRoot(screen.container, "slider");
    expect(kwSection(root, "startHandler")?.getAttribute("aria-valuenow")).toBe("20");
    expect(kwSection(root, "endHandler")?.getAttribute("aria-valuenow")).toBe("80");
  });

  // a Kwenzio fix: PrimeVue keeps the handle in the tab order
  it("is dimmed and has no focusable handle when disabled", async () => {
    const screen = await renderKw(KwSlider, { ariaLabel: "Volume", disabled: true });
    const root = kwRoot(screen.container, "slider");
    expect(root.className).toContain("opacity-50");
    const handle = kwSection(root, "handle")!;
    expect(handle.getAttribute("tabindex")).toBe("-1");
    expect(handle.getAttribute("aria-disabled")).toBe("true");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwSlider, { ariaLabel: "Volume", modelValue: 30 });
    await expectNoAxeViolations(screen.container);
    screen.unmount();
    const range = await renderKw(KwSlider, { range: true, modelValue: [20, 80], ariaLabel: "Price" });
    await expectNoAxeViolations(range.container);
  });
});
