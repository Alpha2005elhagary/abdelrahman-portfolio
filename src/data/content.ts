import { useLang } from "../i18n/LanguageContext";
import * as en from "./content.en";
import * as ar from "./content.ar";

export type * from "./content.en";

// Default (English) exports for any non-hook usage.
export * from "./content.en";

export function useContent() {
  const { lang } = useLang();
  return lang === "ar" ? (ar as unknown as typeof en) : en;
}
