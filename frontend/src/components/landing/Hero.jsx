import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import Button from "../ui/Button.jsx";
import heroImage from "../../assets/hero.jpg";

export default function Hero() {
  const { user } = useAuth();
  return (
    <section className="hero-section">
      <div className="hero-orb hero-orb--one" />
      <div className="hero-orb hero-orb--two" />
      <div className="hero-inner">
        <div className="hero-copy">
          <h1>Small local problems deserve <em>visible action.</em></h1>
          <p className="hero-lead">Spot a pothole, broken street light or water leak? Pin it, share it with your community and follow the path towards a fix.</p>
          <div className="hero-actions">
            <Link to={user ? "/report/new" : "/register"}><Button size="lg">Report a local issue <span aria-hidden>↗</span></Button></Link>
            <Link to="/how-it-works" className="hero-text-link">See how it works <span aria-hidden>→</span></Link>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack"><span>स</span><span>र</span><span>म</span></div>
            <span>Built around community participation</span>
          </div>
        </div>
        <div className="hero-visual">
          <img
            src={heroImage}
            alt="Aerial view of Boudhanath Stupa and the surrounding Kathmandu neighbourhood" className="hero-image"
          />
        </div>
      </div>
      <div className="hero-bottom-rule"><span>REPORT</span><i /><span>PRIORITISE</span><i /><span>REPAIR</span></div>
    </section>
  );
}
