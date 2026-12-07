import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw, type TestProps, type TestSlots } from "../../test/render";
import KwTab from "./KwTab.vue";
import KwTabList from "./KwTabList.vue";
import KwTabPanel from "./KwTabPanel.vue";
import KwTabPanels from "./KwTabPanels.vue";
import KwTabs from "./KwTabs.vue";

// the KwTabs markup, as a user writes it
const names = ["Overview", "Billing", "Members"];
const renderTabs = (props: TestProps = {}, slots: TestSlots = {}, tabs = names, listProps: TestProps = {}) =>
  renderKw(KwTabs, { value: tabs[0], ...props }, {
    ...slots,
    default: () => [
      h(KwTabList, listProps, () => tabs.map((name, i) => h(KwTab, { value: name, disabled: i === 2 && tabs === names }, () => name))),
      h(KwTabPanels, () => tabs.map((name) => h(KwTabPanel, { value: name }, () => `${name} content`))),
    ],
  });

describe("KwTabs", () => {
  it("renders each part with its Kwenzio styles and the tab roles", async () => {
    const screen = await renderTabs();
    const root = kwRoot(screen.container, "tabs");
    expect(root.className).toContain("flex-col");
    expect(kwRoot(root, "tab-list").className).toContain("relative");
    const tablist = screen.getByRole("tablist").element();
    expect(tablist.getAttribute("data-kw-section")).toBe("tabList");
    const tab = screen.getByRole("tab", { name: "Overview" }).element();
    expect(tab.getAttribute("data-kw-name")).toBe("tab");
    expect(tab.getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tabpanel").element().textContent).toBe("Overview content");
    expect(kwSection(root, "activeBar")?.className).toContain("bg-kw-primary");
  });

  it("selects a tab with a click and emits update:value", async () => {
    const onUpdate = vi.fn();
    const screen = await renderTabs({ "onUpdate:value": onUpdate });
    await userEvent.click(screen.getByRole("tab", { name: "Billing" }));
    expect(onUpdate).toHaveBeenLastCalledWith("Billing");
    await expect.poll(() => screen.getByRole("tabpanel").element().textContent).toBe("Billing content");
  });

  it("moves the focus with the arrows and selects with Enter", async () => {
    const screen = await renderTabs();
    await userEvent.keyboard("{Tab}");
    await expect.poll(() => document.activeElement?.textContent).toBe("Overview");
    await userEvent.keyboard("{ArrowRight}");
    await expect.poll(() => document.activeElement?.textContent).toBe("Billing");
    await userEvent.keyboard("{Enter}");
    await expect.poll(() => screen.getByRole("tab", { name: "Billing" }).element().getAttribute("aria-selected")).toBe("true");
    // the disabled tab is skipped
    await userEvent.keyboard("{ArrowRight}");
    await expect.poll(() => document.activeElement?.textContent).toBe("Overview");
  });

  it("gives the scroll buttons Lucide icons, or the user's slot", async () => {
    const many = Array.from({ length: 20 }, (_, i) => `Tab ${i + 1}`);
    // the tests load no Tailwind CSS, so the list gets its scroll style inline
    const narrow = { scrollable: true, pt: { root: { style: "width: 200px" } } };
    const list = { pt: { root: { style: "display: flex" }, content: { style: "overflow-x: auto; flex: 1" }, tabList: { style: "display: flex" } } };
    const screen = await renderTabs(narrow, {}, many, list);
    const root = kwRoot(screen.container, "tabs");
    await expect.poll(() => root.querySelector('[data-kw-section="nextButton"] svg')?.getAttribute("class")).toContain("lucide-chevron-right");
    expect(root.querySelector('[data-kw-section="nextButton"] svg')?.getAttribute("class")).toContain("rtl:-scale-x-100");

    const slot = await renderTabs(narrow, { nexticon: (scope) => h("svg", { ...scope, "data-testid": "mine" }) }, many, list);
    await expect.poll(() => slot.getByTestId("mine").element().getAttribute("aria-hidden")).toBe("true");
  });

  it("shows the focus ring on the tab and on the panel", async () => {
    const screen = await renderTabs();
    await userEvent.tab();
    const tab = screen.getByRole("tab", { name: "Overview" });
    await expect.element(tab).toHaveFocus();
    // inside the tab: the scrolling list does not clip it
    expect(tab.element().className).toContain("focus-visible:-outline-offset-2");
    expect(tab.element().className).toContain("focus-visible:outline-kw-focus");
    await userEvent.tab();
    const panel = screen.getByRole("tabpanel");
    await expect.element(panel).toHaveFocus();
    expect(panel.element().className).toContain("focus-visible:outline-kw-focus");
  });

  it("has no axe violations", async () => {
    const screen = await renderTabs();
    await expectNoAxeViolations(kwRoot(screen.container, "tabs"));
  });
});
