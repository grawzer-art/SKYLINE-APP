"use client";
import { useEffect, useRef } from "react";
import { CRUISE_M, fmtAlt } from "@/design/v4";

/**
 * MOTIF SIGNATURE — l'échelle d'altitude. Récit éditorial : HOME commence à 10 000 M (l'accroche officielle) et le défilement DESCEND vers Ibiza (0 M).
 * Aucune donnée de vol : c'est un indicateur de progression. Mise à jour directe du DOM (transform + texte) au plus une fois par image : aucun rendu React pendant le défilement.
 * Sans JavaScript ou en reduced-motion : l'échelle reste statique (le repère est fixé en haut) et la lecture indique « 10 000 M ».
 */
export function Altitude() {
  const mark = useRef<HTMLSpanElement | null>(null); const read = useRef<HTMLSpanElement | null>(null); const track = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    let raf = 0;
    const draw = () => {
      raf = 0; const h = document.documentElement; const max = Math.max(1, h.scrollHeight - window.innerHeight); const p = Math.min(1, Math.max(0, window.scrollY / max));
      const t = track.current, m = mark.current, r = read.current; if (!t || !m || !r) return;
      m.style.transform = `translate3d(0, ${(p * (t.clientHeight - 1)).toFixed(1)}px, 0)`;
      r.textContent = p > 0.985 ? "IBIZA · 0 M" : `${fmtAlt(CRUISE_M * (1 - p))} M`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(draw); };
    draw(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-x-0 bottom-[calc(var(--nav-h)+var(--safe-bottom)+1.5rem)] top-[calc(var(--safe-top)+84px)] z-40 mx-auto max-w-[480px]">
        <div ref={track} className="v4-scale absolute bottom-0 right-0.5 top-0 w-3 opacity-50">
          <span ref={mark} className="absolute -left-1 top-0 block h-px w-[22px] bg-sky shadow-[0_0_8px_rgb(143_184_255/0.9)]" />
        </div>
      </div>
      <span ref={read} data-testid="v4-altitude" className="v4-mono pointer-events-none fixed top-[calc(var(--safe-top)+1.05rem)] z-50 whitespace-nowrap text-sky [right:max(4.4rem,calc(50%-240px+4.4rem))]">10 000 M</span>
    </>
  );
}
