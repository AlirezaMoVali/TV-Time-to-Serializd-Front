import { useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n/LanguageProvider";
import { buildShareText } from "../lib/shareUrl";

export function ShareSite() {
  const { t, locale } = useI18n();
  const [copied, setCopied] = useState(false);
  const resetRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetRef.current !== null) {
        window.clearTimeout(resetRef.current);
      }
    };
  }, []);

  const copyShare = useCallback(async () => {
    const text = buildShareText(t("share.clipboard"), locale);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (resetRef.current !== null) {
        window.clearTimeout(resetRef.current);
      }
      resetRef.current = window.setTimeout(() => setCopied(false), 2500);
    } catch {
      /* clipboard may be blocked */
    }
  }, [locale, t]);

  return (
    <section className="footer-panel share-panel" aria-labelledby="share-panel-title">
      <h2 id="share-panel-title" className="footer-panel__title">
        {t("share.title")}
      </h2>
      <p className="footer-panel__lead">{t("share.lead")}</p>
      <button
        type="button"
        className={`btn btn--secondary share-panel__btn${copied ? " share-panel__btn--done" : ""}`}
        onClick={() => void copyShare()}
      >
        {copied ? t("share.copied") : t("share.button")}
      </button>
    </section>
  );
}
