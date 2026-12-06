import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, renderKw } from "../../test/render";
import KwInputText from "../KwInputText/KwInputText.vue";
import KwFloatLabel from "./KwFloatLabel.vue";

// the preset's selector for "the label floats"
const floated = ":has(:focus,:autofill,[value]:not([value='']))";
const field = () => [h(KwInputText, { id: "fl-email" }), h("label", { for: "fl-email" }, "Email")];

describe("KwFloatLabel", () => {
  it("names the field with the label", async () => {
    const screen = await renderKw(KwFloatLabel, {}, { default: field });
    await expect.element(screen.getByRole("textbox", { name: "Email" })).toBeInTheDocument();
  });

  it("floats the label on focus and when the field has a value", async () => {
    const screen = await renderKw(KwFloatLabel, {}, { default: field });
    const root = kwRoot(screen.container, "float-label");
    expect(root.matches(floated)).toBe(false);

    const input = screen.getByRole("textbox", { name: "Email" });
    await userEvent.type(input, "ab");
    expect(root.matches(floated)).toBe(true);

    // the label stays up without focus: Vue keeps the value attribute up to date
    (input.element() as HTMLInputElement).blur();
    expect(input.element().getAttribute("value")).toBe("ab");
    expect(root.matches(floated)).toBe(true);

    await userEvent.clear(input);
    (input.element() as HTMLInputElement).blur();
    expect(root.matches(floated)).toBe(false);
  });

  it("uses the styles of the variant", async () => {
    const over = await renderKw(KwFloatLabel, {}, { default: field });
    expect(kwRoot(over.container, "float-label").className).toContain("-translate-y-full");
    over.unmount();
    const on = await renderKw(KwFloatLabel, { variant: "on" }, { default: field });
    expect(kwRoot(on.container, "float-label").className).toContain("[&>label]:bg-kw-bg");
    on.unmount();
    const inside = await renderKw(KwFloatLabel, { variant: "in" }, { default: field });
    expect(kwRoot(inside.container, "float-label").className).toContain("[&_input]:pt-kw-5");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwFloatLabel, {}, { default: field });
    await expectNoAxeViolations(screen.container);
  });
});
