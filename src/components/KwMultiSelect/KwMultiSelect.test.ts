import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwMultiSelect from "./KwMultiSelect.vue";

const options = ["Nairobi", "Lagos", "Accra"];
const overlay = () => document.querySelector<HTMLElement>('[data-kw-section="overlay"]');
const optionEls = () => [...document.querySelectorAll<HTMLElement>('[data-kw-section="option"]')];
// the combobox is a hidden input, so a click goes to the dropdown part
const open = async (container: HTMLElement) => {
  await userEvent.click(kwSection(kwRoot(container, "multi-select"), "dropdown")!);
  await expect.poll(overlay).not.toBeNull();
};

describe("KwMultiSelect", () => {
  it("renders a combobox that looks like a field", async () => {
    const screen = await renderKw(KwMultiSelect, { options, placeholder: "Cities", "aria-label": "Cities" });
    const root = kwRoot(screen.container, "multi-select");
    expect(root.className).toContain("border-kw-border-strong");
    const combobox = screen.getByRole("combobox", { name: "Cities" }).element();
    expect(combobox.getAttribute("aria-expanded")).toBe("false");
    expect(kwSection(root, "label")?.getAttribute("data-p")).toContain("placeholder");
    expect(kwSection(root, "dropdownIcon")?.getAttribute("class")).toContain("lucide-chevron-down");
  });

  it("toggles options with the keyboard and keeps the list open", async () => {
    const onUpdate = vi.fn();
    const screen = await renderKw(KwMultiSelect, { options, "aria-label": "Cities", "onUpdate:modelValue": onUpdate });
    screen.getByRole("combobox", { name: "Cities" }).element().focus();
    await userEvent.keyboard("{ArrowDown}");
    await expect.poll(overlay).not.toBeNull();
    await userEvent.keyboard("{ArrowDown}");
    await expect.poll(() => optionEls().findIndex((o) => o.getAttribute("data-p-focused") === "true")).toBe(0);
    await userEvent.keyboard("{ArrowDown}");
    await userEvent.keyboard("{Enter}");
    expect(onUpdate).toHaveBeenLastCalledWith(["Lagos"]);
    expect(overlay()).not.toBeNull();
    await userEvent.keyboard("{Escape}");
    await expect.poll(overlay).toBeNull();
  });

  it("shows a Lucide check in the checkboxes of the selected options", async () => {
    const screen = await renderKw(KwMultiSelect, { options, modelValue: ["Accra"], "aria-label": "Cities" });
    await open(screen.container);
    const accra = optionEls()[2];
    expect(accra.getAttribute("aria-selected")).toBe("true");
    const check = accra.querySelector('[data-kw-name="checkbox"] [data-kw-section="icon"]');
    expect(check?.getAttribute("class")).toContain("lucide-check");
    expect(optionEls()[0].querySelector('[data-kw-section="icon"]')).toBeNull();
  });

  it("selects all with the header checkbox", async () => {
    const onUpdate = vi.fn();
    const screen = await renderKw(KwMultiSelect, { options, "aria-label": "Cities", "onUpdate:modelValue": onUpdate });
    await open(screen.container);
    const all = overlay()!.querySelector<HTMLInputElement>('[data-kw-section="header"] input[type="checkbox"]')!;
    await userEvent.click(all);
    expect(onUpdate).toHaveBeenLastCalledWith(options);
  });

  it("shows chips that the X icon removes", async () => {
    const onUpdate = vi.fn();
    const screen = await renderKw(KwMultiSelect, {
      options,
      modelValue: ["Nairobi", "Lagos"],
      display: "chip",
      "aria-label": "Cities",
      "onUpdate:modelValue": onUpdate,
    });
    const root = kwRoot(screen.container, "multi-select");
    expect(kwSection(root, "label")?.getAttribute("data-p")).toContain("has-chip");
    const chips = root.querySelectorAll('[data-kw-name="chip"]');
    expect(chips).toHaveLength(2);
    const remove = chips[0].querySelector<SVGElement>('[data-kw-section="removeIcon"]')!;
    expect(remove.getAttribute("class")).toContain("lucide-x");
    remove.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(onUpdate).toHaveBeenLastCalledWith(["Lagos"]);
  });

  it("uses the user's icon slots", async () => {
    const screen = await renderKw(
      KwMultiSelect,
      { options, "aria-label": "Cities" },
      { dropdownicon: (scope) => h("svg", { ...scope, "data-testid": "mine" }) },
    );
    expect(screen.getByTestId("mine").element().getAttribute("data-kw-section")).toBe("dropdownIcon");
    expect(screen.container.querySelector(".lucide")).toBeNull();
  });

  it("shows the focus ring on the field when the combobox has keyboard focus", async () => {
    const screen = await renderKw(KwMultiSelect, { options, "aria-label": "Cities" });
    await userEvent.tab();
    await expect.element(screen.getByRole("combobox", { name: "Cities" })).toHaveFocus();
    expect(kwRoot(screen.container, "multi-select").className).toContain("has-[:focus-visible]:outline-kw-focus");
  });

  it("has no axe violations, closed and open", async () => {
    const screen = await renderKw(KwMultiSelect, { options, filter: true, display: "chip", modelValue: ["Lagos"], "aria-label": "Cities" });
    await expectNoAxeViolations(screen.container);
    await open(screen.container);
    expect(optionEls()[0].querySelector("input")?.getAttribute("aria-hidden")).toBe("true");
    // focus guards: aria-hidden spans with tabindex. Option checkboxes: tabindex -1 and
    // aria-hidden, so no key or screen reader reaches them, but axe counts them as nested
    await expectNoAxeViolations(overlay()!, ["aria-hidden-focus", "nested-interactive"]);
  });
});
