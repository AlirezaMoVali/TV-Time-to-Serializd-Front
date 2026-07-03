import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  localeDir,
  localeFromSearch,
  localeTag,
  persistLocale,
  resolveInitialLocale,
  syncLocaleToUrl,
  type Locale,
} from "./locale";
import { createTranslator, type MessageKey } from "./messages";
import { translateServerText } from "./translateServer";

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey, params?: Record<string, string | number>) => string;
  formatNumber: (value: number) => string;
  ts: (text: string) => string;
  dir: "ltr" | "rtl";
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => resolveInitialLocale());

  const { t, formatNumber } = useMemo(
    () => createTranslator(locale),
    [locale],
  );

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    persistLocale(next);
    syncLocaleToUrl(next);
  }, []);

  const ts = useCallback(
    (text: string) => translateServerText(text, locale),
    [locale],
  );

  useEffect(() => {
    persistLocale(locale);
  }, [locale]);

  useEffect(() => {
    const onPopState = () => {
      const fromUrl = localeFromSearch(window.location.search);
      if (fromUrl) setLocaleState(fromUrl);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    document.documentElement.lang = localeTag(locale);
    document.documentElement.dir = localeDir(locale);
    document.title = t("meta.title");
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("meta.description"));
  }, [locale, t]);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      t,
      formatNumber,
      ts,
      dir: localeDir(locale),
    }),
    [locale, setLocale, t, formatNumber, ts],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within LanguageProvider");
  return ctx;
}
