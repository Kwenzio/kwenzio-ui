import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwChip from "./KwChip.vue";

describe("KwChip", () => {
  it("shows the label", async () => {
    const screen = await renderKw(KwChip, { label: "Vue" });
    const root = kwRoot(screen.container, "chip");
    expect(kwSection(root, "label")?.textContent).toBe("Vue");
    expect(root.className).toContain("rounded-kw-pill");
  });

  it("makes the remove icon a focusable button with a name", async () => {
    const screen = await renderKw(KwChip, { label: "Vue", removable: true });
    await userEvent.tab();
    const remove = screen.getByRole("button", { name: "Close" });
    await expect.element(remove).toHaveFocus();
    expect(remove.element().getAttribute("class")).toContain("focus-visible:outline-kw-focus");
  });

  it.each([["{Enter}"], ["{Backspace}"], [" "]])("removes the chip with %s", async (key) => {
    const onRemove = vi.fn();
    const screen = await renderKw(KwChip, { label: "Vue", removable: true, onRemove });
    await userEvent.tab();
    await userEvent.keyboard(key);
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(screen.container.querySelector('[data-kw-name="chip"]')).toBeNull();
  });

  it("uses Lucide's remove icon, unless the user gives a slot or a class", async () => {
    const lucide = await renderKw(KwChip, { label: "Vue", removable: true });
    const icon = kwSection(kwRoot(lucide.container, "chip"), "removeIcon");
    expect(icon?.getAttribute("class")).toContain("lucide-circle-x");

    const slot = await renderKw(KwChip, { label: "Vue", removable: true }, { removeicon: () => h("span", { "data-testid": "mine" }) });
    expect(slot.container.querySelector('[data-testid="mine"]')).not.toBeNull();
    expect(slot.container.querySelector(".lucide")).toBeNull();

    const iconClass = await renderKw(KwChip, { label: "Vue", removable: true, removeIcon: "my-remove" });
    expect(iconClass.container.querySelector("span.my-remove")).not.toBeNull();
    expect(iconClass.container.querySelector(".lucide")).toBeNull();
  });

  it("gives the icon slot the icon classes and hook", async () => {
    const screen = await renderKw(
      KwChip,
      { label: "Vue" },
      { icon: (scope) => h("svg", { ...scope, "data-testid": "icon" }) },
    );
    const icon = screen.container.querySelector('[data-testid="icon"]');
    expect(icon?.getAttribute("data-kw-section")).toBe("icon");
  });

  it("has no axe violations, also when removable", async () => {
    const screen = await renderKw(KwChip, { label: "Vue" });
    await expectNoAxeViolations(screen.container);
    const removable = await renderKw(KwChip, { label: "Vue", removable: true });
    await expectNoAxeViolations(removable.container);
  });
});
