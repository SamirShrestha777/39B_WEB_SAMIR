import { useEffect, useState } from "react";
import { Lottie } from "lottie-react";

export function LoadingState({ label = "Loading…" }) {
  return <div className="feedback-state"><Lottie src="/loading.json" className="lottie-loading" autoplay loop aria-hidden="true" />{label}</div>;
}

export function EmptyState({ title, message, action }) {
  return (
    <div className="empty-state">
      <div className="empty-state__symbol">⌁</div>
      <h3>{title}</h3>
      <p>{message}</p>
      {action}
    </div>
  );
}

export function ErrorNotice({ children }) {
  if (!children) return null;
  return <div className="notice notice--error" role="alert">{children}</div>;
}

export function SuccessNotice({ children }) {
  if (!children) return null;
  return (
    <div className="notice notice--success notice--animated" role="status">
      <Lottie src="/success.json" className="lottie-success" autoplay loop={false} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

// Large success animation that closes itself.
export function SuccessPopup({ children }) {
  const [open, setOpen] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setOpen(false), 2800);
    return () => clearTimeout(timer);
  }, []);
  if (!open) return null;
  return (
    <div className="success-popup" role="status" onClick={() => setOpen(false)}>
      <div className="success-popup__card">
        <Lottie src="/success.json" className="success-popup__animation" autoplay loop={false} aria-hidden="true" />
        <strong>{children}</strong>
      </div>
    </div>
  );
}
