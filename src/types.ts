import type { MessageKey, TranslationParams } from "./i18n/messages";

export type FormError =
  | { kind: "i18n"; key: MessageKey; params?: TranslationParams }
  | { kind: "server"; message: string };

export type StepStatus =
  | "pending"
  | "running"
  | "done"
  | "wrong_credentials"
  | "error";

export type JobStatus = "queued" | "running" | "completed" | "failed";

export interface StepState {
  status: StepStatus;
  message?: string;
}

export interface CountStep extends StepState {
  total?: number;
  done?: number;
  remaining?: number;
}

export interface GatherShowsStep extends CountStep {
  phase?: "follows" | "watches" | "episodes" | "dump";
}

export interface SkippedShow {
  name: string;
  tvdb_id?: number;
}

export interface CheckExistingStep extends CountStep {
  skipped?: SkippedShow[];
}

export interface ImportShowsStep extends CountStep {
  not_found?: SkippedShow[];
}

export interface SummaryStep extends StepState {
  total_tvtime?: number;
  already_in_serializd?: number;
  newly_added?: number;
  not_found?: number;
  export_id?: string;
}

export interface QueueInfo {
  position?: number;
  ahead?: number;
  running_slots_used?: number;
  running_slots_max?: number;
  estimated_wait_seconds?: number;
}

export interface MigrateProgress {
  job_id: string;
  status: JobStatus;
  current_step: number;
  current_activity?: string;
  current_show?: string;
  active_shows?: string[];
  queue?: QueueInfo;
  tvtime_login: StepState;
  serializd_login: StepState;
  gather_shows: GatherShowsStep;
  check_existing: CheckExistingStep;
  import_shows: ImportShowsStep;
  summary: SummaryStep;
  logs: string[];
}

export interface MigrateInitRequest {
  tvtime_email: string;
  tvtime_password: string;
  serializd_email: string;
  serializd_password: string;
  dump?: {
    enabled: boolean;
    format: "json" | "csv" | "both";
  };
}

export interface MigrateInitResponse {
  id: string;
}

export interface ApiError {
  error: string;
}

export type PagePhase = "form" | "submitting" | "progress" | "completed" | "failed";

export interface CredentialForm {
  tvtimeEmail: string;
  tvtimePassword: string;
  serializdEmail: string;
  serializdPassword: string;
  dumpEnabled: boolean;
  dumpFormat: "json" | "csv" | "both";
}

export interface FormErrors {
  tvtimeEmail?: FormError;
  tvtimePassword?: FormError;
  serializdEmail?: FormError;
  serializdPassword?: FormError;
  general?: FormError;
}
