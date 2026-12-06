import { describe, expect, it } from "vitest";
import { h } from "vue";
import KwButton from "../KwButton/KwButton.vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwBadge from "./KwBadge.vue";

describe("KwBadge", () => {
  it("shows the value with the severity tokens", async () => {
    const screen = await renderKw(KwBadge, { value: 12, severity: "danger" });
    const root = kwRoot(screen.container, "badge");
    expect(root.textContent).toBe("12");
    expect(root.className).toContain("bg-kw-error");
    expect(root.className).toContain("text-kw-on-status");
  });

  it("is a dot when it has no value", async () => {
    const screen = await renderKw(KwBadge);
    const root = kwRoot(screen.container, "badge");
    expect(root.getAttribute("data-p")).toContain("empty");
    expect(root.className).toContain("data-[p~=empty]:size-kw-2");
  });

  it("styles the badge inside KwButton with the preset and the global pt", async () => {
    const screen = await renderKw(
      KwButton,
      { label: "Inbox", badge: "3" },
      {},
      { pt: { badge: { root: { class: "global-badge" } } } },
    );
    const badge = kwRoot(screen.container, "badge");
    expect(badge.textContent).toBe("3");
    expect(badge.className).toContain("rounded-kw-pill");
    expect(badge.className).toContain("global-badge");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwBadge, { value: 4 });
    await expectNoAxeViolations(screen.container);
    const inButton = await renderKw(KwButton, { label: "Inbox", badge: "3" }, { icon: () => h("svg", { "aria-hidden": "true" }) });
    // PrimeVue sets the button name to "Inbox 3", but the visible text is
    // "Inbox3" (no space between the label and the badge). Reported to the owner
    await expectNoAxeViolations(inButton.container, ["label-content-name-mismatch"]);
  });
});
