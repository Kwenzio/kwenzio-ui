import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { defineComponent, h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { renderKw } from "../../test/render";
import KwConfirmDialog from "./KwConfirmDialog.vue";
import { useKwConfirm } from "./useKwConfirm";

// a button that asks for a confirmation with useKwConfirm()
const demo = (accept: () => void, reject: () => void) =>
  defineComponent({
    setup() {
      const confirm = useKwConfirm();
      const ask = () =>
        confirm.require({ header: "Delete project?", message: "You cannot undo this.", accept, reject });
      return () => [h("button", { type: "button", onClick: ask }, "Delete"), h(KwConfirmDialog)];
    },
  });

const dialog = () => document.querySelector<HTMLElement>('[data-kw-name="confirm-dialog"]');

describe("KwConfirmDialog", () => {
  it("opens an alertdialog with the message and the Kwenzio styles", async () => {
    const screen = await renderKw(demo(vi.fn(), vi.fn()));
    await screen.getByRole("button", { name: "Delete" }).click();
    await expect.poll(dialog).not.toBeNull();
    expect(dialog()?.getAttribute("role")).toBe("alertdialog");
    expect(dialog()?.querySelector('[data-kw-section="message"]')?.textContent).toBe("You cannot undo this.");
    expect(dialog()?.className).toContain("shadow-kw-lg");
  });

  it("calls accept and reject from the footer buttons", async () => {
    const accept = vi.fn();
    const reject = vi.fn();
    const screen = await renderKw(demo(accept, reject));
    await screen.getByRole("button", { name: "Delete" }).click();
    await screen.getByRole("button", { name: "Yes" }).click();
    expect(accept).toHaveBeenCalled();
    await screen.getByRole("button", { name: "Delete" }).click();
    await screen.getByRole("button", { name: "No" }).click();
    expect(reject).toHaveBeenCalled();
  });

  it("focuses the accept button and closes on Escape", async () => {
    const screen = await renderKw(demo(vi.fn(), vi.fn()));
    await screen.getByRole("button", { name: "Delete" }).click();
    await expect.poll(() => document.activeElement?.textContent).toBe("Yes");
    await userEvent.keyboard("{Escape}");
    await expect.poll(dialog).toBeNull();
  });

  it("shows the focus ring on the footer buttons", async () => {
    const screen = await renderKw(demo(vi.fn(), vi.fn()));
    await screen.getByRole("button", { name: "Delete" }).click();
    const yes = screen.getByRole("button", { name: "Yes" });
    await expect.element(yes).toHaveFocus();
    expect(yes.element().className).toContain("focus-visible:outline-kw-focus");
    expect(screen.getByRole("button", { name: "No" }).element().className).toContain("focus-visible:outline-kw-focus");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(demo(vi.fn(), vi.fn()));
    await screen.getByRole("button", { name: "Delete" }).click();
    await expect.poll(dialog).not.toBeNull();
    await expectNoAxeViolations(dialog()!);
  });
});
