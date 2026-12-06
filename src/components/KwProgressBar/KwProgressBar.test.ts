import { describe, expect, it } from "vitest";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwProgressBar from "./KwProgressBar.vue";

describe("KwProgressBar", () => {
  it("is a progressbar with its value", async () => {
    const screen = await renderKw(KwProgressBar, { value: 40, "aria-label": "Upload" });
    const bar = screen.getByRole("progressbar", { name: "Upload" });
    await expect.element(bar).toHaveAttribute("aria-valuenow", "40");
    const root = kwRoot(screen.container, "progress-bar");
    expect(kwSection(root, "label")?.textContent).toBe("40%");
  });

  it("slides in indeterminate mode, and flips in RTL", async () => {
    const screen = await renderKw(KwProgressBar, { mode: "indeterminate", "aria-label": "Loading" });
    const root = kwRoot(screen.container, "progress-bar");
    expect(root.className).toContain("rtl:-scale-x-100");
    expect(kwSection(root, "value")?.className).toContain("animate-kw-indeterminate");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwProgressBar, { value: 40, "aria-label": "Upload" });
    await expectNoAxeViolations(screen.container);
  });
});
