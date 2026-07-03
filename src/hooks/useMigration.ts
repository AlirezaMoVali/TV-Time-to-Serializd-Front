import { useCallback, useEffect, useRef, useState } from "react";
import {
  fetchProgress,
  openProgressStream,
  startMigration,
} from "../api/migrate";
import { isValidEmail } from "../lib/email";
import {
  type AccountHighlight,
  formErrorsFromInitError,
  formErrorsFromProgress,
  highlightFromInitError,
  isLoginJobFailure,
  loginFailureFromProgress,
} from "../lib/loginFailure";
import { useI18n } from "../i18n/LanguageProvider";
import type {
  CredentialForm,
  FormError,
  FormErrors,
  MigrateProgress,
  PagePhase,
} from "../types";

const JOB_STORAGE_KEY = "migrate_job_id";
const POLL_MS = 2000;
const LOGIN_FAILURE_RETURN_MS = 2800;

const EMPTY_HIGHLIGHT: AccountHighlight = { tvtime: false, serializd: false };

function emptyForm(): CredentialForm {
  return {
    tvtimeEmail: "",
    tvtimePassword: "",
    serializdEmail: "",
    serializdPassword: "",
    dumpEnabled: false,
    dumpFormat: "json",
  };
}

function phaseFromProgress(progress: MigrateProgress): PagePhase {
  if (progress.status === "completed") return "completed";
  if (progress.status === "failed") return "failed";
  return "progress";
}

function isTerminal(progress: MigrateProgress): boolean {
  return progress.status === "completed" || progress.status === "failed";
}

