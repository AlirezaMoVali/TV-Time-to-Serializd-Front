import { useState } from "react";
import { useI18n } from "../i18n/LanguageProvider";
import { renderFormError } from "../i18n/renderError";
import type { AccountHighlight } from "../lib/loginFailure";
import type { CredentialForm, FormErrors } from "../types";

interface MigrateFormProps {
  form: CredentialForm;
  errors: FormErrors;
  accountHighlight: AccountHighlight;
  submitting: boolean;
  rateLimitSecondsLeft: number;
  onChange: <K extends keyof CredentialForm>(
    key: K,
    value: CredentialForm[K],
  ) => void;
  onSubmit: () => void;
}

function EyeIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M3 3l18 18M10.58 10.58A2 2 0 0 0 12 15a2 2 0 0 0 1.42-.58M9.88 5.09A10.94 10.94 0 0 1 12 5c5 0 9.27 3.11 11 7.5a11.6 11.6 0 0 1-2.08 3.5M6.61 6.61A11.6 11.6 0 0 0 1 12.5C2.73 16.89 7 20 12 20a10.7 10.7 0 0 0 4.39-.92"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M2 12.5C3.73 8.11 8 5 13 5s9.27 3.11 11 7.5c-1.73 4.39-6 7.5-11 7.5S3.73 16.89 2 12.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="13" cy="12.5" r="3" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

function Field({
  id,
  label,
  type,
  value,
  error,
  autoComplete,
  onChange,
  onBlur,
}: {
  id: string;
  label: string;
  type: string;
  value: string;
  error?: string;
  autoComplete: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
}) {
  return (
    <div className="field">
      <label htmlFor={id} className="field__label">
        {label}
      </label>
      <input
        id={id}
        type={type}
        className={`field__input${error ? " field__input--error" : ""}`}
        value={value}
        autoComplete={autoComplete}
        inputMode={type === "email" ? "email" : undefined}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <p id={`${id}-error`} className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function PasswordField({
  id,
  label,
  value,
  error,
  autoComplete,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  autoComplete: string;
  onChange: (value: string) => void;
}) {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);

  return (
    <div className="field">
      <label htmlFor={id} className="field__label">
        {label}
      </label>
      <div className="field__control">
        <input
          id={id}
          type={visible ? "text" : "password"}
          className={`field__input field__input--with-toggle${error ? " field__input--error" : ""}`}
          value={value}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <button
          type="button"
          className="field__toggle"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? t("form.hidePassword") : t("form.showPassword")}
          aria-pressed={visible}
        >
          <EyeIcon open={visible} />
        </button>
      </div>
      {error && (
        <p id={`${id}-error`} className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function MigrateForm({
  form,
  errors,
  accountHighlight,
  submitting,
  rateLimitSecondsLeft,
  onChange,
  onSubmit,
}: MigrateFormProps) {
  const i18n = useI18n();
  const { t } = i18n;
  const disabled = submitting || rateLimitSecondsLeft > 0;
  const generalError = renderFormError(errors.general, i18n);

  return (
    <form
      className="migrate-form"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      noValidate
    >
      {generalError && (
        <div className="alert alert--error" role="alert">
          {generalError}
        </div>
      )}

      <div className="credential-grid">
        <section
          className={[
            "credential-panel",
            "credential-panel--tvtime",
            accountHighlight.tvtime ? "credential-panel--login-failed" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-labelledby="tvtime-heading"
        >
          <header className="credential-panel__head">
            <span
              className="credential-panel__dot credential-panel__dot--yellow"
              aria-hidden="true"
            />
            <h2 id="tvtime-heading" className="credential-panel__title">
              TV Time
            </h2>
          </header>
          <Field
            id="tvtime-email"
            label={t("form.email")}
            type="email"
            value={form.tvtimeEmail}
            error={renderFormError(errors.tvtimeEmail, i18n)}
            autoComplete="username"
            onChange={(v) => onChange("tvtimeEmail", v)}
          />
          <PasswordField
            id="tvtime-password"
            label={t("form.password")}
            value={form.tvtimePassword}
            error={renderFormError(errors.tvtimePassword, i18n)}
            autoComplete="current-password"
            onChange={(v) => onChange("tvtimePassword", v)}
          />
        </section>

        <section
          className={[
            "credential-panel",
            "credential-panel--serializd",
            accountHighlight.serializd ? "credential-panel--login-failed" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-labelledby="serializd-heading"
        >
          <header className="credential-panel__head">
            <span
              className="credential-panel__dot credential-panel__dot--cobalt"
              aria-hidden="true"
            />
            <h2 id="serializd-heading" className="credential-panel__title">
              Serializd
            </h2>
          </header>
          <Field
            id="serializd-email"
            label={t("form.email")}
            type="email"
            value={form.serializdEmail}
            error={renderFormError(errors.serializdEmail, i18n)}
            autoComplete="username"
            onChange={(v) => onChange("serializdEmail", v)}
          />
          <PasswordField
            id="serializd-password"
            label={t("form.password")}
            value={form.serializdPassword}
            error={renderFormError(errors.serializdPassword, i18n)}
            autoComplete="current-password"
            onChange={(v) => onChange("serializdPassword", v)}
          />
        </section>
      </div>

      {/* JSON/CSV export disabled for now
      <div className="form-options">
        <label className="checkbox">
          <input
            type="checkbox"
            checked={form.dumpEnabled}
            onChange={(e) => onChange("dumpEnabled", e.target.checked)}
          />
          <span>{t("form.dumpLabel")}</span>
        </label>

        {form.dumpEnabled && (
          <div className="field field--inline">
            <label htmlFor="dump-format" className="field__label">
              {t("form.exportFormat")}
            </label>
            <select
              id="dump-format"
              className="field__select"
              value={form.dumpFormat}
              onChange={(e) =>
                onChange(
                  "dumpFormat",
                  e.target.value as CredentialForm["dumpFormat"],
                )
              }
            >
              <option value="json">{t("form.formatJson")}</option>
              <option value="csv">{t("form.formatCsv")}</option>
              <option value="both">{t("form.formatBoth")}</option>
            </select>
          </div>
        )}
      </div>
      */}

      <button type="submit" className="btn btn--primary" disabled={disabled}>
        {submitting ? (
          <>
            <span className="btn__spinner" aria-hidden="true" />
            {t("form.verifying")}
          </>
        ) : rateLimitSecondsLeft > 0 ? (
          t("form.tryAgainIn", { seconds: rateLimitSecondsLeft })
        ) : (
          t("form.startMigration")
        )}
      </button>

      <p className="form-footnote">{t("form.footnote")}</p>
    </form>
  );
}
