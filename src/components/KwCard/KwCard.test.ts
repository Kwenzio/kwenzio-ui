import { describe, expect, it } from "vitest";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwCard from "./KwCard.vue";

describe("KwCard", () => {
  const slots = {
    title: () => "Plan",
    subtitle: () => "Monthly",
    content: () => "Details",
    footer: () => "Actions",
  };

  it("renders each slot in its section", async () => {
    const screen = await renderKw(KwCard, {}, slots);
    const root = kwRoot(screen.container, "card");
    expect(kwSection(root, "title")?.textContent).toBe("Plan");
    expect(kwSection(root, "subtitle")?.textContent).toBe("Monthly");
    expect(kwSection(root, "content")?.textContent).toBe("Details");
    expect(kwSection(root, "footer")?.textContent).toBe("Actions");
    expect(root.className).toContain("bg-kw-surface");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwCard, {}, slots);
    await expectNoAxeViolations(screen.container);
  });
});
