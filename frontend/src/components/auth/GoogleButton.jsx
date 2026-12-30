import { useEffect, useRef } from "react";

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const SCRIPT_URL = "https://accounts.google.com/gsi/client";

export default function GoogleButton({ onCredential }) {
  const box = useRef(null);
  const callback = useRef(onCredential);
  callback.current = onCredential;

  useEffect(() => {
    if (!CLIENT_ID) return undefined;
    let script = document.querySelector(`script[src="${SCRIPT_URL}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = SCRIPT_URL;
      script.async = true;
      document.head.appendChild(script);
    }
    function render() {
      if (!window.google || !box.current) return;
      window.google.accounts.id.initialize({
        client_id: CLIENT_ID,
        callback: ({ credential }) => callback.current(credential),
      });
      window.google.accounts.id.renderButton(box.current, {
        type: "icon",
        shape: "circle",
        theme: "outline",
        size: "large",
        locale: "en",
      });
    }
    render();
    script.addEventListener("load", render);
    return () => script.removeEventListener("load", render);
  }, []);

  if (!CLIENT_ID) return null;
  return <div ref={box} className="google-button" />;
}
