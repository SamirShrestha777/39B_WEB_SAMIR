export function LoadingState({ label = "Loading…" }) {
  return <div className="feedback-state"><span className="spinner" />{label}</div>;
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
  return <div className="notice notice--success" role="status">{children}</div>;
}
