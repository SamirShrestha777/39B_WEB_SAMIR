import { Link } from "react-router-dom";
import HowItWorksSteps from "../components/landing/HowItWorksSteps.jsx";
import CommunityCta from "../components/landing/CommunityCta.jsx";

export default function HowItWorks() {
  return (
    <main>
      <section className="page-hero">
        <div className="page-hero__inner">
          <span className="eyebrow eyebrow--light">How Hamro Sahar works</span>
          <h1>From a street-level observation to a shared civic record.</h1>
          <p>Hamro Sahar gives residents a simple way to report local issues and helps ward teams see where attention is needed.</p>
          <Link className="text-link text-link--light" to="/register">Join the community <span>→</span></Link>
        </div>
      </section>
      <section className="section section--tint">
        <div className="section-heading"><span className="eyebrow">The resident journey</span><h2>Four clear steps.</h2><p>The current build supports account access, map-based reports and report status management. Additional collaboration tools are planned in future sprints.</p></div>
        <HowItWorksSteps />
      </section>
      <section className="section section--narrow">
        <div className="callout-card"><span className="eyebrow">A transparent student project</span><h2>Not an official government complaint channel.</h2><p>Hamro Sahar is an academic community project. Reports submitted here are not automatically sent to a ward office or government agency.</p></div>
      </section>
      <CommunityCta />
    </main>
  );
}
