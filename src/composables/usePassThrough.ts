import { useKwenzioConfig, type KwenzioComponentName, type KwenzioConfig } from "../config";
import { kwenzioPT } from "../theme/kwenzio";
import { mergeSection, type PassThrough, type PTAttrs } from "../utils/pt";

const toKebab = (name: string) =>
  name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

/**
 * Merges the PT layers of one section, with an explicit context.
 *
 * Wrappers of PrimeVue components use it directly: PrimeVue calls each `pt`
 * section with its own resolved props and state, which become the context.
 * Other components use {@link usePassThrough}.
 *
 * Every section gets `data-kw-section`; the root also gets `data-kw-name`.
 * These are stable, documented hooks for plain-CSS users: public API.
 *
 * @param name  Key in the global PT config, e.g. "emptyState".
 * @param local Getter for the component's `pt` prop.
 */
export function usePassThroughMerge<Section extends string, Ctx>(
  name: KwenzioComponentName,
  local: () => PassThrough<Section, Ctx> | undefined,
) {
  return createPassThroughMerge<Section, Ctx>(useKwenzioConfig(), name, local);
}

/**
 * The same merge, with the configuration as an argument. For code that cannot
 * call `inject()`, for example a directive.
 */
export function createPassThroughMerge<Section extends string, Ctx>(
  config: KwenzioConfig,
  name: KwenzioComponentName,
  local: () => PassThrough<Section, Ctx> | undefined,
) {
  const dataName = toKebab(name);

  return function merge(section: Section, ctx: Ctx, internal?: PTAttrs): PTAttrs {
    // `unstyled: true` removes the Kwenzio preset, not the user's own PT
    const preset = config.unstyled
      ? undefined
      : (kwenzioPT[name] as PassThrough<Section, Ctx> | undefined);
    const global = config.pt?.[name] as PassThrough<Section, Ctx> | undefined;
    const hooks: PTAttrs = { "data-kw-section": section };
    if (section === "root") hooks["data-kw-name"] = dataName;

    return mergeSection(
      { ...hooks, ...internal },
      [preset?.[section], global?.[section], local()?.[section]],
      ctx,
    );
  };
}

/**
 * Connects a component to the PT system.
 *
 * Returns `ptm(section, internalAttrs?)` for use in the template. Call it in
 * the template (not once in setup) so function-form PT sees current state on
 * every render. That's also why `local` and `context` are getters.
 *
 * @param name    Key in the global PT config, e.g. "emptyState".
 * @param local   Getter for the component's `pt` prop.
 * @param context Getter for the `{ props, state }` passed to function-form PT.
 */
export function usePassThrough<Section extends string, Ctx>(
  name: KwenzioComponentName,
  local: () => PassThrough<Section, Ctx> | undefined,
  context: () => Ctx,
) {
  const merge = usePassThroughMerge<Section, Ctx>(name, local);

  function ptm(section: Section, internal?: PTAttrs): PTAttrs {
    return merge(section, context(), internal);
  }

  return { ptm };
}
