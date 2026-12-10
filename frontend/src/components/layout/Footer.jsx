import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="brand brand--footer">
            <img src="/hamro-sahar-logo.webp" alt="" className="brand-logo" />
            <span className="brand-copy"><strong>Hamro Sahar</strong><small>Snap, share, repair!</small></span>
          </Link>
          <p>A neighbour-powered way to surface local civic issues and make repair progress easier to follow.</p>
        </div>
        <div className="footer-links">
          <strong>Explore</strong>
          <Link to="/how-it-works">How it works</Link>
          <Link to="/dashboard">Issue map</Link>
          <Link to="/report/new">Report an issue</Link>
          <Link to="/terms-and-conditions">Terms and Conditions</Link>
        </div>
        <div className="footer-links">
          <strong>About the project</strong>
          <span>Built as a student project</span>
          <span>Kathmandu Valley, Nepal</span>
          <span>OpenStreetMap contributors</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Hamro Sahar</span>
        <span>Community voice, visible progress.</span>
      </div>
    </footer>
  );
}
