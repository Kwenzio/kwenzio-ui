import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwButton from "../KwButton/KwButton.vue";
import KwToolbar from "./KwToolbar.vue";

const slots = {
  start: () => [h(KwButton, { label: "New" }), h(KwButton, { label: "Upload", severity: "secondary" })],
  center: () => "3 selected",
  end: () => h(KwButton, { label: "Export", outlined: true }),
};

describe("KwToolbar", () => {
  it("is a toolbar with 3 groups", async () => {
    const screen = await renderKw(KwToolbar, { "aria-label": "Files" }, slots);
    await expect.element(screen.getByRole("toolbar", { name: "Files" })).toBeVisible();
    const root = kwRoot(screen.container, "toolbar");
    expect(kwSection(root, "start")?.querySelectorAll("button")).toHaveLength(2);
    expect(kwSection(root, "center")?.textContent).toBe("3 selected");
    expect(kwSection(root, "end")?.textContent).toBe("Export");
    expect(root.className).toContain("justify-between");
  });

  it("keeps each control in the Tab order", async () => {
    const screen = await renderKw(KwToolbar, { "aria-label": "Files" }, slots);
    await userEvent.tab();
    await expect.element(screen.getByRole("button", { name: "New" })).toHaveFocus();
    await userEvent.tab();
    await userEvent.tab();
    await expect.element(screen.getByRole("button", { name: "Export" })).toHaveFocus();
  });

  it("adds the user's pt to each group", async () => {
    const screen = await renderKw(KwToolbar, { pt: { root: { class: "my-bar" }, end: { class: "my-end" } } }, slots);
    const root = kwRoot(screen.container, "toolbar");
    expect(root.classList).toContain("my-bar");
    expect(kwSection(root, "end")?.classList).toContain("my-end");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwToolbar, { "aria-label": "Files" }, slots);
    await expectNoAxeViolations(screen.container);
  });
});
