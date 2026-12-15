"use client";
import { useEffect, useRef } from "react";

/** Révèle son contenu à l'entrée dans l'écran (une seule fois). `opacity` + `transform` uniquement ; sans IntersectionObserver ou en reduced-motion : visible d'emblée. */
export function Reveal({ children, delay = 0, as: Tag = "div", className = "" }: { children: React.ReactNode; delay?: number; as?: "div" | "p" | "h2" | "li" | "section"; className?: string }) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.dataset.in = "1"; return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.in = "1"; io.disconnect(); } }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  const T = Tag as React.ElementType;
  return <T ref={ref} className={`v4-reveal ${className}`} style={{ "--d": `${delay}ms` } as React.CSSProperties}>{children}</T>;
}
