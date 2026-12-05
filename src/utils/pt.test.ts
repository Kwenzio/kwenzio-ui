import { describe, expect, it, vi } from "vitest";
import { mergeSection, resolveSection, type PTSection } from "./pt";

type Ctx = { props: { size: "sm" | "lg" }; state: { open: boolean } };
const ctx: Ctx = { props: { size: "lg" }, state: { open: true } };

describe("resolveSection", () => {
  it("returns undefined for an undefined section", () => {
    expect(resolveSection(undefined, ctx)).toBeUndefined();
  });

  it("returns the object form as-is", () => {
    expect(resolveSection({ class: "a" }, ctx)).toEqual({ class: "a" });
  });

  it("calls the function form with { props, state }", () => {
    const section = vi.fn((c: Ctx) => ({
      class: c.state.open ? "open" : "closed",
    }));
    expect(resolveSection(section, ctx)).toEqual({ class: "open" });
    expect(section).toHaveBeenCalledWith(ctx);
  });

  it("tolerates a function that returns undefined", () => {
    expect(resolveSection(() => undefined, ctx)).toBeUndefined();
  });
});

describe("mergeSection", () => {
  it("returns only internal attrs when no PT is given", () => {
    expect(
      mergeSection({ role: "dialog" }, [], ctx),
    ).toEqual({ role: "dialog" });
  });

  it("concatenates class across internal → layers, in order", () => {
    const merged = mergeSection(
      { class: "internal" },
      [{ class: "global" }, { class: "local" }],
      ctx,
    );
    expect(merged.class).toBe("internal global local");
  });

  it("normalizes array and object class forms", () => {
    const merged = mergeSection(
      undefined,
      [{ class: ["g1", { g2: true, nope: false }] }, { class: { l1: true } }],
      ctx,
    );
    expect(merged.class).toBe("g1 g2 l1");
  });

  it("merges function-form sections using the context", () => {
    const global: PTSection<Ctx> = ({ props }) => ({ class: `size-${props.size}` });
    const local: PTSection<Ctx> = ({ state }) => ({
      class: state.open ? "is-open" : undefined,
    });
    expect(mergeSection(undefined, [global, local], ctx).class).toBe(
      "size-lg is-open",
    );
  });

  it("runs every event handler: internal, global and local", () => {
    const internal = vi.fn();
    const global = vi.fn();
    const local = vi.fn();
    const merged = mergeSection(
      { onClick: internal },
      [{ onClick: global }, { onClick: local }],
      ctx,
    );

    const handlers = [merged.onClick].flat() as Array<(e: unknown) => void>;
    handlers.forEach((h) => h("evt"));

    expect(internal).toHaveBeenCalledWith("evt");
    expect(global).toHaveBeenCalledWith("evt");
    expect(local).toHaveBeenCalledWith("evt");
  });

  it("lets later layers win for non-mergeable attributes", () => {
    expect(
      mergeSection({ "aria-label": "i" }, [{ "aria-label": "g" }], ctx)[
        "aria-label"
      ],
    ).toBe("g");
    expect(
      mergeSection(
        { "aria-label": "i" },
        [{ "aria-label": "g" }, { "aria-label": "l" }],
        ctx,
      )["aria-label"],
    ).toBe("l");
  });

  it("merges style across string and object forms", () => {
    const merged = mergeSection(
      { style: "color: red; margin: 0" },
      [{ style: { color: "blue" } }, undefined],
      ctx,
    );
    expect(merged.style).toEqual({ color: "blue", margin: "0" });
  });

  it("merges the 3 layers: preset → global → local", () => {
    const merged = mergeSection(
      { class: "internal" },
      [{ class: "preset" }, { class: "global" }, { class: "local" }],
      ctx,
    );
    expect(merged.class).toBe("internal preset global local");
  });
});
