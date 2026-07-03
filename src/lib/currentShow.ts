import type { MigrateProgress } from "../types";

const SHOW_FROM_ACTIVITY = [
  /^Adding to Serializd: (.+) \(\d+\/\d+\)$/i,
  /^Checking: (.+) \(\d+\/\d+\)$/i,
  /^Fetching episodes: (.+) \(\d+\/\d+\)$/i,
];

const IMPORTED_LOG = /^Imported to Serializd \(.+?\): (.+)$/i;

function lastImportedShowFromLogs(logs: string[]): string {
  for (let i = logs.length - 1; i >= 0; i--) {
    const match = logs[i]?.match(IMPORTED_LOG);
    if (match?.[1]) return match[1].trim();
  }
  return "";
}

export function resolveCurrentShowName(progress: MigrateProgress): string {
  if (progress.import_shows.status === "running") {
    const fromLog = lastImportedShowFromLogs(progress.logs);
    if (fromLog) return fromLog;
  }

  const fromField = progress.current_show?.trim();
  if (fromField) return fromField;

  const activity = progress.current_activity?.trim();
  if (!activity) return "";

  for (const pattern of SHOW_FROM_ACTIVITY) {
    const match = activity.match(pattern);
    if (match?.[1]) return match[1].trim();
  }

  return "";
}
