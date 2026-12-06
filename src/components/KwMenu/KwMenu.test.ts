import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { defineComponent, h, ref } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwMenu from "./KwMenu.vue";

const items = (command = () => {}) => [
  { label: "Account", items: [{ label: "Profile", command }, { label: "Billing", disabled: true }] },
  { separator: true },
  { label: "Sign out", command },
];

describe("KwMenu", () => {
  it("renders a menu with group labels, items and a separator", async () => {
    const screen = await renderKw(KwMenu, { model: items(), "aria-label": "Account" });
    const root = kwRoot(screen.container, "menu");
    expect(root.className).toContain("rounded-kw-md");
    expect(screen.getByRole("menu", { name: "Account" }).element().getAttribute("data-kw-section")).toBe("list");
    expect(screen.getByRole("menuitem").all()).toHaveLength(3);
    expect(kwSection(root, "submenuLabel")?.textContent).toBe("Account");
    expect(kwSection(root, "separator")?.getAttribute("role")).toBe("separator");
  });

  it("moves with the arrows, styles the focused item and runs the command with Enter", async () => {
    const command = vi.fn();
    const screen = await renderKw(KwMenu, { model: items(command), "aria-label": "Account" });
    const root = kwRoot(screen.container, "menu");
    await userEvent.keyboard("{Tab}");
    await expect.poll(() => document.activeElement?.getAttribute("role")).toBe("menu");
    const content = () => [...root.querySelectorAll<HTMLElement>('[data-kw-section="itemContent"]')];
    await expect.poll(() => content()[0].className).toContain("bg-kw-surface");
    // ArrowDown skips the disabled item
    await userEvent.keyboard("{ArrowDown}");
    await expect.poll(() => content()[2].className).toContain("bg-kw-surface");
    await userEvent.keyboard("{Enter}");
    expect(command).toHaveBeenCalledOnce();
  });

  it("opens and closes a popup menu with the exposed methods", async () => {
    const Demo = defineComponent({
      setup() {
        const menu = ref<InstanceType<typeof KwMenu>>();
        return () => [
          h("button", { onClick: (e: Event) => menu.value?.toggle(e) }, "Open"),
          h(KwMenu, { ref: menu, model: items(), popup: true }),
        ];
      },
    });
    const screen = await renderKw(Demo);
    expect(document.querySelector('[data-kw-name="menu"]')).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await expect.poll(() => document.querySelector('[data-kw-name="menu"]')?.className).toContain("shadow-kw-md");
    await userEvent.keyboard("{Escape}");
    await expect.poll(() => document.querySelector('[data-kw-name="menu"]')).toBeNull();
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwMenu, { model: items(), "aria-label": "Account" });
    await expectNoAxeViolations(kwRoot(screen.container, "menu"));
  });
});
