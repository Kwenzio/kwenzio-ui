import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { defineComponent, h, ref } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, renderKw } from "../../test/render";
import KwTieredMenu from "./KwTieredMenu.vue";

const model = [{ label: "File", items: [{ label: "New" }, { label: "Open" }] }, { label: "Share" }];

describe("KwTieredMenu", () => {
  it("renders a menubar with a Lucide submenu icon", async () => {
    const screen = await renderKw(KwTieredMenu, { model, "aria-label": "Main" });
    const root = kwRoot(screen.container, "tiered-menu");
    expect(screen.getByRole("menubar", { name: "Main" }).element().getAttribute("data-kw-section")).toBe("rootList");
    const file = screen.getByRole("menuitem", { name: "File" }).element();
    expect(file.getAttribute("aria-haspopup")).toBe("menu");
    const icon = root.querySelector('[data-kw-section="submenuIcon"]')!;
    expect(icon.getAttribute("class")).toContain("lucide-chevron-right");
    // the submenu opens to the end, so the icon flips in RTL
    expect(icon.getAttribute("class")).toContain("rtl:-scale-x-100");
    expect(icon.hasAttribute("active")).toBe(false);
  });

  it("opens a submenu with ArrowRight and closes it with ArrowLeft", async () => {
    const screen = await renderKw(KwTieredMenu, { model, "aria-label": "Main" });
    const file = screen.getByRole("menuitem", { name: "File" }).element();
    await userEvent.keyboard("{Tab}");
    await expect.poll(() => document.activeElement?.getAttribute("role")).toBe("menubar");
    await userEvent.keyboard("{ArrowRight}");
    await expect.poll(() => file.getAttribute("aria-expanded")).toBe("true");
    const submenu = file.querySelector<HTMLElement>('[data-kw-section="submenu"]')!;
    expect(submenu.className).toContain("absolute");
    expect(submenu.style.display).toBe("flex");
    await userEvent.keyboard("{ArrowLeft}");
    await expect.poll(() => file.getAttribute("aria-expanded")).toBe("false");
  });

  it("opens a popup menu with the exposed toggle method", async () => {
    const Demo = defineComponent({
      setup() {
        const menu = ref<InstanceType<typeof KwTieredMenu>>();
        return () => [
          h("button", { onClick: (e: Event) => menu.value?.toggle(e) }, "Open"),
          h(KwTieredMenu, { ref: menu, model, popup: true }),
        ];
      },
    });
    const screen = await renderKw(Demo);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await expect.poll(() => document.querySelector('[data-kw-name="tiered-menu"]')?.className).toContain("shadow-kw-md");
  });

  it("fills the focused item: the list has the focus, not the item", async () => {
    const screen = await renderKw(KwTieredMenu, { model, "aria-label": "Main" });
    await userEvent.tab();
    await expect.poll(() => document.activeElement?.getAttribute("role")).toBe("menubar");
    const content = screen.container.querySelector<HTMLElement>('[data-kw-section="itemContent"]')!;
    await expect.poll(() => content.className).toContain("bg-kw-surface");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwTieredMenu, { model, "aria-label": "Main" });
    // PrimeVue puts aria-level on each menuitem. ARIA allows it only on some roles
    await expectNoAxeViolations(kwRoot(screen.container, "tiered-menu"), ["aria-allowed-attr"]);
  });
});
