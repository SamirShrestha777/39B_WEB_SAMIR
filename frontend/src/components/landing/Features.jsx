const features = [
  { no: "01", title: "Geo-tagged reporting", text: "Pin a civic issue to a real place and describe what needs attention.", state: "Available in Sprint 1", ready: true, icon: "⌖" },
  { no: "02", title: "Nearby issue map", text: "Explore reports around Kathmandu Valley and narrow the view by status, category and ward.", state: "Available in Sprint 1", ready: true, icon: "◎" },
  { no: "03", title: "Community priority votes", text: "Let neighbours support issues so attention can reflect shared community concern.", state: "Planned · Sprint 2", ready: false, icon: "↗" },
  { no: "04", title: "Duplicate warning", text: "Help residents find an existing nearby report before submitting the same issue.", state: "Planned · Sprint 2", ready: false, icon: "≋" },
  { no: "05", title: "Ward work orders", text: "Group reports, assign a crew and track a repair deadline through to completion.", state: "Planned · Sprint 3", ready: false, icon: "▤" },
  { no: "06", title: "Before and after proof", text: "Compare repair evidence so the community can see what changed at the site.", state: "Planned · Sprint 3", ready: false, icon: "▧" },
  { no: "07", title: "Citizen verification", text: "Residents can rate a repair and add a follow-up comment after the work is done.", state: "Planned · Sprint 4", ready: false, icon: "✓" },
  { no: "08", title: "Community moderation", text: "Flag inappropriate or misplaced reports for review and responsible moderation.", state: "Planned · Sprint 4", ready: false, icon: "⚑" },
  { no: "09", title: "Ward insights", text: "Give ward teams a clearer view of issue patterns, status and repair timelines.", state: "Planned · Sprint 4", ready: false, icon: "▥" },
];

export default function Features() {
  return (
    <section className="section section--tint" id="features">
      <div className="section-heading section-heading--split">
        <div><span className="eyebrow">What the platform brings together</span><h2>From a quick report to a clearer picture.</h2></div>
        <p>Hamro Sahar brings residents and ward teams into one shared civic issue journey. Features marked as planned depend on later development sprints.</p>
      </div>
      <div className="feature-grid">
        {features.map((feature) => (
          <article className={`feature-card ${feature.ready ? "feature-card--ready" : ""}`} key={feature.no}>
            <div className="feature-card__head"><span className="feature-icon">{feature.icon}</span><span>{feature.no}</span></div>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
            <span className={`feature-state ${feature.ready ? "feature-state--ready" : ""}`}>{feature.state}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
