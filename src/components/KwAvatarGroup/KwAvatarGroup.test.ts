import { describe, expect, it } from "vitest";
import { h } from "vue";
import KwAvatar from "../KwAvatar/KwAvatar.vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwAvatarGroup from "./KwAvatarGroup.vue";

describe("KwAvatarGroup", () => {
  const avatars = () => [h(KwAvatar, { label: "A" }), h(KwAvatar, { label: "B" })];

  it("renders the avatars and overlaps them", async () => {
    const screen = await renderKw(KwAvatarGroup, {}, { default: avatars });
    const root = kwRoot(screen.container, "avatar-group");
    expect(root.querySelectorAll('[data-kw-name="avatar"]')).toHaveLength(2);
    expect(root.className).toContain("*:-ms-kw-3");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwAvatarGroup, {}, { default: avatars });
    await expectNoAxeViolations(screen.container);
  });
});
