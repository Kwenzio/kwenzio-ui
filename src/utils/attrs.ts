// true if the user gave a prop that the wrapper does not declare, for example
// PrimeVue's `loadingIcon`. Vue keeps the name as written: camelCase or kebab-case
export const hasAttr = (attrs: Record<string, unknown>, name: string): boolean =>
  Boolean(attrs[name] || attrs[name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)]);

// the value of a prop that the wrapper does not declare, camelCase or kebab-case
export const attrValue = (attrs: Record<string, unknown>, name: string): unknown =>
  attrs[name] ?? attrs[name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)];
