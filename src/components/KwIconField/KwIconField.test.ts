import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, renderKw } from "../../test/render";
import KwInputIcon from "../KwInputIcon/KwInputIcon.vue";
import KwInputText from "../KwInputText/KwInputText.vue";
import KwIconField from "./KwIconField.vue";

const icon = () => h(KwInputIcon, null, { default: () => h("svg", { "aria-hidden": "true" }) });
const input = () => h(KwInputText, { "aria-label": "Search" });

describe("KwIconField", () => {
  it("renders the icon and the field in the order given", async () => {
    const screen = await renderKw(KwIconField, {}, { default: () => [icon(), input()] });
    const root = kwRoot(screen.container, "icon-field");
    const names = [...root.children].map((child) => child.getAttribute("data-kw-name"));
    expect(names).toEqual(["input-icon", "input-text"]);
  });

  it("places the icons and gives the field room for them", async () => {
    const screen = await renderKw(KwIconField, {}, { default: () => [icon(), input(), icon()] });
    const classes = kwRoot(screen.container, "icon-field").className;
    expect(classes).toContain("[&>[data-kw-name=input-icon]:first-child]:start-kw-3");
    expect(classes).toContain("[&>[data-kw-name=input-icon]:last-child]:end-kw-3");
    expect(classes).toContain("[&>[data-kw-name=input-icon]:first-child~*]:ps-");
  });

  it("keeps the field focusable: the icon is not in the Tab order", async () => {
    const screen = await renderKw(KwIconField, {}, { default: () => [icon(), input()] });
    await userEvent.tab();
    await expect.element(screen.getByRole("textbox", { name: "Search" })).toHaveFocus();
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwIconField, {}, { default: () => [icon(), input()] });
    await expectNoAxeViolations(screen.container);
  });
});
