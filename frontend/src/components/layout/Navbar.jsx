import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import ThemeToggle from "../ui/ThemeToggle.jsx";
import Button from "../ui/Button.jsx";
import Avatar from "../ui/Avatar.jsx";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout, isLoading } = useAuth();
  const navigate = useNavigate();
  const dashboardPath = user?.role === "ward_admin" ? "/admin" : "/dashboard";

  async function handleLogout() {
    try {
      await logout();
      closeMenu();
      navigate("/");
    } catch (error) {
      window.alert(error.message || "Could not log out.");
    }
  }

  const closeMenu = () => setMenuOpen(false);
  const navClass = ({ isActive }) => `nav-link ${isActive ? "nav-link--active" : ""}`;

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link to="/" className="brand" onClick={closeMenu} aria-label="Hamro Sahar home">
          <img src="/hamro-sahar-logo.webp" alt="" className="brand-logo" />
          <span className="brand-copy"><strong>Hamro Sahar</strong><small>Snap, share, repair!</small></span>
        </Link>

        <button className="mobile-menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          <span /><span /><span />
        </button>

        <nav className={`main-nav ${menuOpen ? "main-nav--open" : ""}`}>
          <div className="nav-links">
            <NavLink to="/" className={navClass} onClick={closeMenu}>Home</NavLink>
            <NavLink to="/how-it-works" className={navClass} onClick={closeMenu}>How it works</NavLink>
            <NavLink to="/announcements" className={navClass} onClick={closeMenu}>Announcements</NavLink>
            {user && <NavLink to={dashboardPath} className={navClass} onClick={closeMenu}>Dashboard</NavLink>}
            {user && user.role !== "ward_admin" && <NavLink to="/my-reports" className={navClass} onClick={closeMenu}>My reports</NavLink>}
            {user?.role === "ward_admin" && <NavLink to="/admin/announcements" className={navClass} onClick={closeMenu}>Manage notices</NavLink>}
            {user && <NavLink to="/profile" className={navClass} onClick={closeMenu}>My profile</NavLink>}
          </div>
          <div className="nav-actions">
            <ThemeToggle />
            {isLoading ? <span className="nav-loading">Checking session…</span> : user ? (
              <>
                <Link to="/profile" className="nav-user-profile" onClick={closeMenu} aria-label="Open your profile">
                  <Avatar avatarPath={user.avatar_path} name={user.full_name} size={48} />
                  <span className="nav-user">{user.full_name?.split(" ")[0]}</span>
                </Link>
                <Button size="sm" variant="ghost" onClick={handleLogout}>Log out</Button>
              </>
            ) : (
              <>
                <Link className="nav-login" to="/login" onClick={closeMenu}>Log in</Link>
                <Button size="sm" onClick={() => { closeMenu(); navigate("/register"); }}>Join the community</Button>
              </>
            )}
          </div>
        </nav>
      </div>
      <div className="project-disclaimer">A community study project · Not affiliated with any government office</div>
    </header>
  );
}
