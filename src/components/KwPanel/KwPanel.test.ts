import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { h, ref } from "vue";
import { render } from "vitest-browser-vue";
import { KwenzioUI } from "../../config";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwPanel from "./KwPanel.vue";

const content = { default: () => "Monthly revenue" };

describe("KwPanel", () => {
  it("shows the header and the content, in a region named by the header", async () => {
    const screen = await renderKw(KwPanel, { header: "Revenue" }, content);
    const root = kwRoot(screen.container, "panel");
    expect(kwSection(root, "title")?.textContent).toBe("Revenue");
    await expect.element(screen.getByRole("region", { name: "Revenue" })).toHaveTextContent("Monthly revenue");
    expect(root.className).toContain("rounded-kw-lg");
  });

  it("collapses with the keyboard, and updates v-model:collapsed", async () => {
    const collapsed = ref(false);
    const screen = await render(
      {
        setup: () => () =>
          h(KwPanel, { header: "Revenue", toggleable: true, collapsed: collapsed.value, "onUpdate:collapsed": (v: boolean) => (collapsed.value = v) }, content),
      },
      { global: { plugins: [KwenzioUI] } },
    );
    await userEvent.tab();
    const toggle = screen.getByRole("button", { name: "Revenue" });
    await expect.element(toggle).toHaveFocus();
    await expect.element(toggle).toHaveAttribute("aria-expanded", "true");
    expect(toggle.element().className).toContain("focus-visible:outline-kw-focus");
    expect(toggle.element().querySelector("svg")?.classList).toContain("lucide-minus");

    await userEvent.keyboard("{Enter}");
    expect(collapsed.value).toBe(true);
    await expect.element(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.container.querySelector<HTMLElement>('[data-kw-section="contentContainer"]')?.style.display).toBe("none");
    expect(toggle.element().querySelector("svg")?.classList).toContain("lucide-plus");

    await userEvent.keyboard(" ");
    expect(collapsed.value).toBe(false);
  });

  it("uses the user's toggle icon slot, with the icon styles in its scope", async () => {
    const screen = await renderKw(KwPanel, { header: "Revenue", toggleable: true }, {
      ...content,
      toggleicon: ({ collapsed, ...attrs }) => h("i", { ...attrs, class: ["my-icon", attrs.class], "data-collapsed": String(collapsed) }),
    });
    const icon = screen.container.querySelector("i.my-icon")!;
    expect(icon.getAttribute("data-collapsed")).toBe("false");
    expect(icon.getAttribute("data-kw-section")).toBe("icon");
    expect(screen.container.querySelector(".lucide")).toBeNull();
  });

  it("names the region and the toggle button when the user gives the header slot", async () => {
    const screen = await renderKw(
      KwPanel,
      { toggleable: true, toggleButtonProps: { severity: "secondary", text: true, rounded: true, ariaLabel: "Revenue" } },
      { ...content, header: ({ id }) => h("h2", { id }, "Revenue") },
    );
    await expect.element(screen.getByRole("heading", { name: "Revenue" })).toBeVisible();
    await expect.element(screen.getByRole("region", { name: "Revenue" })).toBeVisible();
    await expect.element(screen.getByRole("button", { name: "Revenue" })).toHaveAttribute("aria-expanded", "true");
  });

  it("puts the icons slot and the footer in their sections", async () => {
    const screen = await renderKw(KwPanel, { header: "Revenue" }, {
      ...content,
      icons: () => h("button", { type: "button", "aria-label": "Settings" }),
      footer: () => "Updated today",
    });
    const root = kwRoot(screen.container, "panel");
    expect(kwSection(root, "headerActions")?.querySelector("button")?.getAttribute("aria-label")).toBe("Settings");
    expect(kwSection(root, "footer")?.textContent).toBe("Updated today");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwPanel, { header: "Revenue", toggleable: true }, content);
    await expectNoAxeViolations(screen.container);
  });
});
