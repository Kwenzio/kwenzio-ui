import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, renderKw } from "../../test/render";
import KwBreadcrumb from "./KwBreadcrumb.vue";

const home = { label: "Home", url: "#" };
const model = [{ label: "Projects", url: "#" }, { label: "Settings" }];

describe("KwBreadcrumb", () => {
  it("renders a named nav with the items and Lucide separators", async () => {
    const screen = await renderKw(KwBreadcrumb, { home, model });
    const nav = screen.getByRole("navigation", { name: "Breadcrumb" }).element();
    expect(nav.getAttribute("data-kw-name")).toBe("breadcrumb");
    expect(screen.getByRole("link", { name: "Projects" }).element().getAttribute("data-kw-section")).toBe("itemLink");
    const icons = nav.querySelectorAll('[data-kw-section="separatorIcon"]');
    expect(icons).toHaveLength(2);
    expect(icons[0].getAttribute("class")).toContain("lucide-chevron-right");
    // the separator points to the end, so it flips in RTL
    expect(icons[0].getAttribute("class")).toContain("rtl:-scale-x-100");
    expect(icons[0].getAttribute("aria-hidden")).toBe("true");
  });

  it("keeps the user's aria-label and separator slot", async () => {
    const screen = await renderKw(
      KwBreadcrumb,
      { home, model, "aria-label": "You are here" },
      { separator: (scope) => h("span", { ...scope, "data-testid": "sep" }, "/") },
    );
    expect(screen.getByRole("navigation", { name: "You are here" }).element()).toBeTruthy();
    // the slot gets the separatorIcon attributes in its scope
    expect(screen.getByTestId("sep").first().element().getAttribute("data-kw-section")).toBe("separatorIcon");
  });

  it("shows the focus ring on the item links", async () => {
    const screen = await renderKw(KwBreadcrumb, { home, model });
    await userEvent.tab();
    const link = screen.getByRole("link").first();
    await expect.element(link).toHaveFocus();
    expect(link.element().className).toContain("focus-visible:outline-kw-focus");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwBreadcrumb, { home, model });
    await expectNoAxeViolations(kwRoot(screen.container, "breadcrumb"));
  });
});
