import { Link } from "react-router-dom";
import { Lottie } from "lottie-react";

export default function NotFound() {
  return <main className="not-found"><Lottie src="/error-404.json" className="lottie-404" autoplay loop aria-hidden="true" /><span className="eyebrow">404 · Not found</span><h1>This page is off the map.</h1><p>The page you are looking for may have moved or may not exist yet.</p><Link className="button button--primary" to="/">Back to Hamro Sahar</Link></main>;
}
