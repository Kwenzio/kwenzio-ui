import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, renderKw, type TestProps, type TestSlots } from "../../test/render";
import KwAccordion from "./KwAccordion.vue";
import KwAccordionContent from "./KwAccordionContent.vue";
import KwAccordionHeader from "./KwAccordionHeader.vue";
import KwAccordionPanel from "./KwAccordionPanel.vue";

// the KwAccordion markup, as a user writes it. The third panel is disabled
const panels = ["Plans", "Trial", "Export"];
const renderAccordion = (props: TestProps = {}, slots: TestSlots = {}) =>
  renderKw(KwAccordion, { value: "0", ...props }, {
    ...slots,
    default: () =>
      panels.map((name, i) =>
        h(KwAccordionPanel, { value: String(i), disabled: i === 2 }, () => [
          h(KwAccordionHeader, () => name),
          h(KwAccordionContent, () => `${name} answer`),
        ]),
      ),
  });

describe("KwAccordion", () => {
  it("renders buttons that control content regions", async () => {
    const screen = await renderAccordion();
    const root = kwRoot(screen.container, "accordion");
    expect(kwRoot(root, "accordion-panel").className).toContain("border-b");
    const plans = screen.getByRole("button", { name: "Plans" }).element();
    expect(plans.getAttribute("data-kw-name")).toBe("accordion-header");
    expect(plans.getAttribute("aria-expanded")).toBe("true");
    const region = screen.getByRole("region", { name: "Plans" }).element();
    expect(region.getAttribute("id")).toBe(plans.getAttribute("aria-controls"));
    expect(screen.getByRole("button", { name: "Export" }).element().hasAttribute("disabled")).toBe(true);
  });

  it("toggles a panel with a click and emits update:value", async () => {
    const onUpdate = vi.fn();
    const screen = await renderAccordion({ "onUpdate:value": onUpdate });
    await userEvent.click(screen.getByRole("button", { name: "Trial" }));
    expect(onUpdate).toHaveBeenLastCalledWith("1");
    await expect.poll(() => screen.getByRole("button", { name: "Trial" }).element().getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("button", { name: "Plans" }).element().getAttribute("aria-expanded")).toBe("false");
  });

  it("moves the focus with the arrows and toggles with Enter", async () => {
    const screen = await renderAccordion();
    await userEvent.keyboard("{Tab}");
    await expect.poll(() => document.activeElement?.textContent).toBe("Plans");
    await userEvent.keyboard("{ArrowDown}");
    await expect.poll(() => document.activeElement?.textContent).toBe("Trial");
    await userEvent.keyboard("{Enter}");
    await expect.poll(() => screen.getByRole("button", { name: "Trial" }).element().getAttribute("aria-expanded")).toBe("true");
  });

  it("shows Lucide toggle icons with the toggleicon styles, or the user's icons", async () => {
    const screen = await renderAccordion();
    const icons = [...kwRoot(screen.container, "accordion").querySelectorAll('[data-kw-section="toggleicon"]')];
    expect(icons[0].getAttribute("class")).toContain("lucide-chevron-up");
    expect(icons[1].getAttribute("class")).toContain("lucide-chevron-down");
    expect(icons[0].getAttribute("aria-hidden")).toBe("true");

    const slot = await renderAccordion({}, { expandicon: (scope) => h("svg", { ...scope, "data-testid": "plus" }) });
    expect(slot.getByTestId("plus").first().element().getAttribute("data-kw-section")).toBe("toggleicon");

    // PrimeVue's icon-class prop also replaces the Lucide icon
    const prop = await renderAccordion({ expandIcon: "my-icon" });
    expect(kwRoot(prop.container, "accordion").querySelector("span.my-icon")).toBeTruthy();
  });

  it("shows the focus ring on the header button", async () => {
    const screen = await renderAccordion();
    await userEvent.tab();
    const header = screen.getByRole("button", { name: "Plans" });
    await expect.element(header).toHaveFocus();
    expect(header.element().className).toContain("focus-visible:outline-kw-focus");
  });

  it("has no axe violations", async () => {
    const screen = await renderAccordion();
    await expectNoAxeViolations(kwRoot(screen.container, "accordion"));
  });
});
