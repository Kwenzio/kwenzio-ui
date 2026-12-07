import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwFileUpload from "./KwFileUpload.vue";

// add files as the browser does when the user chooses them
const choose = (container: HTMLElement, ...files: File[]) => {
  const input = kwRoot(container, "file-upload").querySelector<HTMLInputElement>('input[type="file"]')!;
  const data = new DataTransfer();
  files.forEach((f) => data.items.add(f));
  input.files = data.files;
  input.dispatchEvent(new Event("change", { bubbles: true }));
};
const file = (name: string, size = 10) => new File(["x".repeat(size)], name, { type: "text/plain" });
const empty = { empty: () => "Drop files here" };

describe("KwFileUpload", () => {
  it("renders a box with a hidden input and named buttons with Lucide icons", async () => {
    const screen = await renderKw(KwFileUpload, { name: "files" }, empty);
    const root = kwRoot(screen.container, "file-upload");
    expect(kwSection(root, "input")?.hidden).toBe(true);
    const chooseButton = screen.getByRole("button", { name: "Choose" }).element();
    expect(chooseButton.querySelector("svg")?.getAttribute("class")).toContain("lucide-plus");
    expect(screen.getByRole("button", { name: "Upload" }).element().querySelector("svg")?.getAttribute("class")).toContain("lucide-upload");
    expect(kwSection(root, "empty")?.textContent).toBe("Drop files here");
  });

  it("lists the chosen files, and the remove button removes one", async () => {
    const onSelect = vi.fn();
    const screen = await renderKw(KwFileUpload, { name: "files", multiple: true, onSelect }, empty);
    choose(screen.container, file("a.txt"), file("b.txt"));
    const root = kwRoot(screen.container, "file-upload");
    await expect.poll(() => root.querySelectorAll('[data-kw-section="file"]').length).toBe(2);
    expect(onSelect).toHaveBeenCalled();
    expect(kwSection(root, "fileName")?.textContent).toBe("a.txt");
    expect(root.querySelector('[data-kw-name="badge"]')?.textContent).toBe("Pending");
    const remove = screen.getByRole("button", { name: "Remove" }).first();
    expect(remove.element().querySelector("svg")?.getAttribute("class")).toContain("lucide-x");
    await userEvent.click(remove);
    await expect.poll(() => root.querySelectorAll('[data-kw-section="file"]').length).toBe(1);
  });

  it("shows an error message for a file that is too large", async () => {
    const screen = await renderKw(KwFileUpload, { name: "files", maxFileSize: 5 }, empty);
    choose(screen.container, file("big.txt", 50));
    const root = kwRoot(screen.container, "file-upload");
    await expect.poll(() => root.querySelector('[data-kw-name="message"]')?.textContent).toContain("big.txt");
    expect(root.querySelector('[data-kw-section="file"]')).toBeNull();
  });

  it("highlights the drop zone while a file is dragged over it", async () => {
    const screen = await renderKw(KwFileUpload, { name: "files" }, empty);
    const content = kwSection(kwRoot(screen.container, "file-upload"), "content")!;
    expect(content.className).toContain("data-[p-highlight=true]:border-kw-primary");
    content.dispatchEvent(new DragEvent("dragover", { bubbles: true, cancelable: true, dataTransfer: new DataTransfer() }));
    expect(content.getAttribute("data-p-highlight")).toBe("true");
    content.dispatchEvent(new DragEvent("dragleave", { bubbles: true }));
    expect(content.getAttribute("data-p-highlight")).toBe("false");
  });

  it("has a basic mode, and uses the user's icon slots", async () => {
    const screen = await renderKw(KwFileUpload, { mode: "basic", name: "file" }, {
      chooseicon: (scope) => h("svg", { ...scope, "data-testid": "mine" }),
    });
    const root = kwRoot(screen.container, "file-upload");
    expect(root.className).toContain("items-start");
    expect(kwSection(root, "basicContent")).not.toBeNull();
    expect(screen.getByTestId("mine").element().getAttribute("data-kw-section")).toBe("icon");
  });

  it("shows the focus ring on the choose button", async () => {
    const screen = await renderKw(KwFileUpload, { name: "files" }, empty);
    await userEvent.tab();
    const chooseButton = screen.getByRole("button", { name: "Choose" });
    await expect.element(chooseButton).toHaveFocus();
    expect(chooseButton.element().className).toContain("focus-visible:outline-kw-focus");
  });

  it("has no axe violations, empty and with files", async () => {
    const screen = await renderKw(KwFileUpload, { name: "files", multiple: true }, empty);
    await expectNoAxeViolations(screen.container);
    choose(screen.container, file("a.txt"));
    await expect.poll(() => screen.container.querySelector('[data-kw-section="file"]')).not.toBeNull();
    await expectNoAxeViolations(screen.container);

    const basic = await renderKw(KwFileUpload, { mode: "basic", name: "file" });
    await expectNoAxeViolations(basic.container);
  });
});
