import type { MessageKey } from "../i18n/messages";
import type { FormErrors, MigrateProgress, StepState, StepStatus } from "../types";

export interface AccountHighlight {
  tvtime: boolean;
  serializd: boolean;
}

const EMPTY_HIGHLIGHT: AccountHighlight = { tvtime: false, serializd: false };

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
  return EMPTY_HIGHLIGHT;
}

export function formErrorsFromProgress(
  progress: MigrateProgress,
): FormErrors {
  const errors: FormErrors = {};
  const lastLog = progress.logs.at(-1);

  if (progress.tvtime_login.status === "wrong_credentials") {
    const hint = {
      kind: "i18n" as const,
      key: "validation.checkTvtimeLogin" as const,
    };
    errors.tvtimeEmail = hint;
    errors.tvtimePassword = hint;
  }

  if (progress.serializd_login.status === "wrong_credentials") {
    const hint = {
      kind: "i18n" as const,
      key: "validation.checkSerializdLogin" as const,
    };
    errors.serializdEmail = hint;
    errors.serializdPassword = hint;
  }

  if (lastLog) {
    errors.general = { kind: "server", message: lastLog };
  }

  return errors;
}

export function formErrorsFromInitError(message: string): FormErrors {
  const errors: FormErrors = { general: { kind: "server", message } };
  const service = serviceFromInitError(message);

  if (service === "tvtime") {
    const hint = {
      kind: "i18n" as const,
      key: "validation.checkTvtimeLogin" as const,
    };
    errors.tvtimeEmail = hint;
    errors.tvtimePassword = hint;
  } else if (service === "serializd") {
    const hint = {
      kind: "i18n" as const,
      key: "validation.checkSerializdLogin" as const,
    };
    errors.serializdEmail = hint;
    errors.serializdPassword = hint;
  }

  return errors;
}

export type LoginStepMessage =
  | { kind: "i18n"; key: MessageKey }
  | { kind: "server"; message: string };

export function loginStepMessage(
  step: StepState,
  service: "tvtime" | "serializd",
): LoginStepMessage | null {
  if (!isLoginStepFailed(step.status)) return null;

  if (step.status === "wrong_credentials") {
    return {
      kind: "i18n",
      key:
        service === "tvtime"
          ? "validation.checkTvtimeLogin"
          : "validation.checkSerializdLogin",
    };
  }

  if (step.message) {
    const prefix =
      service === "tvtime" ? "TV Time login failed: " : "Serializd login failed: ";
    return { kind: "server", message: prefix + step.message };
  }

  return { kind: "i18n", key: "steps.loginFailedGeneric" };
}
