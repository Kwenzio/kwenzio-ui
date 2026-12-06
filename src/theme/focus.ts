// one keyboard focus style
export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kw-focus";

// the same style on the box after a hidden `peer` input (checkbox, radio, switch)
export const peerFocusRing =
  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-kw-focus";

// the same style on a box when an element inside it has keyboard focus
export const focusWithinRing =
  "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-kw-focus";