export function useMigration() {
  const { t } = useI18n();
  const [phase, setPhase] = useState<PagePhase>("form");
  const [form, setForm] = useState<CredentialForm>(emptyForm);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [accountHighlight, setAccountHighlight] =
    useState<AccountHighlight>(EMPTY_HIGHLIGHT);
  const [progress, setProgress] = useState<MigrateProgress | null>(null);
  const [jobId, setJobId] = useState<string | null>(null);
  const [rateLimitUntil, setRateLimitUntil] = useState<number | null>(null);
  const [rateLimitTick, setRateLimitTick] = useState(0);
  const eventSourceRef = useRef<EventSource | null>(null);
  const pollRef = useRef<number | null>(null);
  const terminalRef = useRef(false);

  const validateForm = useCallback((): FormErrors => {
    const errors: FormErrors = {};

    if (!form.tvtimeEmail.trim()) {
      errors.tvtimeEmail = { kind: "i18n", key: "validation.emailRequired" };
    } else if (!isValidEmail(form.tvtimeEmail)) {
      errors.tvtimeEmail = { kind: "i18n", key: "validation.emailInvalid" };
    }

    if (!form.tvtimePassword) {
      errors.tvtimePassword = { kind: "i18n", key: "validation.passwordRequired" };
    }

    if (!form.serializdEmail.trim()) {
      errors.serializdEmail = { kind: "i18n", key: "validation.emailRequired" };
    } else if (!isValidEmail(form.serializdEmail)) {
      errors.serializdEmail = { kind: "i18n", key: "validation.emailInvalid" };
    }

    if (!form.serializdPassword) {
      errors.serializdPassword = { kind: "i18n", key: "validation.passwordRequired" };
    }

    return errors;
  }, [form]);

  const clearStream = useCallback(() => {
    eventSourceRef.current?.close();
    eventSourceRef.current = null;
    if (pollRef.current !== null) {
      window.clearInterval(pollRef.current);
      pollRef.current = null;
    }
  }, []);

  const handleProgress = useCallback(
    (next: MigrateProgress) => {
      setProgress(next);
      setPhase(phaseFromProgress(next));
      if (isTerminal(next)) {
        terminalRef.current = true;
        clearStream();
      }
    },
    [clearStream],
  );

  const pollOnce = useCallback(
    async (id: string) => {
      try {
        const next = await fetchProgress(id);
        handleProgress(next);
      } catch {
        /* keep trying while job is active */
      }
    },
    [handleProgress],
  );

  const startPolling = useCallback(
    (id: string, immediate = false) => {
      if (immediate) void pollOnce(id);
      if (pollRef.current !== null) return;
      pollRef.current = window.setInterval(() => {
        void pollOnce(id);
      }, POLL_MS);
    },
    [pollOnce],
  );

  const subscribe = useCallback(
    (id: string) => {
      terminalRef.current = false;
      clearStream();
      startPolling(id, true);
      eventSourceRef.current = openProgressStream(
        id,
        handleProgress,
        () => {
          if (terminalRef.current) return;
          eventSourceRef.current?.close();
          eventSourceRef.current = null;
          void pollOnce(id);
          startPolling(id);
        },
      );
    },
    [clearStream, handleProgress, pollOnce, startPolling],
  );

  useEffect(() => {
    if (!rateLimitUntil || Date.now() >= rateLimitUntil) return;
    const id = window.setInterval(() => setRateLimitTick((n) => n + 1), 1000);
    return () => window.clearInterval(id);
  }, [rateLimitUntil]);

  useEffect(() => {
    const saved = sessionStorage.getItem(JOB_STORAGE_KEY);
    if (!saved) return;

    setJobId(saved);
    setPhase("progress");
    fetchProgress(saved)
      .then((initial) => {
        handleProgress(initial);
        if (initial.status === "queued" || initial.status === "running") {
          subscribe(saved);
        }
      })
      .catch(() => {
        sessionStorage.removeItem(JOB_STORAGE_KEY);
        setPhase("form");
        setJobId(null);
      });

    return clearStream;
  }, [clearStream, handleProgress, subscribe]);

  const returnToFormWithHints = useCallback(
    (failedProgress: MigrateProgress) => {
      terminalRef.current = false;
      clearStream();
      sessionStorage.removeItem(JOB_STORAGE_KEY);
      setFormErrors(formErrorsFromProgress(failedProgress));
      setAccountHighlight(loginFailureFromProgress(failedProgress));
      setProgress(null);
      setJobId(null);
      setPhase("form");
    },
    [clearStream],
  );

  useEffect(() => {
    if (phase !== "failed" || !progress || !isLoginJobFailure(progress)) return;

    const timer = window.setTimeout(() => {
      returnToFormWithHints(progress);
    }, LOGIN_FAILURE_RETURN_MS);

    return () => window.clearTimeout(timer);
  }, [phase, progress, returnToFormWithHints]);

  const updateField = useCallback(
    <K extends keyof CredentialForm>(key: K, value: CredentialForm[K]) => {
      setForm((prev) => ({ ...prev, [key]: value }));
      setFormErrors((prev) => ({
        ...prev,
        [key]: undefined,
        general: undefined,
      }));
      if (key === "tvtimeEmail" || key === "tvtimePassword") {
        setAccountHighlight((prev) => ({ ...prev, tvtime: false }));
      }
      if (key === "serializdEmail" || key === "serializdPassword") {
        setAccountHighlight((prev) => ({ ...prev, serializd: false }));
      }
    },
    [],
  );

  const submit = useCallback(async () => {
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    if (rateLimitUntil && Date.now() < rateLimitUntil) return;

    setPhase("submitting");
    setFormErrors({});
    setAccountHighlight(EMPTY_HIGHLIGHT);

    const payload = {
      tvtime_email: form.tvtimeEmail.trim(),
      tvtime_password: form.tvtimePassword,
      serializd_email: form.serializdEmail.trim(),
      serializd_password: form.serializdPassword,
      // dump export disabled for now
      // dump: form.dumpEnabled
      //   ? { enabled: true, format: form.dumpFormat }
      //   : undefined,
    };

    try {
      const { id } = await startMigration(payload);
      sessionStorage.setItem(JOB_STORAGE_KEY, id);
      setJobId(id);
      setForm(emptyForm());
      setPhase("progress");
      subscribe(id);
    } catch (err) {
      const error = err as Error & { status?: number; retryAfter?: number };
      let general: FormError;
      if (error.status === 429) {
        const seconds = error.retryAfter ?? 60;
        setRateLimitUntil(Date.now() + seconds * 1000);
        general = {
          kind: "i18n",
          key: "errors.tooManyAttempts",
          params: { seconds },
        };
      } else if (error.status === 401) {
        setFormErrors(formErrorsFromInitError(error.message));
        setAccountHighlight(highlightFromInitError(error.message));
        setPhase("form");
        return;
      } else {
        general = error.message
          ? { kind: "server", message: error.message }
          : { kind: "i18n", key: "errors.startFailed" };
      }
      setFormErrors({ general });
      setPhase("form");
    }
  }, [form, rateLimitUntil, subscribe, t, validateForm]);

  const reset = useCallback(() => {
    terminalRef.current = false;
    clearStream();
    sessionStorage.removeItem(JOB_STORAGE_KEY);
    setPhase("form");
    setProgress(null);
    setJobId(null);
    setForm(emptyForm());
    setFormErrors({});
    setAccountHighlight(EMPTY_HIGHLIGHT);
  }, [clearStream]);

  const retryWithHints = useCallback(() => {
    if (!progress) {
      reset();
      return;
    }

    if (isLoginJobFailure(progress)) {
      returnToFormWithHints(progress);
      return;
    }

    const lastLog = progress.logs.at(-1);

    terminalRef.current = false;
    clearStream();
    sessionStorage.removeItem(JOB_STORAGE_KEY);
    setFormErrors({
      general: lastLog ? { kind: "server", message: lastLog } : undefined,
    });
    setAccountHighlight(EMPTY_HIGHLIGHT);
    setProgress(null);
    setJobId(null);
    setPhase("form");
  }, [clearStream, progress, reset, returnToFormWithHints]);

  const rateLimitSecondsLeft =
    rateLimitUntil && Date.now() < rateLimitUntil
      ? Math.max(0, Math.ceil((rateLimitUntil - Date.now()) / 1000))
      : 0;
  void rateLimitTick;

  return {
    phase,
    form,
    formErrors,
    progress,
    jobId,
    rateLimitSecondsLeft,
    accountHighlight,
    updateField,
    submit,
    reset,
    retryWithHints,
  };
}
