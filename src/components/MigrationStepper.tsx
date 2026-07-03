import { StepIcon } from "./StepIcon";
import { ProgressBar } from "./ProgressBar";
import { CurrentShowFocus } from "./CurrentShowFocus";
import { useI18n } from "../i18n/LanguageProvider";
import { resolveCurrentShowName } from "../lib/currentShow";
import {
  isLoginStepFailed,
  loginStepMessage,
  type LoginStepMessage,
} from "../lib/loginFailure";
import type { MigrateProgress, StepStatus } from "../types";
import type { MessageKey } from "../i18n/messages";

const STEP_KEYS: MessageKey[] = [
  "steps.tvtimeLogin",
  "steps.serializdLogin",
  "steps.gatherShows",
  "steps.checkImport",
  "steps.summary",
];

function gatherPhaseKey(phase?: string): MessageKey | null {
  switch (phase) {
    case "follows":
      return "steps.phaseFollows";
    case "watches":
      return "steps.phaseWatches";
    case "episodes":
      return "steps.phaseEpisodes";
    case "dump":
      return "steps.phaseDump";
    default:
      return null;
  }
}

function stepStatusFor(progress: MigrateProgress, index: number): StepStatus {
  switch (index) {
    case 0:
      return progress.tvtime_login.status;
    case 1:
      return progress.serializd_login.status;
    case 2:
      return progress.gather_shows.status;
    case 3: {
      const check = progress.check_existing.status;
      const imp = progress.import_shows.status;
      if (check === "error" || imp === "error") return "error";
      if (check === "wrong_credentials" || imp === "wrong_credentials") {
        return "wrong_credentials";
      }
      if (imp === "running" || check === "running") return "running";
      if (imp === "done" && check === "done") return "done";
      if (check === "done" && imp !== "pending") return imp === "done" ? "done" : "running";
      if (check === "done") return "running";
      return check;
    }
    case 4:
      return progress.summary.status;
    default:
      return "pending";
  }
}

function renderLoginStepMessage(
  message: LoginStepMessage | null,
  t: (key: MessageKey) => string,
  ts: (message: string) => string,
): string | undefined {
  if (!message) return undefined;
  if (message.kind === "i18n") return t(message.key);
  return ts(message.message);
}

interface MigrationStepperProps {
  progress: MigrateProgress;
}

export function MigrationStepper({ progress }: MigrationStepperProps) {
  const { t, ts } = useI18n();
  const gatherPhase = gatherPhaseKey(progress.gather_shows.phase);
  const currentStep = Math.max(1, progress.current_step);
  const showName = resolveCurrentShowName(progress);
  const checkRunning = progress.check_existing.status === "running";
  const importRunning = progress.import_shows.status === "running";

  return (
    <ol className="stepper" aria-label={t("steps.ariaLabel")}>
      {STEP_KEYS.map((stepKey, index) => {
        const status = stepStatusFor(progress, index);
        const isActive = status === "running";
        const isDone = status === "done";
        const isFailed = isLoginStepFailed(status);
        const isFuture = index + 1 > currentStep && status === "pending";
        const loginError =
          index === 0
            ? renderLoginStepMessage(
                loginStepMessage(progress.tvtime_login, "tvtime"),
                t,
                ts,
              )
            : index === 1
              ? renderLoginStepMessage(
                  loginStepMessage(progress.serializd_login, "serializd"),
                  t,
                  ts,
                )
              : undefined;

        return (
          <li
            key={stepKey}
            className={[
              "stepper__item",
              isActive ? "stepper__item--active" : "",
              isDone ? "stepper__item--done" : "",
              isFailed ? "stepper__item--failed" : "",
              isFuture ? "stepper__item--future" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <div className="stepper__rail" aria-hidden="true">
              <StepIcon status={status} index={index + 1} />
            </div>
            <div className="stepper__content">
              <div className="stepper__head">
                <span className="stepper__index">{index + 1}</span>
                <span className="stepper__label">{t(stepKey)}</span>
              </div>

              {(index === 0 || index === 1) && loginError && (
                <p className="stepper__error" role="alert">
                  {loginError}
                </p>
              )}

              {index === 2 && gatherPhase && status === "running" && (
                <span className="stepper__sub">{t(gatherPhase)}</span>
              )}

              {index === 2 &&
                showName &&
                status === "running" &&
                currentStep === 3 && <CurrentShowFocus name={showName} />}

              {index === 2 && status === "running" && (
                <ProgressBar
                  label=""
                  done={progress.gather_shows.done}
                  total={progress.gather_shows.total}
                  running
                />
              )}

              {index === 3 && (
                <>
                  {checkRunning && (
                    <>
                      {showName && <CurrentShowFocus name={showName} />}
                      <ProgressBar
                        label={t("steps.checkingExisting")}
                        done={progress.check_existing.done}
                        total={progress.check_existing.total}
                        running
                      />
                    </>
                  )}
                  {importRunning && (
                    <>
                      {showName && <CurrentShowFocus name={showName} />}
                      <ProgressBar
                        label={t("steps.importing")}
                        done={progress.import_shows.done}
                        total={progress.import_shows.total}
                        running
                      />
                    </>
                  )}
                </>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
