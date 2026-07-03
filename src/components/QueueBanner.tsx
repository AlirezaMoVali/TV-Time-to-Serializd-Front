import { useI18n } from "../i18n/LanguageProvider";
import { localizedWaitLabel } from "../i18n/translateServer";
import type { QueueInfo } from "../types";

interface QueueBannerProps {
  queue: QueueInfo;
  activity?: string;
}

export function QueueBanner({ queue, activity }: QueueBannerProps) {
  const i18n = useI18n();
  const { t, formatNumber } = i18n;

  const wait = localizedWaitLabel(
    queue.estimated_wait_seconds,
    i18n.t,
    i18n.formatNumber,
  );

  const position = queue.position ?? "-";
  const ahead = formatNumber(queue.ahead ?? 0);

  return (
    <div className="queue-banner" role="status">
      <div className="queue-banner__pulse" aria-hidden="true" />
      <div>
        <p className="queue-banner__title">{t("queue.waiting")}</p>
        <p className="queue-banner__detail">
          {activity ||
            t("queue.position", {
              position: String(position),
              ahead,
              wait,
            })}
        </p>
        {queue.running_slots_max !== undefined && (
          <p className="queue-banner__slots">
            {t("queue.slotsInUse", {
              used: formatNumber(queue.running_slots_used ?? 0),
              max: formatNumber(queue.running_slots_max),
            })}
          </p>
        )}
      </div>
    </div>
  );
}
