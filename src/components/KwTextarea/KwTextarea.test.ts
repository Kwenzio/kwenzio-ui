import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-vue";
import { h, ref } from "vue";
import { KwenzioUI } from "../../config";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, renderKw } from "../../test/render";
import KwTextarea from "./KwTextarea.vue";

describe("KwTextarea", () => {
  it("updates v-model as the user types", async () => {
    const value = ref("");
    const screen = await render(
      { setup: () => () => h(KwTextarea, { "aria-label": "Note", modelValue: value.value, "onUpdate:modelValue": (v: string) => (value.value = v) }) },
      { global: { plugins: [KwenzioUI] } },
    );
    await userEvent.type(screen.getByRole("textbox", { name: "Note" }), "Hello");
    expect(value.value).toBe("Hello");
  });

  it("has the field styles, and no resize handle with autoResize", async () => {
    const normal = await renderKw(KwTextarea, { "aria-label": "Note" });
    const root = kwRoot(normal.container, "textarea");
    expect(root.tagName).toBe("TEXTAREA");
    expect(root.className).toContain("resize-y");
    const auto = await renderKw(KwTextarea, { "aria-label": "Auto", autoResize: true });
    expect(kwRoot(auto.container, "textarea").className).toContain("resize-none");
  });

  it("shows invalid in data-p for the styles", async () => {
    const screen = await renderKw(KwTextarea, { "aria-label": "Note", invalid: true });
    expect(kwRoot(screen.container, "textarea").getAttribute("data-p")).toContain("invalid");
  });

  it("is focusable with Tab and gets the focus ring class", async () => {
    const screen = await renderKw(KwTextarea, { "aria-label": "Note" });
    await userEvent.tab();
    await expect.element(screen.getByRole("textbox", { name: "Note" })).toHaveFocus();
    expect(kwRoot(screen.container, "textarea").className).toContain("focus-visible:outline-kw-focus");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwTextarea, { "aria-label": "Note" });
    await expectNoAxeViolations(screen.container);
  });
});
