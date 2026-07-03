import { useI18n } from "../i18n/LanguageProvider";
import type { Locale } from "../i18n/locale";

export function LanguageSwitch() {
  const { locale, setLocale, t } = useI18n();

  const options: { value: Locale; label: string }[] = [
    { value: "en", label: t("lang.switchToEn") },
    { value: "fa", label: t("lang.switchToFa") },
  ];

  return (
    <div className="lang-switch" role="group" aria-label={t("lang.label")}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`lang-switch__btn${locale === option.value ? " lang-switch__btn--active" : ""}`}
          aria-pressed={locale === option.value}
          onClick={() => setLocale(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
