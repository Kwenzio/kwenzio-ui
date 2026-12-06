import { describe, expect, it, vi } from "vitest";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwMessage from "./KwMessage.vue";

describe("KwMessage", () => {
  it("is an alert with the severity border", async () => {
    const screen = await renderKw(KwMessage, { severity: "error" }, { default: () => "Save failed" });
    await expect.element(screen.getByRole("alert")).toHaveTextContent("Save failed");
    const root = kwRoot(screen.container, "message");
    expect(root.className).toContain("border-kw-error");
  });

  it("uses info when it has no severity", async () => {
    const screen = await renderKw(KwMessage, {}, { default: () => "Note" });
    expect(kwRoot(screen.container, "message").className).toContain("border-kw-info");
  });

  it("closes with its close button", async () => {
    const onClose = vi.fn();
    const screen = await renderKw(KwMessage, { closable: true, onClose }, { default: () => "Saved" });
    const close = screen.getByRole("button", { name: "Close" });
    expect(close.element().getAttribute("class")).toContain("focus-visible:outline-kw-focus");
    await close.click();
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("uses Lucide's close icon, unless the user gives a slot or a class", async () => {
    const lucide = await renderKw(KwMessage, { closable: true }, { default: () => "Saved" });
    const icon = kwSection(kwRoot(lucide.container, "message"), "closeIcon");
    expect(icon?.getAttribute("class")).toContain("lucide-x");

    const slot = await renderKw(KwMessage, { closable: true }, { default: () => "Saved", closeicon: () => h("span", { "data-testid": "mine" }) });
    expect(slot.container.querySelector('[data-testid="mine"]')).not.toBeNull();
    expect(slot.container.querySelector(".lucide")).toBeNull();

    const iconClass = await renderKw(KwMessage, { closable: true, closeIcon: "my-close" }, { default: () => "Saved" });
    expect(iconClass.container.querySelector("i.my-close")).not.toBeNull();
    expect(iconClass.container.querySelector(".lucide")).toBeNull();
  });

  it("gives the icon slot the icon classes", async () => {
    const screen = await renderKw(
      KwMessage,
      { severity: "success" },
      { icon: (scope) => h("svg", { ...scope, "data-testid": "icon" }), default: () => "Saved" },
    );
    const icon = screen.container.querySelector('[data-testid="icon"]');
    expect(icon?.getAttribute("class")).toContain("text-kw-success");
  });

  it("has no axe violations, also when closable", async () => {
    const screen = await renderKw(KwMessage, { closable: true }, { default: () => "Saved" });
    await expectNoAxeViolations(screen.container);
  });
});
