import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-vue";
import { h } from "vue";
import { KwenzioUI, type KwenzioConfig } from "../../config";
import { expectNoAxeViolations } from "../../test/axe";
import KwButton from "./KwButton.vue";
import type { KwButtonProps } from "./types";

// the PrimeVue props are not in KwButtonProps at runtime, but users pass them
type Props = KwButtonProps & Record<string, unknown>;
type Slots = Partial<Record<"default" | "icon" | "loadingicon", (scope: Record<string, unknown>) => unknown>>;

function setup(props: Props = {}, slots: Slots = {}, config: KwenzioConfig = {}) {
  return render(KwButton, {
    props,
    slots,
    global: { plugins: [[KwenzioUI, config]] },
  });
}

const root = (container: Element) =>
  container.querySelector<HTMLElement>('[data-kw-name="button"]')!;

describe("KwButton", () => {
  it("renders a native button with type=button and the label", async () => {
    const screen = await setup({ label: "Save" });
    const button = screen.getByRole("button", { name: "Save" });
    await expect.element(button).toBeVisible();
    await expect.element(button).toHaveAttribute("type", "button");
  });

  it("puts the data-kw hooks on the root and the sections", async () => {
    const screen = await setup({ label: "Save", icon: "my-icon" });
    const el = root(screen.container);
    expect(el.getAttribute("data-kw-section")).toBe("root");
    const sections = [...el.querySelectorAll("[data-kw-section]")].map((s) =>
      s.getAttribute("data-kw-section"),
    );
    expect(sections).toEqual(["icon", "label"]);
  });

  it("calls the click handler on click, Enter and Space", async () => {
    const onClick = vi.fn();
    const screen = await setup({ label: "Save", onClick });
    await screen.getByRole("button").click();
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it("is focusable with Tab and gets the focus ring class", async () => {
    const screen = await setup({ label: "Save" });
    await userEvent.tab();
    const button = screen.getByRole("button");
    await expect.element(button).toHaveFocus();
    expect(root(screen.container).className).toContain("focus-visible:outline-kw-focus");
  });

  it("disables the button: no click, disabled style", async () => {
    const onClick = vi.fn();
    const screen = await setup({ label: "Save", disabled: true, onClick });
    const button = screen.getByRole("button");
    await expect.element(button).toBeDisabled();
    await button.click({ force: true });
    expect(onClick).not.toHaveBeenCalled();
    expect(root(screen.container).className).toContain("opacity-50");
  });

  it("disables the button and spins the icon while loading", async () => {
    const screen = await setup({ label: "Save", loading: true });
    await expect.element(screen.getByRole("button")).toBeDisabled();
    const spinner = root(screen.container).querySelector('[data-kw-section="loadingIcon"]');
    expect(spinner?.getAttribute("class")).toContain("animate-spin");
  });

  it("uses Lucide's loading icon, unless the user gives a slot or a class", async () => {
    const lucide = await setup({ label: "Save", loading: true });
    const icon = root(lucide.container).querySelector('[data-kw-section="loadingIcon"]');
    expect(icon?.getAttribute("class")).toContain("lucide-loader-circle");
    expect(icon?.getAttribute("aria-hidden")).toBe("true");

    const slot = await setup({ label: "Save", loading: true }, { loadingicon: (scope) => h("svg", { ...scope, "data-testid": "mine" }) });
    expect(slot.container.querySelector('[data-testid="mine"]')?.getAttribute("data-kw-section")).toBe("loadingIcon");
    expect(slot.container.querySelector(".lucide")).toBeNull();

    const iconClass = await setup({ label: "Save", loading: true, loadingIcon: "my-spinner" });
    expect(iconClass.container.querySelector("span.my-spinner")).not.toBeNull();
    expect(iconClass.container.querySelector(".lucide")).toBeNull();
  });

  it("uses the PrimeVue variant props in the preset", async () => {
    const screen = await setup({ label: "Delete", severity: "danger", outlined: true });
    const classes = root(screen.container).className;
    expect(classes).toContain("text-kw-error");
    expect(classes).toContain("bg-transparent");
    expect(classes).not.toContain("bg-kw-primary");
  });

  it.each([
    ["success", "bg-kw-success", "text-kw-on-status"],
    ["info", "bg-kw-info", "text-kw-on-status"],
    ["warn", "bg-kw-warning", "text-kw-on-status"],
    ["danger", "bg-kw-error", "text-kw-on-status"],
    ["help", "bg-kw-accent", "text-kw-on-status"],
    ["contrast", "bg-kw-fg", "text-kw-bg"],
    ["unknown", "bg-kw-primary", "text-kw-on-primary"],
  ])("maps severity %s to its tokens", async (severity, bg, text) => {
    const screen = await setup({ label: "Save", severity });
    const classes = root(screen.container).className.split(" ");
    expect(classes).toContain(bg);
    expect(classes).toContain(text);
  });

  it("uses the shadow token when raised", async () => {
    const screen = await setup({ label: "Save", raised: true });
    expect(root(screen.container).className).toContain("shadow-kw-sm");
  });

  it("gives function-form pt PrimeVue's props and state", async () => {
    const seen: unknown[] = [];
    await setup({
      label: "Save",
      size: "small",
      disabled: true,
      pt: {
        root: ({ props, state }) => {
          seen.push([props.size, state.disabled]);
          return {};
        },
      },
    });
    expect(seen).toContainEqual(["small", true]);
  });

  it("adds local and global pt to the preset", async () => {
    const screen = await setup(
      { label: "Save", pt: { root: { class: "local-class" } } },
      {},
      { pt: { button: { root: { class: "global-class" } } } },
    );
    const classes = root(screen.container).className;
    expect(classes).toContain("bg-kw-primary");
    expect(classes).toContain("global-class");
    expect(classes).toContain("local-class");
  });

  it("removes the preset with unstyled: true, but keeps the hooks", async () => {
    const screen = await setup({ label: "Save" }, {}, { unstyled: true });
    const el = root(screen.container);
    expect(el.className).not.toContain("bg-kw-primary");
    expect(el.getAttribute("data-kw-section")).toBe("root");
  });

  it("forwards the icon slot with its styles in the scope", async () => {
    const screen = await setup(
      { label: "Add" },
      { icon: (scope) => h("svg", { ...scope, "data-testid": "my-icon" }) },
    );
    const icon = screen.container.querySelector('[data-testid="my-icon"]');
    expect(icon?.getAttribute("data-kw-section")).toBe("icon");
    expect(icon?.getAttribute("class")).toContain("shrink-0");
  });

  it("has no axe violations: label, icon-only and loading", async () => {
    const icon = () => h("svg", { "aria-hidden": "true" });
    const labeled = await setup({ label: "Save" });
    await expectNoAxeViolations(labeled.container);
    const iconOnly = await setup({ "aria-label": "Add" }, { icon });
    await expectNoAxeViolations(iconOnly.container);
    const loading = await setup({ label: "Save", loading: true });
    await expectNoAxeViolations(loading.container);
  });

  it("forwards the default slot instead of the label", async () => {
    const screen = await setup({ label: "Ignored" }, { default: () => "Custom content" });
    await expect.element(screen.getByRole("button")).toHaveTextContent("Custom content");
  });
});
