const steps = [
  { no: "01", title: "Spot something that needs attention", body: "Notice a pothole, sinkhole, broken street light, garbage pile or leaking water pipe in your neighbourhood." },
  { no: "02", title: "Pin it and make a report", body: "Create an account, choose the issue category, add a clear description and mark the location on the map." },
  { no: "03", title: "Explore and follow the status", body: "See public reports around you, filter by category or ward and check whether an issue is pending, in progress or resolved." },
  { no: "04", title: "Keep the community in the loop", body: "Ward admins can update report status in the current build. Community votes, work orders and repair verification are planned for later sprints." },
];

export default function HowItWorksSteps() {
  return (
    <div className="steps-list">
      {steps.map((step) => (
        <article className="step-row" key={step.no}>
          <div className="step-number">{step.no}</div>
          <div className="step-line" />
          <div className="step-content"><h3>{step.title}</h3><p>{step.body}</p></div>
        </article>
      ))}
    </div>
  );
}
