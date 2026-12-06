import { describe, expect, it } from "vitest";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, renderKw } from "../../test/render";
import KwInputIcon from "./KwInputIcon.vue";

describe("KwInputIcon", () => {
  it("renders the icon slot in a span that lets clicks through", async () => {
    const screen = await renderKw(KwInputIcon, {}, { default: () => h("svg", { "aria-hidden": "true", "data-testid": "icon" }) });
    const root = kwRoot(screen.container, "input-icon");
    expect(root.tagName).toBe("SPAN");
    expect(root.querySelector('[data-testid="icon"]')).not.toBeNull();
    expect(root.className).toContain("pointer-events-none");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwInputIcon, {}, { default: () => h("svg", { "aria-hidden": "true" }) });
    await expectNoAxeViolations(screen.container);
  });
});
