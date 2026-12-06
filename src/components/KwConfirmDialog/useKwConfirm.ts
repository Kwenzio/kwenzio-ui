import type { ConfirmationOptions } from "primevue/confirmationoptions";
import { useConfirm } from "primevue/useconfirm";

/** the methods of `useKwConfirm()` */
export interface KwConfirmMethods {
  /** opens a `KwConfirmDialog` with these options */
  require: (options: ConfirmationOptions) => void;
  /** closes the open dialog */
  close: () => void;
}

/**
 * Opens and closes `KwConfirmDialog`. Call it in `setup`.
 * It needs `app.use(KwenzioUI)`, which installs PrimeVue's ConfirmationService.
 */
export function useKwConfirm(): KwConfirmMethods {
  return useConfirm();
}
