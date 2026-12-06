import { describe, expect, it } from "vitest";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwSkeleton from "./KwSkeleton.vue";

describe("KwSkeleton", () => {
  it("is hidden from screen readers and pulses", async () => {
    const screen = await renderKw(KwSkeleton);
    const root = kwRoot(screen.container, "skeleton");
    expect(root.getAttribute("aria-hidden")).toBe("true");
    expect(root.className).toContain("animate-pulse");
  });

  it("stops with animation=none, and is round with shape=circle", async () => {
    const screen = await renderKw(KwSkeleton, { animation: "none", shape: "circle", size: "3rem" });
    const root = kwRoot(screen.container, "skeleton");
    expect(root.className).not.toContain("animate-pulse");
    expect(root.className).toContain("rounded-kw-pill");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwSkeleton);
    await expectNoAxeViolations(screen.container);
  });
});
