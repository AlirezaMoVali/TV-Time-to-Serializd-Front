export type Locale = "en" | "fa";

const FA_ALIASES = new Set(["fa", "fa-ir", "farsi", "persian", "per"]);

export function normalizeLocale(raw: string | null | undefined): Locale | null {
  if (!raw) return null;
  const value = raw.trim().toLowerCase();
  if (value === "en" || value === "english") return "en";
  if (FA_ALIASES.has(value)) return "fa";
  return null;
}

export function localeFromSearch(search: string): Locale | null {
  const params = new URLSearchParams(search);
  return normalizeLocale(params.get("lang"));
}

export function localeFromStorage(): Locale | null {
  try {
    return normalizeLocale(localStorage.getItem("lang"));
  } catch {
    return null;
  }
}

export function resolveInitialLocale(search = window.location.search): Locale {
  return localeFromSearch(search) ?? localeFromStorage() ?? "en";
}

export function persistLocale(locale: Locale): void {
  try {
    localStorage.setItem("lang", locale);
  } catch {
    /* ignore */
  }
}

export function syncLocaleToUrl(locale: Locale): void {
  const url = new URL(window.location.href);
  if (locale === "en") {
    url.searchParams.delete("lang");
  } else {
    url.searchParams.set("lang", locale);
  }
  window.history.replaceState(null, "", url);
}

export function localeDir(locale: Locale): "ltr" | "rtl" {
  return locale === "fa" ? "rtl" : "ltr";
}

export function localeTag(locale: Locale): string {
  return locale === "fa" ? "fa-IR" : "en";
}
