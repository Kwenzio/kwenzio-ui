import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwSelect from "./KwSelect.vue";

const options = ["Nairobi", "Lagos", "Accra"];
const overlay = () => document.querySelector<HTMLElement>('[data-kw-section="overlay"]');
const optionEls = () => [...document.querySelectorAll<HTMLElement>('[data-kw-section="option"]')];

describe("KwSelect", () => {
  it("renders a combobox that looks like a field", async () => {
    const screen = await renderKw(KwSelect, { options, placeholder: "City", "aria-label": "City" });
    const root = kwRoot(screen.container, "select");
    expect(root.className).toContain("border-kw-border-strong");
    const combobox = screen.getByRole("combobox", { name: "City" }).element();
    expect(combobox.getAttribute("aria-expanded")).toBe("false");
    expect(kwSection(root, "label")?.getAttribute("data-p")).toContain("placeholder");
    expect(kwSection(root, "dropdownIcon")?.getAttribute("class")).toContain("lucide-chevron-down");
  });

  it("opens with the keyboard, moves with the arrows and selects with Enter", async () => {
    const onUpdate = vi.fn();
    const screen = await renderKw(KwSelect, { options, "aria-label": "City", "onUpdate:modelValue": onUpdate });
    const combobox = screen.getByRole("combobox", { name: "City" });
    await userEvent.click(combobox);
    await expect.poll(overlay).not.toBeNull();
    expect(combobox.element().getAttribute("aria-expanded")).toBe("true");
    await userEvent.keyboard("{ArrowDown}");
    await expect.poll(() => optionEls()[0]?.getAttribute("data-p-focused")).toBe("true");
    await userEvent.keyboard("{ArrowDown}");
    await expect.poll(() => optionEls()[1]?.getAttribute("data-p-focused")).toBe("true");
    expect(optionEls()[1].className).toContain("data-[p-focused=true]:bg-kw-surface");
    await userEvent.keyboard("{Enter}");
    expect(onUpdate).toHaveBeenCalledWith("Lagos");
    await expect.poll(overlay).toBeNull();
  });

  it("closes on Escape", async () => {
    const screen = await renderKw(KwSelect, { options, "aria-label": "City" });
    await userEvent.click(screen.getByRole("combobox", { name: "City" }));
    await expect.poll(overlay).not.toBeNull();
    await userEvent.keyboard("{Escape}");
    await expect.poll(overlay).toBeNull();
  });

  it("marks the selected option", async () => {
    const screen = await renderKw(KwSelect, { options, modelValue: "Accra", "aria-label": "City" });
    await userEvent.click(screen.getByRole("combobox", { name: "City" }));
    await expect.poll(overlay).not.toBeNull();
    expect(optionEls()[2].getAttribute("aria-selected")).toBe("true");
    expect(optionEls()[2].getAttribute("data-p-selected")).toBe("true");
  });

  it("uses Lucide icons for clear, loading and filter, and the user's slots", async () => {
    const clear = await renderKw(KwSelect, { options, modelValue: "Lagos", showClear: true, "aria-label": "City" });
    const icon = kwSection(kwRoot(clear.container, "select"), "clearIcon");
    expect(icon?.getAttribute("class")).toContain("lucide-x");

    const loading = await renderKw(KwSelect, { options, loading: true, "aria-label": "City" });
    expect(kwSection(kwRoot(loading.container, "select"), "loadingIcon")?.getAttribute("class")).toContain("animate-spin");

    const slot = await renderKw(
      KwSelect,
      { options, "aria-label": "City" },
      { dropdownicon: (scope) => h("svg", { ...scope, "data-testid": "mine" }) },
    );
    const mine = slot.getByTestId("mine").element();
    expect(mine.getAttribute("data-kw-section")).toBe("dropdownIcon");
    expect(slot.container.querySelector(".lucide")).toBeNull();
  });

  it("shows the focus ring on the field when the combobox has keyboard focus", async () => {
    const screen = await renderKw(KwSelect, { options, "aria-label": "City" });
    await userEvent.tab();
    await expect.element(screen.getByRole("combobox", { name: "City" })).toHaveFocus();
    expect(kwRoot(screen.container, "select").className).toContain("has-[:focus-visible]:outline-kw-focus");
  });

  it("has no axe violations, closed and open", async () => {
    const screen = await renderKw(KwSelect, { options, filter: true, "aria-label": "City" });
    await expectNoAxeViolations(screen.container);
    await userEvent.click(screen.getByRole("combobox", { name: "City" }));
    await expect.poll(overlay).not.toBeNull();
    expect(overlay()?.querySelector("input")?.getAttribute("aria-label")).toBe("Search");
    // PrimeVue's focus guards: aria-hidden spans with tabindex, which move the focus back
    await expectNoAxeViolations(overlay()!, ["aria-hidden-focus"]);
  });
});
