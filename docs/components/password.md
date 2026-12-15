<script setup>
import { ref } from "vue";
import { KwPassword } from "kwenzio-ui";

const password = ref("");
</script>

# Password

`KwPassword` is a field for a password. It can show a strength meter and a button that shows the password. It wraps PrimeVue's Password and adds the Kwenzio styles.

## When to use

- For a password or another secret that the user types.
- With the strength meter, when the user makes a new password.

## When not to use

- For a one-time code. Use [InputOtp](./input-otp).
- For text that is not secret. Use [InputText](./input-text).

**Related:** [InputText](./input-text), [InputOtp](./input-otp), [Fluid](./fluid).

## Import

```ts
import { KwPassword } from "kwenzio-ui";
```

## Examples

### Strength meter

The meter shows when the field has focus. `:feedback="false"` removes it. `prompt-label`, `weak-label`, `medium-label` and `strong-label` change its text, and `medium-regex` and `strong-regex` change the rules.

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <label for="doc-pw-new" class="text-kw-body-sm font-semibold">New password</label>
  <KwPassword v-model="password" input-id="doc-pw-new" :input-props="{ autocomplete: 'new-password' }" />
</div>

```vue
<label for="new-password">New password</label>
<KwPassword v-model="password" input-id="new-password" :input-props="{ autocomplete: 'new-password' }" />
```

### Show the password

`toggle-mask` adds a button that shows and hides the password. `show-clear` adds a clear icon.

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwPassword aria-label="Password" :feedback="false" toggle-mask />
  <KwPassword aria-label="Password with clear" :feedback="false" toggle-mask show-clear />
</div>

```vue
<KwPassword v-model="password" aria-label="Password" :feedback="false" toggle-mask />
<KwPassword v-model="password" aria-label="Password" :feedback="false" toggle-mask show-clear />
```

The icons are Lucide's `Eye`, `EyeOff` and `X`. To use other icons, give the `unmaskicon`, `maskicon` or `clearicon` slot, or PrimeVue's `unmask-icon` and `mask-icon` classes.

### States and sizes

`invalid`, `disabled`, `variant="filled"`, `fluid` and `size` work as on [InputText](./input-text#states).

### The autocomplete hint

The `autocomplete` attribute on `KwPassword` goes on the root `<div>`, not on the input. Give it in `input-props`:

```vue
<KwPassword v-model="password" :input-props="{ autocomplete: 'current-password' }" />
```

## Accessibility

`KwPassword` renders an `<input type="password">`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the field, then to the show-password button. A focus ring shows on each. The clear icon is not in the Tab order. |
| <kbd>Enter</kbd> <kbd>Space</kbd> | On the show-password button: shows or hides the password. The focus stays on the button. |
| <kbd>Escape</kbd> | Closes the strength meter. |

- Give each field a name: a `<label for="…">` with the same `input-id` (best), `aria-labelledby` or `aria-label`.
- A screen reader reads the strength text from a hidden live region.
- **Kwenzio fix:** in PrimeVue 4.5.5, the show-password icon has only a click handler. `KwPassword` makes it a button: `role="button"`, `tabindex="0"`, `aria-pressed` and a name. <kbd>Enter</kbd> and <kbd>Space</kbd> press it.
- The button's name is "Show password". To translate it, set the name in the global `pt`:

  ```ts
  app.use(KwenzioUI, {
    pt: {
      password: {
        maskIcon: { "aria-label": "Passwort anzeigen" },
        unmaskIcon: { "aria-label": "Passwort anzeigen" },
      },
    },
  });
  ```

  `KwPassword` also reads the PrimeVue locale key `aria.showPassword`. PrimeVue's locale type does not have this key, so in TypeScript the `pt` way is simpler.
- PrimeVue puts `aria-expanded` and `aria-haspopup` on the input. ARIA does not permit them on a text field, and some checkers report them. Kwenzio does not change PrimeVue's ARIA.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="password"`. The input has the [InputText](./input-text) styles and `data-kw-name="input-text"`.

| Section | Element |
| --- | --- |
| `root` | The `<div>` around the field. |
| `maskIcon` | The button that hides the password. It shows when the password shows. |
| `unmaskIcon` | The button that shows the password. |
| `clearIcon` | The clear icon, with `show-clear`. |
| `overlay` | The panel of the strength meter. |
| `content` | The box inside the panel. |
| `meter` | The track of the meter. |
| `meterLabel` | The bar. Its `data-p` is `weak`, `medium` or `strong`. |
| `meterText` | The strength text. |
| `hiddenAccesible` | The hidden live region. (PrimeVue spells the name this way.) |

```vue
<KwPassword :pt="{ meterLabel: { class: 'data-[p~=strong]:bg-kw-accent!' } }" />
```

The `!` modifier makes your class win over the Kwenzio class for the same CSS property. Without it, the order in Tailwind's CSS file decides.

To style every password field in your app, use the global `pt` with the key `password`. To style its input, use the key `inputText`.

## API

`KwPassword` takes all the props, slots and events of [PrimeVue 4's Password](https://v4.primevue.org/password/#api), with these changes:

| PrimeVue | KwPassword |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). It has no `pcInputText` section: use the global `inputText` key. |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwPassword` is always unstyled, and Kwenzio gives the styles. |
