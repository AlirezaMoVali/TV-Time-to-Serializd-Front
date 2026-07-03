import type {
  ApiError,
  MigrateInitRequest,
  MigrateInitResponse,
  MigrateProgress,
} from "../types";
import { getApiBase } from "../lib/runtimeConfig";

const API_BASE = getApiBase();

async function parseError(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as ApiError;
    return body.error ?? `Request failed (${response.status})`;
  } catch {
    return `Request failed (${response.status})`;
  }
}

export async function startMigration(
  payload: MigrateInitRequest,
): Promise<MigrateInitResponse> {
  const response = await fetch(`${API_BASE}/migrate/init`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const message = await parseError(response);
    const error = new Error(message) as Error & {
      status?: number;
      retryAfter?: number;
    };
    error.status = response.status;
    const retryAfter = response.headers.get("Retry-After");
    if (retryAfter) {
      error.retryAfter = Number.parseInt(retryAfter, 10);
    }
    throw error;
  }

  return response.json() as Promise<MigrateInitResponse>;
}

export async function fetchProgress(jobId: string): Promise<MigrateProgress> {
  const response = await fetch(`${API_BASE}/migrate/init/${jobId}`);

  if (!response.ok) {
    throw new Error(await parseError(response));
  }

  return response.json() as Promise<MigrateProgress>;
}

export function openProgressStream(
  jobId: string,
  onProgress: (progress: MigrateProgress) => void,
  onConnectionError: () => void,
): EventSource {
  const es = new EventSource(`${API_BASE}/migrate/init/${jobId}/stream`);

  es.addEventListener("progress", (event) => {
    const progress = JSON.parse(event.data) as MigrateProgress;
    onProgress(progress);
    if (progress.status === "completed" || progress.status === "failed") {
      es.close();
    }
  });

  es.addEventListener("error", () => {
    onConnectionError();
  });

  return es;
}

export function exportDownloadUrl(
  exportId: string,
  format: "json" | "csv",
): string {
  return `${API_BASE}/tvtime/export/${exportId}/download?format=${format}`;
}

export { API_BASE };
