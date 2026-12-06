import type { ToastServiceMethods } from "primevue/toastservice";
import { useToast } from "primevue/usetoast";

/**
 * Shows and removes the messages of `KwToast`. Call it in `setup`.
 * It needs `app.use(KwenzioUI)`, which installs PrimeVue's ToastService.
 */
export function useKwToast(): ToastServiceMethods {
  return useToast();
}
