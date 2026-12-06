import { describe, expect, it } from "vitest";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, renderKw } from "../../test/render";
import KwInputText from "../KwInputText/KwInputText.vue";
import KwIftaLabel from "./KwIftaLabel.vue";

const field = () => [h(KwInputText, { id: "ifta-email" }), h("label", { for: "ifta-email" }, "Email")];

describe("KwIftaLabel", () => {
  it("names the field with the label", async () => {
    const screen = await renderKw(KwIftaLabel, {}, { default: field });
    await expect.element(screen.getByRole("textbox", { name: "Email" })).toBeInTheDocument();
  });

  it("puts the label at the top line in the field", async () => {
    const screen = await renderKw(KwIftaLabel, {}, { default: field });
    const classes = kwRoot(screen.container, "ifta-label").className;
    expect(classes).toContain("[&>label]:top-kw-2");
    expect(classes).toContain("[&_input]:pt-kw-5");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwIftaLabel, {}, { default: field });
    await expectNoAxeViolations(screen.container);
  });
});
