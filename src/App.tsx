import { MigrateForm } from "./components/MigrateForm";
import { ServiceLogo } from "./components/ServiceLogo";
import { ProgressView } from "./components/ProgressView";
import { SummaryView } from "./components/SummaryView";
import { FailedView } from "./components/FailedView";
import { LanguageSwitch } from "./components/LanguageSwitch";
import { PrivacyDisclaimer } from "./components/PrivacyDisclaimer";
import { ShareSite } from "./components/ShareSite";
import { DonateSection } from "./components/DonateSection";
import { useMigration } from "./hooks/useMigration";
import { useI18n } from "./i18n/LanguageProvider";

export default function App() {
  const { t, dir } = useI18n();
  const {
    phase,
    form,
    formErrors,
    accountHighlight,
    progress,
    jobId,
    rateLimitSecondsLeft,
    updateField,
    submit,
    reset,
    retryWithHints,
  } = useMigration();

  return (
    <div className="app" dir={dir}>
      <div className="app__glow app__glow--yellow" aria-hidden="true" />
      <div className="app__glow app__glow--cobalt" aria-hidden="true" />

      <header className="site-header">
        <div className="site-header__top">
          <LanguageSwitch />
        </div>
        <div className="site-header__brand">
          <ServiceLogo size={72} className="site-header__mark" />
          <div className="site-header__copy">
            <p className="site-header__kicker">{t("header.kicker")}</p>
            <h1 className="site-header__title" style={{ textWrap: "balance" }}>
              {t("header.title")}
            </h1>
          </div>
        </div>
        <p className="site-header__lede" style={{ textWrap: "pretty" }}>
          {t("header.lede")}
        </p>
      </header>

      <main className="site-main">
        <PrivacyDisclaimer />

        {(phase === "form" || phase === "submitting") && (
          <MigrateForm
            form={form}
            errors={formErrors}
            accountHighlight={accountHighlight}
            submitting={phase === "submitting"}
            rateLimitSecondsLeft={rateLimitSecondsLeft}
            onChange={updateField}
            onSubmit={submit}
          />
        )}

        {phase === "progress" && progress && (
          <ProgressView progress={progress} jobId={jobId} />
        )}

        {phase === "completed" && progress && (
          <SummaryView progress={progress} onStartOver={reset} />
        )}

        {phase === "failed" && progress && (
          <FailedView progress={progress} onRetry={retryWithHints} />
        )}
      </main>

      <footer className="site-footer">
        <ShareSite />
        <DonateSection />
        <p>{t("footer.session")}</p>
      </footer>
    </div>
  );
}
