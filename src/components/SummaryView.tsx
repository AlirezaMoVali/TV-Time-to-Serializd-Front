// import { exportDownloadUrl } from "../api/migrate";
import { useI18n } from "../i18n/LanguageProvider";
import type { MigrateProgress } from "../types";

interface SummaryViewProps {
  progress: MigrateProgress;
  onStartOver: () => void;
}

export function SummaryView({ progress, onStartOver }: SummaryViewProps) {
  const { t, formatNumber } = useI18n();
  const s = progress.summary;
  // const exportId = s.export_id;

  const rows = [
    { label: t("summary.totalTvtime"), value: s.total_tvtime ?? 0 },
    { label: t("summary.alreadyTracked"), value: s.already_in_serializd ?? 0 },
    {
      label: t("summary.newlyAdded"),
      value: s.newly_added ?? 0,
      highlight: true,
    },
    { label: t("summary.notMatched"), value: s.not_found ?? 0, warn: true },
  ];

  return (
    <div className="summary-view">
      <div className="summary-view__head">
        <div className="summary-view__badge" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="14" fill="oklch(0.58 0.18 300 / 0.2)" />
            <path
              d="M8 14.5 12 18.5 20 10"
              stroke="oklch(0.58 0.18 300)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h2 className="summary-view__title" style={{ textWrap: "balance" }}>
          {t("summary.title")}
        </h2>
      </div>
      <p className="summary-view__lead" style={{ textWrap: "pretty" }}>
        {t("summary.lead")}
      </p>

      <dl className="summary-breakdown">
        {rows.map((row) => (
          <div
            key={row.label}
            className={`summary-breakdown__row${row.highlight ? " summary-breakdown__row--highlight" : ""}${row.warn ? " summary-breakdown__row--warn" : ""}`}
          >
            <dt>{row.label}</dt>
            <dd>{formatNumber(row.value)}</dd>
          </div>
        ))}
      </dl>

      {(progress.import_shows.not_found?.length ?? 0) > 0 && (
        <details className="details-panel details-panel--warn">
          <summary>{t("summary.notFoundHeading")}</summary>
          <ul className="details-list">
            {progress.import_shows.not_found!.map((show) => (
              <li key={`${show.name}-${show.tvdb_id ?? "x"}`}>{show.name}</li>
            ))}
          </ul>
        </details>
      )}

      {/* JSON/CSV export download disabled for now
      {exportId && (
        <div className="download-row">
          <p className="download-row__label">{t("summary.exportSnapshot")}</p>
          <div className="download-row__actions">
            <a
              className="btn btn--secondary"
              href={exportDownloadUrl(exportId, "json")}
              download
            >
              {t("summary.downloadJson")}
            </a>
            <a
              className="btn btn--secondary"
              href={exportDownloadUrl(exportId, "csv")}
              download
            >
              {t("summary.downloadCsv")}
            </a>
          </div>
        </div>
      )}
      */}

      <button type="button" className="btn btn--primary" onClick={onStartOver}>
        {t("summary.migrateAnother")}
      </button>
    </div>
  );
}
