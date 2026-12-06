import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { settings } from "../content.js";

const links = [
  { href: "#work", label: "Work" },
  { href: "#creative", label: "Creative" },
  { href: "#how-i-think", label: "How I think" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
];

export function Wordmark({ className = "" }) {
  return (
    <span className={`font-display text-2xl font-bold tracking-[-0.02em] ${className}`}>
      {settings.wordmark}<span className="text-tomato">.</span>
    </span>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const linkCls = "inline-flex min-h-[44px] items-center px-3 font-medium text-ink hover:text-tomato-deep";

  return (
    <header className="sticky top-0 z-50 border-b-[1.5px] border-ink bg-cream">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-6">
        <a href="#top" aria-label="Back to top" className="inline-flex min-h-[44px] items-center"><Wordmark /></a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => <a key={l.href} href={l.href} className={linkCls}>{l.label}</a>)}
          <a href={settings.cvUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary ml-3">Get my CV</a>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <a href={settings.cvUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Get my CV</a>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border-[1.5px] border-ink">
            {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t-[1.5px] border-ink bg-cream px-6 py-2 lg:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className={`${linkCls} w-full`}>{l.label}</a>
          ))}
        </div>
      )}
    </header>
  );
}
