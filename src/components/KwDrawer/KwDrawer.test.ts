import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { renderKw } from "../../test/render";
import KwDrawer from "./KwDrawer.vue";

const drawer = () => document.querySelector<HTMLElement>('[data-kw-name="drawer"]');
const slots = { default: () => h("button", { type: "button" }, "Inside") };

describe("KwDrawer", () => {
  it("puts the position in data-p for the styles", async () => {
    await renderKw(KwDrawer, { visible: true, position: "right", header: "Filters" }, slots);
    await expect.poll(drawer).not.toBeNull();
    expect(drawer()?.getAttribute("role")).toBe("dialog");
    expect(document.getElementById(drawer()!.getAttribute("aria-labelledby")!)?.textContent).toBe("Filters");
    expect(drawer()?.getAttribute("data-p")).toContain("right");
    expect(drawer()?.className).toContain("data-[p~=right]:w-80");
  });

  it("has a named close button with a Lucide icon, and closes on Escape", async () => {
    const onUpdate = vi.fn();
    await renderKw(KwDrawer, { visible: true, header: "Filters", "onUpdate:visible": onUpdate }, slots);
    await expect.poll(drawer).not.toBeNull();
    const close = drawer()!.querySelector<HTMLElement>('button[aria-label="Close"]')!;
    expect(close.querySelector("svg")?.getAttribute("class")).toContain("lucide-x");
    await userEvent.keyboard("{Escape}");
    expect(onUpdate).toHaveBeenCalledWith(false);
  });

  it("moves the focus inside, and the close button has the focus ring", async () => {
    await renderKw(KwDrawer, { visible: true, header: "Filters" }, slots);
    await expect.poll(drawer).not.toBeNull();
    await expect.poll(() => drawer()?.contains(document.activeElement)).toBe(true);
    const close = drawer()!.querySelector<HTMLElement>('button[aria-label="Close"]')!;
    expect(close.className).toContain("focus-visible:outline-kw-focus");
  });

  it("has no axe violations", async () => {
    await renderKw(KwDrawer, { visible: true, header: "Filters" }, slots);
    await expect.poll(drawer).not.toBeNull();
    await expectNoAxeViolations(drawer()!);
  });
});
