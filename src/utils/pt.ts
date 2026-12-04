import { mergeProps, type HTMLAttributes } from "vue";

/**
 * attributes a PT section can put on an element: typed HTML attributes
 * (class, style, on* handlers…) plus any data-* / aria-* attribute.
 */
export type PTAttrs = HTMLAttributes & Record<string, unknown>;

/**
 * one section of a component pass through options: attributes, or a function
 * of the component's context returning attributes.
 */
export type PTSection<Ctx> =
  | PTAttrs
  | ((ctx: Ctx) => PTAttrs | undefined)
  | undefined;

// component Pass Through options: one optional entry per section
export type PassThrough<Section extends string, Ctx> = {
  [K in Section]?: PTSection<Ctx>;
};

// context for function-form sections. `state` is internal state
export interface PTContext<Props, State = Record<string, never>> {
  props: Readonly<Props>;
  state: Readonly<State>;
}

// turn a section into plain attributes, calling the function form with `ctx`
export function resolveSection<Ctx>(
  section: PTSection<Ctx>,
  ctx: Ctx,
): PTAttrs | undefined {
  return typeof section === "function" ? section(ctx) : section;
}

// merge section layers in order: internal → global → local.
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
