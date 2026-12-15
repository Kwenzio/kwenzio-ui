import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, renderKw } from "../../test/render";
import KwInputText from "../KwInputText/KwInputText.vue";
import KwInputGroup from "./KwInputGroup.vue";
import KwInputGroupAddon from "./KwInputGroupAddon.vue";

const demo = {
  setup: () => () =>
    h(KwInputGroup, null, {
      default: () => [
        h(KwInputGroupAddon, null, { default: () => "https://" }),
        h(KwInputText, { "aria-label": "Website" }),
        h(KwInputGroupAddon, null, { default: () => ".com" }),
      ],
    }),
};

describe("KwInputGroup", () => {
  it("renders the addons and the field in one row", async () => {
    const screen = await renderKw(demo);
    const root = kwRoot(screen.container, "input-group");
    expect(root.className).toContain("flex");
    const addons = root.querySelectorAll('[data-kw-name="input-group-addon"]');
    expect([...addons].map((a) => a.textContent)).toEqual(["https://", ".com"]);
    expect(addons[0].className).toContain("bg-kw-surface");
  });

  it("rounds only the outer corners, with logical classes", async () => {
    const screen = await renderKw(demo);
    const root = kwRoot(screen.container, "input-group");
    expect(root.className).toContain("[&>*:first-child]:rounded-s-kw-md");
    expect(root.className).toContain("[&>*:last-child]:rounded-e-kw-md");
  });

  it("keeps the field in the tab order with its focus ring", async () => {
    const screen = await renderKw(demo);
    await userEvent.tab();
    await expect.element(screen.getByRole("textbox", { name: "Website" })).toHaveFocus();
    expect(kwRoot(screen.container, "input-text").className).toContain("focus-visible:outline-kw-focus");
  });

  it("adds the user's pt to each part", async () => {
    const screen = await renderKw({
      setup: () => () =>
        h(KwInputGroup, { pt: { root: { class: "my-group" } } }, {
          default: () => [h(KwInputGroupAddon, { pt: { root: { class: "my-addon" } } }, { default: () => "@" }), h(KwInputText, { "aria-label": "User" })],
        }),
    });
    expect(kwRoot(screen.container, "input-group").classList).toContain("my-group");
    expect(kwRoot(screen.container, "input-group-addon").classList).toContain("my-addon");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(demo);
    await expectNoAxeViolations(screen.container);
  });
});
