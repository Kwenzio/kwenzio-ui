import { describe, expect, it } from "vitest";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwTag from "./KwTag.vue";

describe("KwTag", () => {
  it("shows the value with the severity tokens", async () => {
    const screen = await renderKw(KwTag, { value: "New", severity: "success", rounded: true });
    const root = kwRoot(screen.container, "tag");
    expect(kwSection(root, "label")?.textContent).toBe("New");
    expect(root.className).toContain("bg-kw-success");
    expect(root.className).toContain("rounded-kw-pill");
  });

  it("gives the icon slot the icon classes and hook", async () => {
    const screen = await renderKw(
      KwTag,
      { value: "New" },
      { icon: (scope) => h("svg", { ...scope, "data-testid": "icon" }) },
    );
    const icon = screen.container.querySelector('[data-testid="icon"]');
    expect(icon?.getAttribute("data-kw-section")).toBe("icon");
    expect(icon?.getAttribute("class")).toContain("shrink-0");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwTag, { value: "New" });
    await expectNoAxeViolations(screen.container);
  });
});
