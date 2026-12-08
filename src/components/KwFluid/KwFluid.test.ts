import { describe, expect, it } from "vitest";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, renderKw } from "../../test/render";
import KwInputText from "../KwInputText/KwInputText.vue";
import KwFluid from "./KwFluid.vue";

const demo = {
  setup: () => () => h(KwFluid, null, { default: () => [h(KwInputText, { "aria-label": "Name" })] }),
};

describe("KwFluid", () => {
  it("makes the fields inside it full width", async () => {
    const screen = await renderKw(demo);
    const input = kwRoot(screen.container, "input-text");
    expect(input.getAttribute("data-p")).toContain("fluid");
    // the tests load no Tailwind CSS, so check the class, not the width
    expect(input.className).toContain("data-[p~=fluid]:w-full");
  });

  it("lets a field leave fluid mode with fluid false", async () => {
    const screen = await renderKw({
      setup: () => () => h(KwFluid, null, { default: () => [h(KwInputText, { "aria-label": "Name", fluid: false })] }),
    });
    expect(kwRoot(screen.container, "input-text").getAttribute("data-p") ?? "").not.toContain("fluid");
  });

  it("adds the user's pt to the root", async () => {
    const screen = await renderKw(KwFluid, { pt: { root: { class: "my-fluid" } } }, { default: () => "x" });
    expect(kwRoot(screen.container, "fluid").classList).toContain("my-fluid");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(demo);
    await expectNoAxeViolations(screen.container);
  });
});
