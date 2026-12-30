import { useEffect, useState } from "react";
import { Lottie } from "lottie-react";
import Skeleton from "./Skeleton.jsx";

export function LoadingState({ label = "Loading…", skeleton = false }) {
  return (
    <div className="feedback-state" role="status">
      <Lottie src="/loading.json" className="lottie-loading" autoplay loop aria-hidden="true" />
      {label}
      {skeleton && <Skeleton />}
    </div>
  );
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

// Large success animation that closes itself.
export function SuccessPopup({ children, src = "/success.json" }) {
  const [open, setOpen] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setOpen(false), 2800);
    return () => clearTimeout(timer);
  }, []);
  if (!open) return null;
  return (
    <div className="success-popup" role="status" onClick={() => setOpen(false)}>
      <div className="success-popup__card">
        <Lottie src={src} className="success-popup__animation" autoplay loop aria-hidden="true" />
        <strong>{children}</strong>
      </div>
    </div>
  );
}
// Error popup that closes on click or after 3 seconds.
export function ErrorPopup({ children, message, onClose }) {
  const [open, setOpen] = useState(true);
  const text = children || message;

  function close() {
    setOpen(false);
    onClose?.();
  }

  useEffect(() => {
    setOpen(true);
    const timer = setTimeout(close, 3000);
    return () => clearTimeout(timer);
  }, [text]);

  if (!open || !text) return null;
  return (
    <div className="success-popup" role="alert" onClick={close}>
      <div className="success-popup__card">
        <Lottie src="/error.json" className="success-popup__animation" autoplay loop />
        <strong>{text}</strong>
      </div>
    </div>
  );
}

export function SkeletonList({ label }) {
  return <LoadingState label={label} skeleton />;
}