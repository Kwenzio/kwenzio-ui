import { describe, expect, it } from "vitest";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwAvatar from "./KwAvatar.vue";

describe("KwAvatar", () => {
  it("shows the label with the size and shape", async () => {
    const screen = await renderKw(KwAvatar, { label: "JD", size: "large", shape: "circle" });
    const root = kwRoot(screen.container, "avatar");
    expect(kwSection(root, "label")?.textContent).toBe("JD");
    expect(root.className).toContain("size-kw-7");
    expect(root.className).toContain("rounded-kw-pill");
  });

  it("passes aria-label to the root", async () => {
    const screen = await renderKw(KwAvatar, { label: "JD", ariaLabel: "Jane Doe" });
    expect(kwRoot(screen.container, "avatar").getAttribute("aria-label")).toBe("Jane Doe");
  });

  it("gives the icon slot the icon classes and hook", async () => {
    const screen = await renderKw(KwAvatar, {}, { icon: (scope) => h("svg", { ...scope, "data-testid": "icon" }) });
    const icon = screen.container.querySelector('[data-testid="icon"]');
    expect(icon?.getAttribute("data-kw-section")).toBe("icon");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwAvatar, { label: "JD" });
    await expectNoAxeViolations(screen.container);
  });
});
