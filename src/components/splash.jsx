import { useEffect, useState } from "react";
import { settings } from "../content.js";

const KEY = "splash-seen";
const HOLD_MS = 1200; // how long before the panel lifts
const EXIT_MS = 450;  // must match the transition in index.css
const STAGGER_MS = 60; // delay between letters, this sets the wave speed

function shouldShow() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return !sessionStorage.getItem(KEY);
  } catch {
    return true;
  }
}

export default function Splash() {
  const [phase, setPhase] = useState(() => (shouldShow() ? "show" : "done"));

  useEffect(() => {
    if (phase !== "show") return;
    try { sessionStorage.setItem(KEY, "1"); } catch { /* storage blocked, fine */ }
    const leave = () => setPhase("leaving");
    const t = setTimeout(leave, HOLD_MS);
    window.addEventListener("keydown", leave);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", leave);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "leaving") return;
    const t = setTimeout(() => setPhase("done"), EXIT_MS);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      onClick={() => setPhase("leaving")}
      className={`splash fixed inset-0 z-[100] flex items-center justify-center bg-forest ${phase === "leaving" ? "is-leaving" : ""}`}
    >
      <span className="font-display text-6xl font-bold tracking-[-0.02em] text-cream lg:text-8xl">
        {[...settings.wordmark].map((ch, i) => (
          <span key={i} className="splash-letter" style={{ animationDelay: `${i * STAGGER_MS}ms` }}>
            {ch}
          </span>
        ))}
        <span className="splash-dot text-marigold">.</span>
      </span>
    </div>
  );
}