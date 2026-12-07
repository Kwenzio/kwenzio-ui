import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwListbox from "./KwListbox.vue";

const options = ["Nairobi", "Lagos", "Accra"];
const optionEls = (el: HTMLElement) => [...el.querySelectorAll<HTMLElement>('[data-kw-section="option"]')];

describe("KwListbox", () => {
  it("renders a listbox with the options", async () => {
    const screen = await renderKw(KwListbox, { options, "aria-label": "City" });
    const root = kwRoot(screen.container, "listbox");
    expect(root.className).toContain("border-kw-border-strong");
    const list = screen.getByRole("listbox", { name: "City" }).element();
    expect(list.getAttribute("data-kw-section")).toBe("list");
    expect(optionEls(root)).toHaveLength(3);
  });

  it("moves with the arrows and selects with Enter", async () => {
    const onUpdate = vi.fn();
    const screen = await renderKw(KwListbox, { options, "aria-label": "City", "onUpdate:modelValue": onUpdate });
    const root = kwRoot(screen.container, "listbox");
    await userEvent.keyboard("{Tab}");
    await expect.poll(() => document.activeElement?.getAttribute("role")).toBe("listbox");
    await userEvent.keyboard("{ArrowDown}");
    await expect.poll(() => optionEls(root)[1].getAttribute("data-p-focused")).toBe("true");
    await userEvent.keyboard("{Enter}");
    expect(onUpdate).toHaveBeenLastCalledWith("Lagos");
    expect(optionEls(root)[1].getAttribute("aria-selected")).toBe("true");
  });

  it("selects many options with multiple", async () => {
    const onUpdate = vi.fn();
    const screen = await renderKw(KwListbox, { options, multiple: true, "aria-label": "Cities", "onUpdate:modelValue": onUpdate });
    expect(screen.getByRole("listbox").element().getAttribute("aria-multiselectable")).toBe("true");
    const root = kwRoot(screen.container, "listbox");
    await userEvent.click(optionEls(root)[0]);
    await userEvent.click(optionEls(root)[2]);
    expect(onUpdate).toHaveBeenLastCalledWith(["Nairobi", "Accra"]);
  });

  it("shows the invalid state, and a Lucide filter icon or the user's slot", async () => {
    const invalid = await renderKw(KwListbox, { options, invalid: true, "aria-label": "City" });
    expect(kwRoot(invalid.container, "listbox").getAttribute("data-p")).toContain("invalid");

    const filter = await renderKw(KwListbox, { options, filter: true, "aria-label": "City" });
    const root = kwRoot(filter.container, "listbox");
    expect(kwSection(root, "filterIcon")?.getAttribute("class")).toContain("lucide-search");
    expect(root.querySelector("input")?.getAttribute("aria-label")).toBe("Search");

    const slot = await renderKw(
      KwListbox,
      { options, filter: true, "aria-label": "City" },
      { filtericon: (scope) => h("svg", { ...scope, "data-testid": "mine" }) },
    );
    expect(slot.getByTestId("mine").element().getAttribute("data-kw-section")).toBe("filterIcon");
  });

  it("shows the focus ring on the box when the list has keyboard focus", async () => {
    const screen = await renderKw(KwListbox, { options, "aria-label": "City" });
    await userEvent.tab();
    await expect.poll(() => document.activeElement?.getAttribute("role")).toBe("listbox");
    expect(kwRoot(screen.container, "listbox").className).toContain("has-[[role=listbox]:focus-visible]:outline-kw-focus");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwListbox, { options, filter: true, modelValue: "Lagos", "aria-label": "City" });
    // PrimeVue's focus guards: aria-hidden spans with tabindex, which move the focus on
    await expectNoAxeViolations(screen.container, ["aria-hidden-focus"]);
  });
});
