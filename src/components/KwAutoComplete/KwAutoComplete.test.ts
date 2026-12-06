import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { defineComponent, h, ref } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwAutoComplete from "./KwAutoComplete.vue";

const cities = ["Accra", "Kampala", "Kigali", "Lagos"];
const overlay = () => document.querySelector<HTMLElement>('[data-kw-section="overlay"]');
const optionEls = () => [...document.querySelectorAll<HTMLElement>('[data-kw-section="option"]')];

// a parent that filters the suggestions, as an app does
const Demo = defineComponent({
  props: { onChange: Function },
  setup(props, { attrs }) {
    const value = ref();
    const suggestions = ref<string[]>([]);
    return () =>
      h(KwAutoComplete, {
        ...attrs,
        modelValue: value.value,
        suggestions: suggestions.value,
        "onUpdate:modelValue": (v: unknown) => {
          value.value = v;
          props.onChange?.(v);
        },
        onComplete: (e: { query: string }) => {
          suggestions.value = cities.filter((c) => c.toLowerCase().includes(e.query.toLowerCase()));
        },
      });
  },
});

describe("KwAutoComplete", () => {
  it("renders a combobox input with the field styles", async () => {
    const screen = await renderKw(KwAutoComplete, { suggestions: [], dropdown: true, "aria-label": "City" });
    const root = kwRoot(screen.container, "auto-complete");
    const input = screen.getByRole("combobox", { name: "City" }).element();
    expect(input.getAttribute("data-kw-name")).toBe("input-text");
    expect(input.className).toContain("data-[p-has-dropdown=true]:rounded-e-none");
    const dropdown = kwSection(root, "dropdown")!;
    expect(dropdown.getAttribute("aria-label")).toBe("Show options");
    expect(kwSection(root, "dropdownIcon")?.getAttribute("class")).toContain("lucide-chevron-down");
  });

  it("shows suggestions as the user types and selects one with the keyboard", async () => {
    const onChange = vi.fn();
    const screen = await renderKw(Demo, { "aria-label": "City", delay: 0, onChange });
    const input = screen.getByRole("combobox", { name: "City" });
    await userEvent.type(input, "ka");
    await expect.poll(() => optionEls().map((o) => o.textContent)).toEqual(["Kampala"]);
    expect(input.element().getAttribute("aria-expanded")).toBe("true");
    await userEvent.keyboard("{ArrowDown}");
    await expect.poll(() => optionEls()[0]?.getAttribute("data-p-focused")).toBe("true");
    await userEvent.keyboard("{Enter}");
    expect(onChange).toHaveBeenLastCalledWith("Kampala");
    await expect.poll(overlay).toBeNull();
  });

  it("closes on Escape", async () => {
    const screen = await renderKw(Demo, { "aria-label": "City", delay: 0 });
    await userEvent.type(screen.getByRole("combobox", { name: "City" }), "a");
    await expect.poll(overlay).not.toBeNull();
    await userEvent.keyboard("{Escape}");
    await expect.poll(overlay).toBeNull();
  });

  it("shows chips in multiple mode, and the X removes one", async () => {
    const onUpdate = vi.fn();
    const screen = await renderKw(KwAutoComplete, {
      suggestions: [],
      multiple: true,
      modelValue: ["Lagos", "Accra"],
      "aria-label": "Cities",
      "onUpdate:modelValue": onUpdate,
    });
    const root = kwRoot(screen.container, "auto-complete");
    expect(kwSection(root, "inputMultiple")?.className).toContain("border-kw-border-strong");
    const chips = root.querySelectorAll('[data-kw-name="chip"]');
    expect(chips).toHaveLength(2);
    const remove = chips[1].querySelector<SVGElement>('[data-kw-section="removeIcon"]')!;
    expect(remove.getAttribute("class")).toContain("lucide-x");
    remove.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(onUpdate).toHaveBeenLastCalledWith(["Lagos"]);
  });

  it("moves a visible focus to the chips with the arrow keys", async () => {
    const onUpdate = vi.fn();
    const screen = await renderKw(KwAutoComplete, {
      suggestions: [],
      multiple: true,
      modelValue: ["Lagos", "Accra"],
      "aria-label": "Cities",
      "onUpdate:modelValue": onUpdate,
    });
    await userEvent.click(screen.getByRole("combobox", { name: "Cities" }));
    await userEvent.keyboard("{ArrowLeft}");
    const chips = [...screen.container.querySelectorAll<HTMLElement>('[data-kw-name="chip"]')];
    await expect.poll(() => chips[1].getAttribute("data-p-focused")).toBe("true");
    expect(chips[1].className).toContain("data-[p-focused=true]:outline-kw-focus");
    await userEvent.keyboard("{Backspace}");
    expect(onUpdate).toHaveBeenLastCalledWith(["Lagos"]);
  });

  it("uses Lucide icons for loading and clear, and the user's slots", async () => {
    const loading = await renderKw(KwAutoComplete, { suggestions: [], loading: true, "aria-label": "City" });
    expect(kwSection(kwRoot(loading.container, "auto-complete"), "loader")?.getAttribute("class")).toContain("animate-spin");

    const clear = await renderKw(KwAutoComplete, { suggestions: [], modelValue: "Lagos", showClear: true, "aria-label": "City" });
    expect(kwSection(kwRoot(clear.container, "auto-complete"), "clearIcon")?.getAttribute("class")).toContain("lucide-x");

    const slot = await renderKw(
      KwAutoComplete,
      { suggestions: [], dropdown: true, "aria-label": "City" },
      { dropdownicon: (scope) => h("svg", { ...scope, "data-testid": "mine" }) },
    );
    expect(slot.getByTestId("mine").element().getAttribute("data-kw-section")).toBe("dropdownIcon");
    expect(slot.container.querySelector(".lucide")).toBeNull();
  });

  it("has no axe violations, closed and open", async () => {
    const screen = await renderKw(Demo, { "aria-label": "City", dropdown: true, delay: 0 });
    await expectNoAxeViolations(screen.container);
    await userEvent.type(screen.getByRole("combobox", { name: "City" }), "a");
    await expect.poll(overlay).not.toBeNull();
    await expectNoAxeViolations(overlay()!);

    const many = await renderKw(KwAutoComplete, { suggestions: [], multiple: true, modelValue: ["Lagos"], "aria-label": "Cities" });
    // PrimeVue's chip list is a listbox with no name, and its input is in an option
    await expectNoAxeViolations(many.container, ["aria-input-field-name", "nested-interactive"]);
  });
});
