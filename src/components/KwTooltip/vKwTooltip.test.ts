import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { h, withDirectives } from "vue";
import { render } from "vitest-browser-vue";
import { KwenzioUI, type KwenzioConfig } from "../../config";
import { expectNoAxeViolations } from "../../test/axe";
import type { KwTooltipValue } from "./types";
import { vKwTooltip } from "./vKwTooltip";

// a button with v-kw-tooltip, the value and the modifiers
function renderTip(value: KwTooltipValue, modifiers: Record<string, boolean> = {}, config: KwenzioConfig = {}) {
  return render(
    { setup: () => () => withDirectives(h("button", { type: "button" }, "Save"), [[vKwTooltip, value, undefined, modifiers]]) },
    { global: { plugins: [[KwenzioUI, config]] } },
  );
}

const tooltip = () => document.querySelector<HTMLElement>('[role="tooltip"]');
const section = (name: string) => tooltip()?.querySelector<HTMLElement>(`[data-kw-section="${name}"]`);

describe("vKwTooltip", () => {
  it("shows the text with the Kwenzio styles on hover, and hides on leave", async () => {
    const screen = await renderTip("Save the file");
    await userEvent.hover(screen.getByRole("button"));
    await expect.poll(tooltip).not.toBeNull();
    expect(tooltip()?.getAttribute("data-kw-name")).toBe("tooltip");
    expect(section("text")?.textContent).toBe("Save the file");
    expect(section("text")?.className).toContain("bg-kw-fg");
    // a tooltip that hides itself does not take the pointer
    expect(tooltip()?.className).toContain("pointer-events-none");
    await userEvent.unhover(screen.getByRole("button"));
    await expect.poll(tooltip).toBeNull();
  });

  it("puts the position in data-p-position for the arrow styles", async () => {
    const screen = await renderTip("Below", { bottom: true });
    await userEvent.hover(screen.getByRole("button"));
    await expect.poll(tooltip).not.toBeNull();
    expect(tooltip()?.getAttribute("data-p-position")).toBe("bottom");
    expect(section("arrow")?.className).toContain("group-data-[p-position=bottom]:-translate-x-1/2");
  });

  it("merges the preset, the global pt and the local pt", async () => {
    const screen = await renderTip(
      { value: "Hi", autoHide: false, pt: { text: { class: "local-class" } } },
      {},
      { pt: { tooltip: { text: { class: "global-class" } } } },
    );
    await userEvent.hover(screen.getByRole("button"));
    await expect.poll(tooltip).not.toBeNull();
    const classes = section("text")?.className ?? "";
    expect(classes).toContain("bg-kw-fg");
    expect(classes).toContain("global-class");
    expect(classes).toContain("local-class");
    expect(tooltip()?.className).not.toContain("pointer-events-none");
  });

  it("shows on focus with .focus, and Escape hides it", async () => {
    await renderTip("Save the file", { focus: true });
    await userEvent.tab();
    await expect.poll(tooltip).not.toBeNull();
    await userEvent.keyboard("{Escape}");
    await expect.poll(tooltip).toBeNull();
  });

  it("has no axe violations", async () => {
    const screen = await renderTip("Save the file");
    await userEvent.hover(screen.getByRole("button"));
    await expect.poll(tooltip).not.toBeNull();
    // the tooltip is in <body>, outside the container
    await expectNoAxeViolations(tooltip()!);
    await expectNoAxeViolations(screen.container);
  });
});
