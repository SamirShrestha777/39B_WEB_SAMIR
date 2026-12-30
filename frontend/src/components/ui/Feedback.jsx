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
  return (
    <div className="notice notice--error notice--animated" role="alert">
      <Lottie src="/error.json" className="lottie-error" autoplay loop aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

export function SuccessNotice({ children }) {
  if (!children) return null;
  return (
    <div className="notice notice--success notice--animated" role="status">
      <Lottie src="/success.json" className="lottie-success" autoplay loop aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

// Large animation popup that closes itself.
function ResultPopup({ src, role, children, onClose }) {
  const [open, setOpen] = useState(true);
  const close = () => { setOpen(false); onClose?.(); };
  useEffect(() => {
    const timer = setTimeout(close, 2800);
    return () => clearTimeout(timer);
  }, []);
  if (!open) return null;
  return (
    <div className="success-popup" role={role} onClick={close}>
      <div className="success-popup__card">
        <Lottie src={src} className="success-popup__animation" autoplay loop aria-hidden="true" />
        <strong>{children}</strong>
      </div>
    </div>
  );
}

export function SuccessPopup(props) {
  return <ResultPopup src="/success.json" role="status" {...props} />;
}

export function ErrorPopup(props) {
  return <ResultPopup src="/error.json" role="alert" {...props} />;
}

export function SkeletonList({ label, count = 3 }) {
  return (
    <div className="skeleton-list" aria-busy="true">
      <LoadingState label={label} />
      {Array.from({ length: count }, (_, i) => (
        <div className="skeleton-card" key={i} aria-hidden="true"><i /><i /><i /></div>
      ))}
    </div>
  );
}
