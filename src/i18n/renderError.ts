import type { FormError } from "../types";
import type { useI18n } from "./LanguageProvider";

type I18n = ReturnType<typeof useI18n>;

export function renderFormError(error: FormError | undefined, i18n: I18n): string | undefined {
  if (!error) return undefined;
  if (error.kind === "i18n") return i18n.t(error.key, error.params);
  return i18n.ts(error.message);
}
