import type { MessageKey } from "../i18n/messages";
import type { FormErrors, MigrateProgress, StepState, StepStatus } from "../types";

export interface AccountHighlight {
  tvtime: boolean;
  serializd: boolean;
}

const WRONG_CREDENTIALS_HINT = {
  kind: "i18n" as const,
  key: "validation.wrongCredentials" as const,
};

export function isLoginStepFailed(status: StepStatus): boolean {
  return status === "wrong_credentials" || status === "error";
}

export function loginFailureFromProgress(
  progress: MigrateProgress,
): AccountHighlight {
  return {
    tvtime: isLoginStepFailed(progress.tvtime_login.status),
    serializd: isLoginStepFailed(progress.serializd_login.status),
  };
}

export function isLoginJobFailure(progress: MigrateProgress): boolean {
  const h = loginFailureFromProgress(progress);
  return h.tvtime || h.serializd;
}

export function serviceFromInitError(
  message: string,
): "tvtime" | "serializd" | null {
  if (/^TV Time login failed/i.test(message)) return "tvtime";
  if (/^Serializd login failed/i.test(message)) return "serializd";
  return null;
}

export function highlightFromInitError(message: string): AccountHighlight {
  const service = serviceFromInitError(message);
  if (service === "tvtime") return { tvtime: true, serializd: false };
  if (service === "serializd") return { tvtime: false, serializd: true };
  return { tvtime: true, serializd: true };
}

function applyWrongCredentials(
  errors: FormErrors,
  service: "tvtime" | "serializd",
): void {
  if (service === "tvtime") {
    errors.tvtimeEmail = WRONG_CREDENTIALS_HINT;
    errors.tvtimePassword = WRONG_CREDENTIALS_HINT;
    return;
  }

  errors.serializdEmail = WRONG_CREDENTIALS_HINT;
  errors.serializdPassword = WRONG_CREDENTIALS_HINT;
}

export function formErrorsFromProgress(
  progress: MigrateProgress,
): FormErrors {
  const errors: FormErrors = {};

  if (isLoginStepFailed(progress.tvtime_login.status)) {
    applyWrongCredentials(errors, "tvtime");
  }

  if (isLoginStepFailed(progress.serializd_login.status)) {
    applyWrongCredentials(errors, "serializd");
  }

  const lastLog = progress.logs.at(-1);
  if (lastLog && !isLoginJobFailure(progress)) {
    errors.general = { kind: "server", message: lastLog };
  }

  return errors;
}

export function formErrorsFromInitError(message: string): FormErrors {
  const errors: FormErrors = {};
  const service = serviceFromInitError(message);

  if (service === "tvtime" || service === "serializd") {
    applyWrongCredentials(errors, service);
  } else {
    applyWrongCredentials(errors, "tvtime");
    applyWrongCredentials(errors, "serializd");
  }

  return errors;
}

export type LoginStepMessage =
  | { kind: "i18n"; key: MessageKey }
  | { kind: "server"; message: string };

export function loginStepMessage(
  step: StepState,
  _service: "tvtime" | "serializd",
): LoginStepMessage | null {
  if (!isLoginStepFailed(step.status)) return null;
  return { kind: "i18n", key: "validation.wrongCredentials" };
}
