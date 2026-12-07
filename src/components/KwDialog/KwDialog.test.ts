import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { renderKw } from "../../test/render";
import KwDialog from "./KwDialog.vue";

const dialog = () => document.querySelector<HTMLElement>('[data-kw-name="dialog"]');
const section = (name: string) => dialog()?.querySelector<HTMLElement>(`[data-kw-section="${name}"]`);
const slots = { default: () => h("button", { type: "button" }, "Inside") };

describe("KwDialog", () => {
  it("renders a named modal dialog with the Kwenzio styles", async () => {
    await renderKw(KwDialog, { visible: true, modal: true, header: "Edit profile" }, slots);
    await expect.poll(dialog).not.toBeNull();
    const root = dialog()!;
    expect(root.getAttribute("role")).toBe("dialog");
    expect(root.getAttribute("aria-modal")).toBe("true");
    expect(document.getElementById(root.getAttribute("aria-labelledby")!)?.textContent).toBe("Edit profile");
    expect(root.className).toContain("shadow-kw-lg");
    expect(document.querySelector('[data-kw-section="mask"]')?.className).toContain("data-[p~=modal]:bg-kw-backdrop");
  });

  it("gives the close button the KwButton styles and a Lucide icon", async () => {
    await renderKw(KwDialog, { visible: true, header: "Edit" }, slots);
    await expect.poll(dialog).not.toBeNull();
    const close = section("headerActions")!.querySelector("button")!;
    expect(close.getAttribute("aria-label")).toBe("Close");
    expect(close.className).toContain("rounded-kw-pill");
    expect(close.querySelector("svg")?.getAttribute("class")).toContain("lucide-x");
    expect(close.querySelector("svg")?.getAttribute("data-kw-section")).toBe("icon");
  });

  it("closes on Escape", async () => {
    const onUpdate = vi.fn();
    await renderKw(KwDialog, { visible: true, header: "Edit", "onUpdate:visible": onUpdate }, slots);
    await expect.poll(dialog).not.toBeNull();
    await userEvent.keyboard("{Escape}");
    expect(onUpdate).toHaveBeenCalledWith(false);
  });

  it("swaps the maximize icon and fills the screen when maximized", async () => {
    await renderKw(KwDialog, { visible: true, header: "Report", maximizable: true }, slots);
    await expect.poll(dialog).not.toBeNull();
    const maximize = section("headerActions")!.querySelector("button")!;
    expect(maximize.getAttribute("aria-label")).toBe("Maximize");
    expect(maximize.querySelector("svg")?.getAttribute("class")).toContain("lucide-maximize");
    maximize.click();
    await expect.poll(() => dialog()?.getAttribute("data-p")).toContain("maximized");
    expect(maximize.querySelector("svg")?.getAttribute("class")).toContain("lucide-minimize");
    expect(maximize.getAttribute("aria-label")).toBe("Minimize");
  });

  it("does not add the Lucide icon when the user gives `closeIcon`", async () => {
    await renderKw(KwDialog, { visible: true, header: "Edit", closeIcon: "my-icon" }, slots);
    await expect.poll(dialog).not.toBeNull();
    expect(section("headerActions")!.querySelector(".lucide")).toBeNull();
  });

  it("moves the focus inside, and the close button has the focus ring", async () => {
    await renderKw(KwDialog, { visible: true, header: "Edit" }, slots);
    await expect.poll(dialog).not.toBeNull();
    await expect.poll(() => dialog()?.contains(document.activeElement)).toBe(true);
    const close = section("headerActions")!.querySelector("button")!;
    expect(close.className).toContain("focus-visible:outline-kw-focus");
  });

  it("has no axe violations", async () => {
    await renderKw(KwDialog, { visible: true, modal: true, header: "Edit profile", maximizable: true }, slots);
    await expect.poll(dialog).not.toBeNull();
    await expectNoAxeViolations(dialog()!);
  });
});
