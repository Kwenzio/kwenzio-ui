import { mergeProps, type HTMLAttributes } from "vue";

/**
 * Attributes a PT section can put on an element: typed HTML attributes
 * (class, style, on* handlers…) plus any data-* / aria-* attribute.
 */
export type PTAttrs = HTMLAttributes & Record<string, unknown>;

/**
 * One section of a component's Pass Through options: attributes, or a function
 * of the component's context returning attributes.
 */
export type PTSection<Ctx> =
  | PTAttrs
  | ((ctx: Ctx) => PTAttrs | undefined)
  | undefined;

/** A component's Pass Through options: one optional entry per section. */
export type PassThrough<Section extends string, Ctx> = {
  [K in Section]?: PTSection<Ctx>;
};

/**
 * Context handed to function-form sections. `state` is internal state the
 * component chooses to expose; every field in it is public API.
 */
export interface PTContext<Props, State = Record<string, never>> {
  props: Readonly<Props>;
  state: Readonly<State>;
}

/** Turns a section into plain attributes, calling the function form with `ctx`. */
export function resolveSection<Ctx>(
  section: PTSection<Ctx>,
  ctx: Ctx,
): PTAttrs | undefined {
  return typeof section === "function" ? section(ctx) : section;
}

/**
 * Merges one section's layers in order: internal → global → local.
 * Vue's mergeProps concatenates class, merges style, and chains on* handlers,
 * so no layer can silently remove another's styling or behaviour. Any other
 * attribute is last-wins, which lets users override (e.g. aria-label).
 */
export function mergeSection<Ctx>(
  internal: PTAttrs | undefined,
  global: PTSection<Ctx>,
  local: PTSection<Ctx>,
  ctx: Ctx,
): PTAttrs {
  return mergeProps(
    internal ?? {},
    resolveSection(global, ctx) ?? {},
    resolveSection(local, ctx) ?? {},
  ) as PTAttrs;
}
