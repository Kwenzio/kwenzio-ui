import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw, type TestSlots } from "../../test/render";
import KwInplace from "./KwInplace.vue";

// a display text, and an input with a close button in the content
const editSlots: TestSlots = {
  display: () => "Acme Inc.",
  content: ({ closeCallback }) => [
    h("input", { "aria-label": "Company name", value: "Acme Inc." }),
    h("button", { type: "button", onClick: closeCallback }, "Save"),
  ],
};

describe("KwInplace", () => {
  it("shows the display as a button with the Kwenzio styles", async () => {
    const screen = await renderKw(KwInplace, {}, editSlots);
    const display = screen.getByRole("button", { name: "Acme Inc." });
    await expect.element(display).toHaveAttribute("tabindex", "0");
    expect(display.element().className).toContain("focus-visible:outline-kw-focus");
    expect(kwRoot(screen.container, "inplace")).toBeTruthy();
  });

  it("opens with Enter and moves the focus to the first field", async () => {
    const onOpen = vi.fn();
    const screen = await renderKw(KwInplace, { onOpen }, editSlots);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await expect.element(screen.getByRole("textbox", { name: "Company name" })).toHaveFocus();
    expect(onOpen).toHaveBeenCalledOnce();
  });

  it("opens with Space, as a native button does", async () => {
    const screen = await renderKw(KwInplace, {}, editSlots);
    await userEvent.tab();
    await userEvent.keyboard(" ");
    await expect.element(screen.getByRole("textbox", { name: "Company name" })).toHaveFocus();
  });

  it("closes with Escape and moves the focus back to the display", async () => {
    const onClose = vi.fn();
    const screen = await renderKw(KwInplace, { onClose }, editSlots);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await expect.element(screen.getByRole("textbox")).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await expect.element(screen.getByRole("button", { name: "Acme Inc." })).toHaveFocus();
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("does not close when a child already used Escape", async () => {
    const screen = await renderKw(KwInplace, { active: true }, {
      ...editSlots,
      content: () => h("input", { "aria-label": "Search", onKeydown: (event: KeyboardEvent) => event.preventDefault() }),
    });
    await userEvent.click(screen.getByRole("textbox"));
    await userEvent.keyboard("{Escape}");
    await expect.element(screen.getByRole("textbox", { name: "Search" })).toBeInTheDocument();
  });

  it("closes with the closeCallback of the content slot", async () => {
    const screen = await renderKw(KwInplace, {}, editSlots);
    await userEvent.click(screen.getByRole("button", { name: "Acme Inc." }));
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await expect.element(screen.getByRole("button", { name: "Acme Inc." })).toHaveFocus();
  });

  it("is not in the tab order and does not open when it is disabled", async () => {
    const screen = await renderKw(KwInplace, { disabled: "" }, editSlots);
    const display = screen.getByRole("button", { name: "Acme Inc." });
    await expect.element(display).toHaveAttribute("aria-disabled", "true");
    await expect.element(display).toHaveAttribute("tabindex", "-1");
    await userEvent.click(display, { force: true });
    expect(screen.container.querySelector("input")).toBeNull();
  });

  it("starts open with `active`, and gives the content its styles", async () => {
    const screen = await renderKw(KwInplace, { active: true }, editSlots);
    const content = kwSection(kwRoot(screen.container, "inplace"), "content");
    expect(content?.className).toContain("inline-flex");
    // no user action, so the focus does not move
    await expect.element(screen.getByRole("textbox")).not.toHaveFocus();
  });

  it("lets the user's pt win over the internal fix", async () => {
    const screen = await renderKw(KwInplace, { pt: { display: { "aria-label": "Edit the company name" } } }, editSlots);
    await expect.element(screen.getByRole("button", { name: "Edit the company name" })).toBeInTheDocument();
  });

  it("has no axe violations when closed and when open", async () => {
    const screen = await renderKw(KwInplace, {}, editSlots);
    await expectNoAxeViolations(screen.container);
    await userEvent.click(screen.getByRole("button", { name: "Acme Inc." }));
    await expectNoAxeViolations(screen.container);
  });
});
