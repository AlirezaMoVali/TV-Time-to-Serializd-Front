import { useI18n } from "../i18n/LanguageProvider";

interface ProgressBarProps {
  done?: number;
  total?: number;
  running?: boolean;
  label: string;
}

export function ProgressBar({ done = 0, total, running, label }: ProgressBarProps) {
  const { formatNumber } = useI18n();
  const hasTotal = typeof total === "number" && total > 0;
  const pct = hasTotal ? Math.min(100, (done / total) * 100) : 0;
  const fillWidth = hasTotal ? `${pct}%` : running ? "0%" : "0%";
  const showHead = Boolean(label) || hasTotal;

  return (
    <div className="progress-block">
      {showHead && (
        <div className="progress-block__head">
          {label ? <span className="progress-block__label">{label}</span> : null}
          {hasTotal && (
            <span className="progress-block__count" dir="ltr">
              {formatNumber(done)} / {formatNumber(total)}
            </span>
          )}
        </div>
      )}
      <div
        className={`progress-track${running ? " progress-track--active" : ""}`}
        role="progressbar"
        aria-valuenow={hasTotal ? done : undefined}
        aria-valuemin={0}
        aria-valuemax={hasTotal ? total : undefined}
        aria-label={label || undefined}
      >
        <div className="progress-fill" style={{ width: fillWidth }} />
      </div>
    </div>
  );
}
