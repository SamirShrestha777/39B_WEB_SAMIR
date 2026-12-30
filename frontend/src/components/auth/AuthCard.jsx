import { Lottie } from "lottie-react";

export default function AuthPageLayout({
  className = "",
  eyebrow,
  heading,
  description,
  noteIcon = "⌖",
  noteTitle,
  noteDescription,
  children,
}) {
  return (
    <main className={`auth-page ${className}`.trim()}>
      <div className="auth-aside">
        <span className="eyebrow eyebrow--light">{eyebrow}</span>
        <h1>{heading}</h1>
        <p>{description}</p>
        <div className="auth-aside__note">
          <span>
            {noteIcon === "⌖"
              ? <Lottie src="/location.json" className="auth-note-animation" autoplay loop aria-hidden="true" />
              : noteIcon}
          </span>
          <div><strong>{noteTitle}</strong><small>{noteDescription}</small></div>
        </div>
      </div>
      <div className="auth-panel">
        <div className="auth-form-wrap">{children}</div>
      </div>
    </main>
  );
}
