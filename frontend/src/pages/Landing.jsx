import Hero from "../components/landing/Hero.jsx";
import Features from "../components/landing/Features.jsx";
import HowItWorksSteps from "../components/landing/HowItWorksSteps.jsx";
import CommunityCta from "../components/landing/CommunityCta.jsx";

export default function Landing() {
  return (
    <main>
      <Hero />
      <section className="stats-strip">
        <div><strong>01</strong><span>Shared neighbourhood map</span></div>
        <div><strong>02</strong><span>Community and ward roles</span></div>
        <div><strong>03</strong><span>Report status visibility</span></div>
      </section>
      <Features />
      <section className="section">
        <div className="section-heading"><span className="eyebrow">A simple path to action</span><h2>Four steps. One shared place.</h2><p>Start with a local observation and make it easier for others to understand where attention is needed.</p></div>
        <HowItWorksSteps />
      </section>
      <CommunityCta />
    </main>
  );
}
