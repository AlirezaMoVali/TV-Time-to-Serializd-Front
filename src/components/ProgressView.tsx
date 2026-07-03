import { useState } from "react";
import { MigrationStepper } from "./MigrationStepper";
import { QueueBanner } from "./QueueBanner";
import { JobIdBar } from "./JobIdBar";
import { useI18n } from "../i18n/LanguageProvider";
import type { MigrateProgress } from "../types";

interface ProgressViewProps {
  progress: MigrateProgress;
  jobId: string | null;
}

export function ProgressView({ progress, jobId }: ProgressViewProps) {
  const { t, ts, formatNumber } = useI18n();
  const [logsOpen, setLogsOpen] = useState(false);
  const recentLogs = progress.logs.slice(-10).map(ts);

  return (
    <div className="progress-view">
      <div className="progress-view__header">
        <p className="progress-view__status-label">{t("progress.statusLabel")}</p>
        <h2 className="progress-view__title" style={{ textWrap: "balance" }}>
          {progress.status === "queued"
            ? t("progress.queuedTitle")
            : t("progress.runningTitle")}
        </h2>
        {jobId && <JobIdBar jobId={jobId} />}
      </div>

      {progress.status === "queued" && progress.queue && (
        <QueueBanner
          queue={progress.queue}
          activity={progress.current_activity ? ts(progress.current_activity) : undefined}
        />
      )}

      <MigrationStepper progress={progress} />

      {(progress.check_existing.skipped?.length ?? 0) > 0 && (
        <details className="details-panel">
          <summary>
            {t("progress.alreadyInSerializd", {
              count: formatNumber(progress.check_existing.skipped!.length),
            })}
          </summary>
          <ul className="details-list">
            {progress.check_existing.skipped!.map((show) => (
              <li key={`${show.name}-${show.tvdb_id ?? "x"}`}>{show.name}</li>
            ))}
          </ul>
        </details>
      )}

      {(progress.import_shows.not_found?.length ?? 0) > 0 && (
        <details className="details-panel details-panel--warn">
          <summary>
            {t("progress.notFoundOnSerializd", {
              count: formatNumber(progress.import_shows.not_found!.length),
            })}
          </summary>
          <ul className="details-list">
            {progress.import_shows.not_found!.map((show) => (
              <li key={`${show.name}-${show.tvdb_id ?? "x"}`}>{show.name}</li>
            ))}
          </ul>
        </details>
      )}

      {recentLogs.length > 0 && (
        <div className="logs-panel">
          <button
            type="button"
            className="logs-panel__toggle"
            aria-expanded={logsOpen}
            onClick={() => setLogsOpen((v) => !v)}
          >
            {logsOpen ? t("progress.hideLog") : t("progress.showLog")}
            <span className="logs-panel__count">
              {formatNumber(progress.logs.length)}
            </span>
          </button>
          {logsOpen && (
            <pre className="logs-panel__body" aria-live="polite">
              {recentLogs.join("\n")}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}
