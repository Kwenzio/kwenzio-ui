import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-vue";
import { h } from "vue";
import { KwenzioUI, type KwenzioConfig } from "../../config";
import { kwenzioPT } from "../../theme/kwenzio";
import KwEmptyState from "./KwEmptyState.vue";
import type { KwEmptyStateProps } from "./types";

type Slots = Partial<Record<"icon" | "description" | "actions", () => unknown>>;

// render with the plugin, but without PrimeVue: this component does not use it
function setup(
  props: KwEmptyStateProps = {},
  slots: Slots = {},
  config: KwenzioConfig = {},
) {
  return render(KwEmptyState, {
    props,
    slots,
    global: { plugins: [[KwenzioUI, { primevue: false, ...config }]] },
  });
}

const presetClass = (section: "root" | "title") =>
  (kwenzioPT.emptyState?.[section] as { class: string }).class;

describe("KwEmptyState", () => {
  it("renders the title as an h2 by default", async () => {
    const screen = await setup({ title: "No invoices" });
    await expect
      .element(screen.getByRole("heading", { level: 2, name: "No invoices" }))
      .toBeVisible();
  });

  it("uses headingLevel for the heading element", async () => {
    const screen = await setup({ title: "No invoices", headingLevel: 4 });
    await expect
      .element(screen.getByRole("heading", { level: 4, name: "No invoices" }))
      .toBeVisible();
  });

  it("renders only the root when there is no content", async () => {
    const screen = await setup();
    const root = screen.container.querySelector('[data-kw-name="empty-state"]');
    expect(root).not.toBeNull();
    expect(root?.children).toHaveLength(0);
  });

  it("puts the data-kw hooks on the root and each section", async () => {
    const screen = await setup(
      { title: "T", description: "D" },
      { icon: () => "i", actions: () => h("button", "Go") },
    );
    const sections = [...screen.container.querySelectorAll("[data-kw-section]")].map(
      (el) => el.getAttribute("data-kw-section"),
    );
    expect(sections).toEqual(["root", "icon", "title", "description", "actions"]);
  });

  it("hides the icon from assistive technology by default", async () => {
    const screen = await setup({}, { icon: () => "i" });
    const icon = screen.container.querySelector('[data-kw-section="icon"]');
    expect(icon?.getAttribute("aria-hidden")).toBe("true");
  });

  it("lets pt remove aria-hidden from a meaningful icon", async () => {
    const screen = await setup(
      { pt: { icon: { "aria-hidden": undefined } } },
      { icon: () => "i" },
    );
    const icon = screen.container.querySelector('[data-kw-section="icon"]');
    expect(icon?.hasAttribute("aria-hidden")).toBe(false);
  });

  it("lets the description slot replace the prop", async () => {
    const screen = await setup(
      { description: "from prop" },
      { description: () => ["Try again or ", h("a", { href: "#" }, "clear filters")] },
    );
    await expect.element(screen.getByRole("link", { name: "clear filters" })).toBeVisible();
    expect(screen.container.textContent).not.toContain("from prop");
  });

  it("renders the actions slot", async () => {
    const screen = await setup({}, { actions: () => h("button", "Create") });
    await expect.element(screen.getByRole("button", { name: "Create" })).toBeVisible();
  });

  it("applies the kwenzioPT preset, and a local pt adds to it", async () => {
    const screen = await setup({ title: "T", pt: { title: { class: "local" } } });
    const title = screen.getByRole("heading").element();
    expect(title.className).toBe(`${presetClass("title")} local`);
  });

  it("applies no preset with unstyled: true", async () => {
    const screen = await setup({ title: "T" }, {}, { unstyled: true });
    expect(screen.getByRole("heading").element().className).toBe("");
    const root = screen.container.querySelector('[data-kw-name="empty-state"]');
    expect(root?.className).toBe("");
  });

  it("calls function-form pt with the props, after defaults", async () => {
    const screen = await setup({
      pt: { root: ({ props }) => ({ "data-level": String(props.headingLevel) }) },
    });
    const root = screen.container.querySelector('[data-kw-name="empty-state"]');
    expect(root?.getAttribute("data-level")).toBe("2");
    expect(root?.className).toBe(presetClass("root"));
  });

  it("passes other attributes (for example role) to the root", async () => {
    const screen = await render(KwEmptyState, {
      props: { title: "No results" },
      attrs: { role: "status" },
      global: { plugins: [[KwenzioUI, { primevue: false }]] },
    });
    await expect.element(screen.getByRole("status")).toBeVisible();
  });
});
