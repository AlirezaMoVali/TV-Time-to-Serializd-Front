import { useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n/LanguageProvider";
import { donateItems } from "../lib/donate";

export function DonateSection() {
  const { t, locale } = useI18n();
  const items = donateItems(locale);

  return (
    <section className="footer-panel donate-panel" aria-labelledby="donate-panel-title">
      <h2 id="donate-panel-title" className="footer-panel__title">
        {t("donate.title")}
      </h2>
      <p className="footer-panel__lead">{t("donate.lead")}</p>
      <ul className="donate-list">
        {items.map((item) => (
          <li key={item.labelKey} className="donate-list__item">
            {item.kind === "link" ? (
              <DonateLink label={t(item.labelKey)} href={item.href} />
            ) : (
              <DonateAddress label={t(item.labelKey)} value={item.value} />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function DonateLink({ label, href }: { label: string; href: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const resetRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetRef.current !== null) {
        window.clearTimeout(resetRef.current);
      }
    };
  }, []);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(href);
      setCopied(true);
      if (resetRef.current !== null) {
        window.clearTimeout(resetRef.current);
      }
      resetRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard may be blocked */
    }
  }, [href]);

  return (
    <div className="donate-row">
      <span className="donate-row__label">{label}</span>
      <div className="donate-row__body">
        <a
          className="donate-row__link"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {href.replace(/^https:\/\//, "")}
        </a>
        <button
          type="button"
          className={`donate-row__copy${copied ? " donate-row__copy--done" : ""}`}
          onClick={() => void copy()}
          aria-label={copied ? t("donate.copied") : t("donate.copy")}
        >
          {copied ? t("donate.copied") : t("donate.copy")}
        </button>
      </div>
    </div>
  );
}

function DonateAddress({ label, value }: { label: string; value: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const resetRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetRef.current !== null) {
        window.clearTimeout(resetRef.current);
      }
    };
  }, []);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (resetRef.current !== null) {
        window.clearTimeout(resetRef.current);
      }
      resetRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard may be blocked */
    }
  }, [value]);

  return (
    <div className="donate-row">
      <span className="donate-row__label">{label}</span>
      <div className="donate-row__body">
        <code className="donate-row__value" dir="ltr">
          {value}
        </code>
        <button
          type="button"
          className={`donate-row__copy${copied ? " donate-row__copy--done" : ""}`}
          onClick={() => void copy()}
          aria-label={copied ? t("donate.copied") : t("donate.copy")}
        >
          {copied ? t("donate.copied") : t("donate.copy")}
        </button>
      </div>
    </div>
  );
}
