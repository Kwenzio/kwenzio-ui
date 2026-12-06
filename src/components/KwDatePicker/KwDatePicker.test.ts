import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwDatePicker from "./KwDatePicker.vue";

const input = (container: HTMLElement) => kwRoot(container, "date-picker").querySelector("input")!;
// PrimeVue's markup: aria-selected on day spans with no role, and the month and
// year buttons are named "Choose Month" and "Choose Year", not their visible text
const primeVueAxe = ["aria-allowed-attr", "label-content-name-mismatch"];
const panel = () => document.querySelector<HTMLElement>('[data-kw-section="panel"]');
const day = (root: ParentNode, n: number) =>
  [...root.querySelectorAll<HTMLElement>('[data-kw-section="day"]')].find(
    (d) => d.textContent?.trim() === String(n) && !d.getAttribute("data-p")?.includes("other-month"),
  )!;

describe("KwDatePicker", () => {
  it("renders an input with the field styles and a named dropdown button", async () => {
    const screen = await renderKw(KwDatePicker, { showIcon: true, "aria-label": "Start date" });
    const root = kwRoot(screen.container, "date-picker");
    const field = input(screen.container);
    expect(field.getAttribute("aria-label")).toBe("Start date");
    expect(field.getAttribute("data-kw-name")).toBe("input-text");
    expect(field.getAttribute("aria-haspopup")).toBe("dialog");
    const dropdown = kwSection(root, "dropdown")!;
    expect(dropdown.getAttribute("aria-label")).toBe("Choose Date");
    expect(kwSection(root, "dropdownIcon")?.getAttribute("class")).toContain("lucide-calendar");
  });

  it("opens a dialog with Lucide arrows, and closes on Escape", async () => {
    const screen = await renderKw(KwDatePicker, { "aria-label": "Start date" });
    await userEvent.click(input(screen.container));
    await expect.poll(panel).not.toBeNull();
    expect(panel()!.getAttribute("role")).toBe("dialog");
    const icons = [...panel()!.querySelectorAll('[data-kw-name="button"] svg')].map((s) => s.getAttribute("class"));
    expect(icons[0]).toContain("lucide-chevron-left");
    expect(icons[0]).toContain("rtl:-scale-x-100");
    expect(icons[1]).toContain("lucide-chevron-right");
    await userEvent.keyboard("{Escape}");
    await expect.poll(panel).toBeNull();
  });

  it("moves between days with the arrow keys and selects with Enter", async () => {
    const onUpdate = vi.fn();
    const screen = await renderKw(KwDatePicker, {
      inline: true,
      modelValue: new Date(2026, 11, 10),
      "aria-label": "Date",
      "onUpdate:modelValue": onUpdate,
    });
    const root = kwRoot(screen.container, "date-picker");
    expect(day(root, 10).getAttribute("data-p")).toContain("selected");
    expect(day(root, 10).getAttribute("aria-selected")).toBe("true");
    await userEvent.click(day(root, 10));
    await userEvent.keyboard("{ArrowRight}");
    await expect.poll(() => document.activeElement?.textContent?.trim()).toBe("11");
    await userEvent.keyboard("{ArrowDown}");
    await expect.poll(() => document.activeElement?.textContent?.trim()).toBe("18");
    expect(document.activeElement?.className).toContain("focus-visible:outline-kw-focus");
    await userEvent.keyboard("{Enter}");
    const picked = onUpdate.mock.lastCall?.[0] as Date;
    expect([picked.getFullYear(), picked.getMonth(), picked.getDate()]).toEqual([2026, 11, 18]);
  });

  it("marks disabled days and selects a month in the month view", async () => {
    const days = await renderKw(KwDatePicker, {
      inline: true,
      modelValue: new Date(2026, 11, 10),
      minDate: new Date(2026, 11, 5),
      "aria-label": "Date",
    });
    const root = kwRoot(days.container, "date-picker");
    expect(day(root, 4).getAttribute("data-p")).toContain("disabled");
    expect(day(root, 4).getAttribute("aria-disabled")).toBe("true");

    const onUpdate = vi.fn();
    const months = await renderKw(KwDatePicker, { inline: true, view: "month", "aria-label": "Month", "onUpdate:modelValue": onUpdate });
    const march = [...kwRoot(months.container, "date-picker").querySelectorAll<HTMLElement>('[data-kw-section="month"]')][2];
    await userEvent.click(march);
    expect((onUpdate.mock.lastCall?.[0] as Date).getMonth()).toBe(2);
  });

  it("uses the user's icon slots", async () => {
    const screen = await renderKw(
      KwDatePicker,
      { showIcon: true, "aria-label": "Date" },
      { dropdownicon: (scope) => h("svg", { ...scope, "data-testid": "mine" }) },
    );
    expect(screen.getByTestId("mine").element().getAttribute("data-kw-section")).toBe("dropdownIcon");
  });

  it("has no axe violations, inline and open", async () => {
    const inline = await renderKw(KwDatePicker, { inline: true, showWeek: true, showTime: true, "aria-label": "Date" });
    await expectNoAxeViolations(inline.container, primeVueAxe);

    const popup = await renderKw(KwDatePicker, { showIcon: true, showButtonBar: true, "aria-label": "Start date" });
    await expectNoAxeViolations(popup.container, primeVueAxe);
    await userEvent.click(input(popup.container));
    await expect.poll(panel).not.toBeNull();
    await expectNoAxeViolations(panel()!, primeVueAxe);
  });
});
