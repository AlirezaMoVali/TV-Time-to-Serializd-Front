import { useI18n } from "../i18n/LanguageProvider";

export function PrivacyDisclaimer() {
  const { t } = useI18n();
  const bullets = [t("disclaimer.bullet1"), t("disclaimer.bullet2"), t("disclaimer.bullet3")];

  return (
    <aside className="disclaimer" aria-labelledby="privacy-heading">
      <h2 id="privacy-heading" className="disclaimer__title">
        {t("disclaimer.title")}
      </h2>
      <p className="disclaimer__body" style={{ textWrap: "pretty" }}>
        {t("disclaimer.body")}
      </p>
      <ul className="disclaimer__list">
        {bullets.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </aside>
  );
}
