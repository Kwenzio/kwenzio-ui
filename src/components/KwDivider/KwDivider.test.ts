import { describe, expect, it } from "vitest";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwDivider from "./KwDivider.vue";

describe("KwDivider", () => {
  it("is a horizontal separator by default", async () => {
    const screen = await renderKw(KwDivider);
    const root = kwRoot(screen.container, "divider");
    expect(root.getAttribute("role")).toBe("separator");
    expect(root.getAttribute("aria-orientation")).toBe("horizontal");
    expect(root.className).toContain("before:border-t");
  });

  it("is vertical with layout=vertical", async () => {
    const screen = await renderKw(KwDivider, { layout: "vertical", type: "dashed" });
    const root = kwRoot(screen.container, "divider");
    expect(root.getAttribute("aria-orientation")).toBe("vertical");
    expect(root.className).toContain("before:border-s");
    expect(root.className).toContain("before:border-dashed");
  });

  it("shows the content between the lines", async () => {
    const screen = await renderKw(KwDivider, {}, { default: () => "or" });
    const root = kwRoot(screen.container, "divider");
    expect(kwSection(root, "content")?.textContent).toBe("or");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwDivider, {}, { default: () => "or" });
    await expectNoAxeViolations(screen.container);
  });
});
