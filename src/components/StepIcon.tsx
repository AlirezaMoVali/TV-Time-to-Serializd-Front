import type { StepStatus } from "../types";

interface StepIconProps {
  status: StepStatus;
  index: number;
}

export function StepIcon({ status, index }: StepIconProps) {
  if (status === "done") {
    return (
      <span className="step-icon step-icon--done" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M2.5 7.2 5.4 10 11.5 4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    );
  }

  if (status === "running") {
    return (
      <span className="step-icon step-icon--running" aria-hidden="true">
        <span className="step-spinner" />
      </span>
    );
  }

  if (status === "error" || status === "wrong_credentials") {
    return (
      <span className="step-icon step-icon--error" aria-hidden="true">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path
            d="M3 3l6 6M9 3 3 9"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
    );
  }

  return (
    <span className="step-icon step-icon--pending" aria-hidden="true">
      {index}
    </span>
  );
}
