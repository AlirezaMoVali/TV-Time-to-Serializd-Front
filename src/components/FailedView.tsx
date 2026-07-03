import { MigrationStepper } from "./MigrationStepper";
import { useI18n } from "../i18n/LanguageProvider";
import { isLoginJobFailure } from "../lib/loginFailure";
import type { MigrateProgress } from "../types";

interface FailedViewProps {
  progress: MigrateProgress;
  onRetry: () => void;
}

export function FailedView({ progress, onRetry }: FailedViewProps) {
  const { t, ts } = useI18n();
  const lastLog = progress.logs.at(-1);
  const loginFailure = isLoginJobFailure(progress);

  if (loginFailure) {
    return (
      <div className="failed-view failed-view--login">
        <div className="failed-view__icon" aria-hidden="true">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="oklch(0.65 0.2 25 / 0.15)" />
            <path
              d="M11 11l10 10M21 11 11 21"
              stroke="oklch(0.65 0.2 25)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <h2 className="failed-view__title">{t("failed.loginTitle")}</h2>
        <p className="failed-view__lead" style={{ textWrap: "pretty" }}>
          {t("failed.loginLead")}
        </p>

        <MigrationStepper progress={progress} />

        <p className="failed-view__return" aria-live="polite">
          {t("failed.returningToForm")}
        </p>

        <button type="button" className="btn btn--primary" onClick={onRetry}>
          {t("failed.fixNow")}
        </button>
      </div>
    );
  }

  return (
    <div className="failed-view">
      <div className="failed-view__icon" aria-hidden="true">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="16" fill="oklch(0.65 0.2 25 / 0.15)" />
          <path
            d="M11 11l10 10M21 11 11 21"
            stroke="oklch(0.65 0.2 25)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <h2 className="failed-view__title">{t("failed.title")}</h2>
      <p className="failed-view__lead" style={{ textWrap: "pretty" }}>
        {t("failed.lead")}
      </p>
      {lastLog && (
        <pre className="failed-view__log" role="alert">
          {ts(lastLog)}
        </pre>
      )}
      <button type="button" className="btn btn--primary" onClick={onRetry}>
        {t("failed.retry")}
      </button>
    </div>
  );
}
