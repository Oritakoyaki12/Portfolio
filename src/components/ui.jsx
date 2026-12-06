import { useEffect, useRef } from "react";
import { Image as ImageIcon } from "lucide-react";

// Fade-up once per element. CSS disables it for prefers-reduced-motion.
export function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { el.classList.add("is-visible"); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { el.classList.add("is-visible"); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${className}`} {...rest}>{children}</Tag>;
}

export function Section({ id, tone = "cream", children }) {
  return (
    <section id={id} className={`${tone === "peach" ? "bg-peach" : "bg-cream"} py-16 lg:py-24`}>
      <div className="mx-auto max-w-[1120px] px-6">{children}</div>
    </section>
  );
}

export function Tag({ children, marigold = false }) {
  return <span className={`tag ${marigold ? "tag-marigold" : ""}`}>{children}</span>;
}

export function Cover({ src, title, ratio = "16 / 10", tone = "cream" }) {
  const base = "w-full border-b-[1.5px] border-ink overflow-hidden";
  if (src) {
    return <img src={src} alt={`Cover for ${title}`} loading="lazy" style={{ aspectRatio: ratio }} className={`${base} object-cover`} />;
  }
  return (
    <div role="img" aria-label={`Placeholder cover for ${title}`} style={{ aspectRatio: ratio }}
      className={`${base} flex items-center justify-center text-muted ${tone === "peach" ? "bg-peach" : "bg-cream"}`}>
      <ImageIcon size={40} strokeWidth={1.5} aria-hidden="true" />
    </div>
  );
}
