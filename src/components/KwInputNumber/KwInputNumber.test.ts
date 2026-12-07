import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { h, ref } from "vue";
import { render } from "vitest-browser-vue";
import { KwenzioUI } from "../../config";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwInputNumber from "./KwInputNumber.vue";

describe("KwInputNumber", () => {
  it("changes v-model with the arrow keys", async () => {
    const value = ref(5);
    const screen = await render(
      { setup: () => () => h(KwInputNumber, { "aria-label": "Seats", modelValue: value.value, "onUpdate:modelValue": (v: number) => (value.value = v) }) },
      { global: { plugins: [KwenzioUI] } },
    );
    await userEvent.tab();
    await expect.element(screen.getByRole("spinbutton", { name: "Seats" })).toHaveFocus();
    await userEvent.keyboard("{ArrowUp}");
    expect(value.value).toBe(6);
  });

  it("styles the inner input with the KwInputText preset", async () => {
    const screen = await renderKw(KwInputNumber, { "aria-label": "Seats" });
    const input = kwRoot(screen.container, "input-text");
    expect(input.tagName).toBe("INPUT");
    expect(input.className).toContain("border-kw-border-strong");
  });

  it("uses Lucide's icons, unless the user gives a slot or a class", async () => {
    const screen = await renderKw(KwInputNumber, { "aria-label": "A", showButtons: true, showClear: true, modelValue: 1 });
    const root = kwRoot(screen.container, "input-number");
    expect(kwSection(root, "incrementIcon")?.classList).toContain("lucide-chevron-up");
    expect(kwSection(root, "decrementIcon")?.classList).toContain("lucide-chevron-down");
    expect(kwSection(root, "clearIcon")?.classList).toContain("lucide-x");
    screen.unmount();

    const custom = await renderKw(
      KwInputNumber,
      { "aria-label": "B", showButtons: true, incrementButtonIcon: "my-up" },
      { decrementicon: () => h("i", { class: "my-down" }) },
    );
    expect(custom.container.querySelector("span.my-up")).not.toBeNull();
    expect(custom.container.querySelector("i.my-down")).not.toBeNull();
    expect(custom.container.querySelector(".lucide")).toBeNull();
  });

  it("clears the value with the clear icon", async () => {
    const value = ref<number | null>(5);
    const screen = await render(
      { setup: () => () => h(KwInputNumber, { "aria-label": "Seats", showClear: true, modelValue: value.value, "onUpdate:modelValue": (v: number | null) => (value.value = v) }) },
      { global: { plugins: [KwenzioUI] } },
    );
    await userEvent.click(screen.container.querySelector<SVGElement>(".lucide-x")!);
    expect(value.value).toBeNull();
  });

  it("gives the inner input the focus ring of KwInputText", async () => {
    const screen = await renderKw(KwInputNumber, { "aria-label": "Seats" });
    await userEvent.tab();
    await expect.element(screen.getByRole("spinbutton", { name: "Seats" })).toHaveFocus();
    expect(kwRoot(screen.container, "input-text").className).toContain("focus-visible:outline-kw-focus");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwInputNumber, { "aria-label": "Seats", showButtons: true, modelValue: 1 });
    await expectNoAxeViolations(screen.container);
  });
});
