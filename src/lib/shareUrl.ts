import type { Locale } from "../i18n/locale";

export function shareUrl(locale: Locale): string {
  const url = new URL(window.location.href);
  url.searchParams.set("lang", locale);
  url.hash = "";
  return url.toString();
}

export function buildShareText(message: string, locale: Locale): string {
  return `${message}\n\n${shareUrl(locale)}`;
}
