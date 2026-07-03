import { useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n/LanguageProvider";

interface JobIdBarProps {
  jobId: string;
}

export function JobIdBar({ jobId }: JobIdBarProps) {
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
      await navigator.clipboard.writeText(jobId);
      setCopied(true);
      if (resetRef.current !== null) {
        window.clearTimeout(resetRef.current);
      }
      resetRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard may be blocked */
    }
  }, [jobId]);

  return (
    <div className="job-id">
      <span className="job-id__label">{t("progress.job")}</span>
      <div className="job-id__row">
        <code className="job-id__value" dir="ltr">
          {jobId}
        </code>
        <button
          type="button"
          className={`job-id__copy${copied ? " job-id__copy--done" : ""}`}
          onClick={() => void copy()}
          aria-label={copied ? t("progress.copied") : t("progress.copy")}
        >
          {copied ? t("progress.copied") : t("progress.copy")}
        </button>
      </div>
    </div>
  );
}
