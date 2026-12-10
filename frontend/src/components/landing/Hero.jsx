import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import Button from "../ui/Button.jsx";

export default function Hero() {
  const { user } = useAuth();
  return (
    <section className="hero-section">
      <div className="hero-orb hero-orb--one" />
      <div className="hero-orb hero-orb--two" />
      <div className="hero-inner">
        <div className="hero-copy">
          <span className="eyebrow eyebrow--light"><span className="live-dot" /> Your neighbourhood, heard</span>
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
        <div className="hero-visual" aria-label="Illustration of neighbourhood reports on a map">
          <div className="visual-topline"><span><i /> NEIGHBOURHOOD WATCH</span><span>KATHMANDU VALLEY</span></div>
          <div className="map-art">
            <div className="map-road map-road--a" /><div className="map-road map-road--b" />
            <div className="map-road map-road--c" /><div className="map-park park-a" /><div className="map-park park-b" />
            <span className="map-pin map-pin--one">!</span><span className="map-pin map-pin--two">!</span><span className="map-pin map-pin--three">!</span>
            <div className="map-label map-label--one">Baneshwor</div><div className="map-label map-label--two">Maitidevi</div>
          </div>
          <div className="visual-floating visual-floating--one"><span className="floating-icon">⌖</span><div><strong>Pin the problem</strong><small>Put it on the map</small></div></div>
          <div className="visual-floating visual-floating--two"><span className="floating-icon floating-icon--green">✓</span><div><strong>Follow progress</strong><small>See status updates</small></div></div>
          <div className="visual-footer"><span>One shared place for local issues</span><b>01 / 03</b></div>
        </div>
      </div>
      <div className="hero-bottom-rule"><span>REPORT</span><i /><span>PRIORITISE</span><i /><span>REPAIR</span></div>
    </section>
  );
}
