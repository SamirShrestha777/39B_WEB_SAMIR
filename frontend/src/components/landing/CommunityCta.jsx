import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import Button from "../ui/Button.jsx";

export default function CommunityCta() {
  const { user } = useAuth();
  return (
    <section className="cta-band">
      <div><span className="eyebrow eyebrow--light">Make your neighbourhood visible</span><h2>See a problem? Start the conversation.</h2><p>A small, clear report can help neighbours and ward teams understand what needs attention.</p></div>
      <Link to={user ? "/report/new" : "/register"}><Button variant="light" size="lg">Make a report <span aria-hidden>↗</span></Button></Link>
    </section>
  );
}
