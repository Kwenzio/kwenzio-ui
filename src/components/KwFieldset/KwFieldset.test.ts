import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { h, ref } from "vue";
import { render } from "vitest-browser-vue";
import { KwenzioUI } from "../../config";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwFieldset from "./KwFieldset.vue";

const content = { default: () => h("p", "Billing details") };

describe("KwFieldset", () => {
  it("renders a fieldset named by its legend", async () => {
    const screen = await renderKw(KwFieldset, { legend: "Billing" }, content);
    const root = kwRoot(screen.container, "fieldset");
    expect(root.tagName).toBe("FIELDSET");
    await expect.element(screen.getByRole("group", { name: "Billing" })).toBeVisible();
    expect(kwSection(root, "legendLabel")?.className).toContain("font-semibold");
  });

  it("collapses with the keyboard, and updates v-model:collapsed", async () => {
    const collapsed = ref(false);
    const screen = await render(
      {
        setup: () => () =>
          h(KwFieldset, { legend: "Billing", toggleable: true, collapsed: collapsed.value, "onUpdate:collapsed": (v: boolean) => (collapsed.value = v) }, content),
      },
      { global: { plugins: [KwenzioUI] } },
    );
    await userEvent.tab();
    const toggle = screen.getByRole("button", { name: "Billing" });
    await expect.element(toggle).toHaveFocus();
    await expect.element(toggle).toHaveAttribute("aria-expanded", "true");
    expect(toggle.element().className).toContain("focus-visible:outline-kw-focus");
    const root = kwRoot(screen.container, "fieldset");
    expect(kwSection(root, "toggleIcon")?.classList).toContain("lucide-minus");

    await userEvent.keyboard(" ");
    expect(collapsed.value).toBe(true);
    await expect.element(toggle).toHaveAttribute("aria-expanded", "false");
    expect(kwSection(root, "contentContainer")?.style.display).toBe("none");
    expect(kwSection(root, "toggleIcon")?.classList).toContain("lucide-plus");

    await userEvent.keyboard("{Enter}");
    expect(collapsed.value).toBe(false);
  });

  it("uses the user's toggle icon slot, with the icon styles in its scope", async () => {
    const screen = await renderKw(KwFieldset, { legend: "Billing", toggleable: true }, {
      ...content,
      toggleicon: ({ collapsed, ...attrs }) => h("i", { ...attrs, class: ["my-icon", attrs.class], "data-collapsed": String(collapsed) }),
    });
    const icon = screen.container.querySelector("i.my-icon")!;
    expect(icon.getAttribute("data-collapsed")).toBe("false");
    expect(icon.getAttribute("data-kw-section")).toBe("toggleIcon");
    expect(screen.container.querySelector(".lucide")).toBeNull();
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwFieldset, { legend: "Billing" }, content);
    await expectNoAxeViolations(screen.container);
    screen.unmount();
    const toggleable = await renderKw(KwFieldset, { legend: "Billing", toggleable: true }, content);
    await expectNoAxeViolations(toggleable.container);
  });
});
