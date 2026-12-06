import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { defineComponent, h, ref } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { renderKw } from "../../test/render";
import KwPopover from "./KwPopover.vue";

// a button that toggles a popover through the exposed `toggle` method
const Demo = defineComponent({
  setup() {
    const popover = ref<InstanceType<typeof KwPopover> | null>(null);
    return () => [
      h("button", { type: "button", onClick: (e: Event) => popover.value?.toggle(e) }, "Share"),
      h(KwPopover, { ref: popover, "aria-label": "Share" }, { default: () => h("button", { type: "button" }, "Copy link") }),
    ];
  },
});

const popover = () => document.querySelector<HTMLElement>('[data-kw-name="popover"]');

describe("KwPopover", () => {
  it("opens and closes with the exposed toggle method", async () => {
    const screen = await renderKw(Demo);
    expect(popover()).toBeNull();
    await screen.getByRole("button", { name: "Share" }).click();
    await expect.poll(popover).not.toBeNull();
    expect(popover()?.getAttribute("role")).toBe("dialog");
    expect(popover()?.className).toContain("shadow-kw-md");
    await screen.getByRole("button", { name: "Share" }).click();
    await expect.poll(popover).toBeNull();
  });

  it("closes on Escape and gives the focus back to the target", async () => {
    const screen = await renderKw(Demo);
    const target = screen.getByRole("button", { name: "Share" });
    await target.click();
    await expect.poll(popover).not.toBeNull();
    await userEvent.keyboard("{Escape}");
    await expect.poll(popover).toBeNull();
    expect(document.activeElement).toBe(target.element());
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(Demo);
    await screen.getByRole("button", { name: "Share" }).click();
    await expect.poll(popover).not.toBeNull();
    await expectNoAxeViolations(popover()!);
  });
});
