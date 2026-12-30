import { useId, useState } from "react";

export default function FormField({
  label,
  hint,
  error,
  as: Element = "input",
  children,
  className = "",
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const generatedId = useId();
  const fieldId = props.id || generatedId;
  const isPassword = Element === "input" && props.type === "password";
  const inputType = isPassword && showPassword ? "text" : props.type;

  const field = Element === "select" ? (
    <select className="form-control" {...props} id={fieldId}>
      {children}
    </select>
  ) : Element === "textarea" ? (
    <textarea className="form-control" {...props} id={fieldId} />
  ) : isPassword ? (
    <div className="form-control-wrap">
      <input
        className="form-control form-control--password"
        {...props}
        id={fieldId}
        type={inputType}
      />
      <button
        type="button"
        className="password-visibility-toggle"
        onClick={() => setShowPassword((visible) => !visible)}
        aria-label={showPassword ? "Hide password" : "Show password"}
        aria-pressed={showPassword}
        title={showPassword ? "Hide password" : "Show password"}
      >
        {showPassword ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m3 3 18 18" />
            <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
            <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 9 4 10 7a11.7 11.7 0 0 1-3.2 4.2" />
            <path d="M6.6 6.6C4.2 7.9 2.5 10 2 12c1 3 5 7 10 7 1 0 2-.2 2.9-.5" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        )}
      </button>
    </div>
  ) : (
    <input className="form-control" {...props} id={fieldId} />
  );

  return (
    <div className={`form-field ${className}`.trim()}>
      {label && (
        <label className="form-field__label" htmlFor={fieldId}>
          {label}
        </label>
      )}
      {field}
      {error ? (
        <span className="form-field__error" role="alert">
          {error}
        </span>
      ) : hint ? (
        <span className="form-field__hint">{hint}</span>
      ) : null}
    </div>
  );
}
