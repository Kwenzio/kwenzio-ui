import { describe, expect, it } from "vitest";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwProgressSpinner from "./KwProgressSpinner.vue";

describe("KwProgressSpinner", () => {
  it("is a progressbar that spins", async () => {
    const screen = await renderKw(KwProgressSpinner, { "aria-label": "Loading" });
    await expect.element(screen.getByRole("progressbar", { name: "Loading" })).toBeVisible();
    const root = kwRoot(screen.container, "progress-spinner");
    expect(kwSection(root, "spin")?.getAttribute("class")).toContain("animate-spin");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwProgressSpinner, { "aria-label": "Loading" });
    await expectNoAxeViolations(screen.container);
  });
});
