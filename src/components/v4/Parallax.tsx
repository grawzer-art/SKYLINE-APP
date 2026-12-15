"use client";
import { useEffect, useRef } from "react";

/** Léger mouvement de la photographie au défilement : une seule variable CSS (`--py`), mise à jour au plus une fois par image, appliquée en `transform`. Désactivé en reduced-motion. */
export function Parallax({ children, factor = 0.12, className = "" }: { children: React.ReactNode; factor?: number; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current; if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0; const draw = () => { raf = 0; const r = el.getBoundingClientRect(); if (r.bottom < -100 || r.top > window.innerHeight + 100) return; el.style.setProperty("--py", `${(-(r.top + r.height / 2 - window.innerHeight / 2) * factor).toFixed(1)}px`); };
    const on = () => { if (!raf) raf = requestAnimationFrame(draw); }; draw();
    window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, [factor]);
  return <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`}><div className="v4-photo-zoom absolute inset-0">{children}</div></div>;
}
