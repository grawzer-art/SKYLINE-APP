"use client";
import { useState } from "react";
import { Emblem } from "@/components/ui/Emblem";
import { FitName } from "@/components/v3/FitName";
import { TiltButton, useMetal } from "@/components/v3/metal";
import { IBZ } from "@/design/v4";
import { cn } from "@/lib/cn";

export type V4PassStatus = "visitor" | "member" | "verified";
const STATUS: Record<V4PassStatus, { text: string; dot: string }> = {
  visitor: { text: "Non connecté", dot: "bg-cloud/35" }, member: { text: "Réservation à confirmer", dot: "bg-sunset" }, verified: { text: "Réservation vérifiée", dot: "bg-sky" },
};
const noise = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";
const face: React.CSSProperties = { backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", background: "linear-gradient(155deg,#171b21 0%,#07090c 42%,#0b0e12 70%,#1a1e25 100%)" };

/** Calques de lumière : suivent le doigt ou le gyroscope via les variables CSS de `useMetal` (aucun rendu React pendant le geste). */
const Light = () => (
  <>
    <span aria-hidden className="pointer-events-none absolute inset-0 opacity-60" style={{ background: "repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 3px)" }} />
    <span aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay" style={{ backgroundImage: noise }} />
    <span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(120% 70% at var(--mx,28%) var(--my,14%), rgba(245,245,243,0.26), transparent 58%)" }} />
    <span aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-screen" style={{ background: "conic-gradient(from calc(var(--hx,0.28) * 140deg) at var(--mx,28%) var(--my,14%), rgba(143,184,255,0), rgba(143,184,255,0.55), rgba(192,192,192,0.4), rgba(245,245,243,0.16), rgba(143,184,255,0.45), rgba(143,184,255,0))" }} />
    <span aria-hidden className="pointer-events-none absolute inset-[7px] border border-silver/15" />
  </>
);

/** Trajectoire : AUCUN trajet confirmé. Tracé entièrement pointillé ; seule l'arrivée (Ibiza) est pleine. Départ « à confirmer ». */
function FlightPath() {
  return (
    <svg viewBox="0 0 300 84" role="img" aria-label="Trajectoire vers Ibiza ; point de départ à confirmer" className="block h-auto w-full overflow-visible">
      <path d="M10 70 C 90 2, 210 2, 290 70" pathLength={1} fill="none" stroke="rgb(192 192 192 / 0.5)" strokeWidth="1" strokeDasharray="0.012 0.018" />
      <path d="M10 70 C 90 2, 210 2, 290 70" pathLength={1} fill="none" stroke="#8fb8ff" strokeWidth="1.4" strokeDasharray="0.22 1" strokeDashoffset="-0.78" />
      <circle cx="10" cy="70" r="3.5" fill="#080a0d" stroke="#ff7a45" strokeWidth="1.2" />
      <circle cx="290" cy="70" r="3.5" fill="#8fb8ff" /><circle cx="290" cy="70" r="8" fill="none" stroke="#8fb8ff" strokeOpacity="0.4" />
    </svg>
  );
}

export function V4Pass({ name, status }: { name: string; status: V4PassStatus }) {
  const metal = useMetal(1.7); const [back, setBack] = useState(false); const st = STATUS[status];
  const flat = metal.reduce;   // reduced-motion : pas de retournement 3D, simple permutation des faces
  return (
    <div className="mx-auto w-full max-w-[360px]">
      <div style={{ perspective: 1200 }}>
        <div {...metal.bind} data-testid="v4-pass" role="group" aria-label={`Pass SKYLINE Ibiza 2027 — ${name}`} className="relative aspect-[9/13.2] touch-pan-y select-none will-change-transform"
          style={{ transform: "rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))", transition: "transform 220ms cubic-bezier(0.22,1,0.36,1)", filter: "drop-shadow(0 34px 38px rgba(0,0,0,0.75))" }}>
          <div className="absolute inset-0" style={{ transformStyle: flat ? "flat" : "preserve-3d", transition: flat ? "none" : "transform 760ms cubic-bezier(0.65,0,0.35,1)", transform: !flat && back ? "rotateY(180deg)" : "none" }}>
            {/* RECTO */}
            <div data-testid="v4-pass-front" aria-hidden={back} className={cn("absolute inset-0 flex flex-col overflow-hidden border border-silver/35", flat && back && "hidden")} style={face}>
              <Light />
              <div className="relative flex items-start justify-between p-6 pb-0">
                <span style={{ transform: "translate3d(calc(var(--nx,0) * -6px), calc(var(--ny,0) * -5px), 0)", transition: "transform 220ms cubic-bezier(0.22,1,0.36,1)" }}><Emblem size={58} className="[filter:drop-shadow(0_2px_3px_rgba(0,0,0,0.85))]" /></span>
                <div className="text-right"><p className="v4-mono text-silver">Skyline Pass</p><p className="v4-mono mt-1 text-sky">Ibiza 2027</p></div>
              </div>
              <div className="relative px-6 pt-10">
                <p className="v4-label">Passager</p>
                <FitName name={name} max="3rem" min="1.4rem" gutter="5.5rem" className="metal-text font-display mt-3 uppercase leading-[1.02]" style={{ transform: "translate3d(calc(var(--nx,0) * 4px), calc(var(--ny,0) * 3px), 0)", transition: "transform 220ms cubic-bezier(0.22,1,0.36,1)" }} />
              </div>
              {/* Motif signature sur l'objet : échelle d'altitude (descente vers Ibiza) et sigle de destination en filigrane. */}
              <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[34%] flex items-center justify-between px-6">
                <span className="font-display select-none text-[5.6rem] leading-none text-transparent [-webkit-text-stroke:1px_rgb(192_192_192/0.28)]" style={{ transform: "translate3d(calc(var(--nx,0) * 7px), calc(var(--ny,0) * 5px), 0)", transition: "transform 220ms cubic-bezier(0.22,1,0.36,1)" }}>IBZ</span>
                <span className="v4-scale relative block h-24 w-3.5 opacity-70"><span className="absolute -left-1 bottom-0 h-px w-[22px] bg-sky" /></span>
              </div>
              <div className="relative mt-auto px-6">
                <FlightPath />
                <div className="mt-1 flex items-start justify-between gap-4"><span className="v4-mono text-sunset">À confirmer</span><span className="v4-mono text-right text-cloud">{IBZ.code}<br /><span className="text-cloud/55">{IBZ.lat} {IBZ.lon}</span></span></div>
              </div>
              <div aria-hidden className="relative mt-6 h-px"><span className="absolute inset-x-6 top-0 border-t border-dashed border-silver/30" /><span className="absolute -left-2.5 -top-2.5 size-5 rounded-full border border-silver/35 bg-jet" /><span className="absolute -right-2.5 -top-2.5 size-5 rounded-full border border-silver/35 bg-jet" /></div>
              <div className="relative flex items-center justify-between gap-3 px-6 py-5">
                <p className="v4-mono flex items-center gap-2.5 text-cloud"><span aria-hidden className={cn("size-2 rounded-full", st.dot)} />{st.text}</p>
                <TiltButton metal={metal} />
              </div>
            </div>
            {/* VERSO */}
            <div data-testid="v4-pass-back" aria-hidden={!back} className={cn("absolute inset-0 flex flex-col overflow-hidden border border-silver/35 p-6", flat && !back && "hidden")} style={{ ...face, transform: flat ? "none" : "rotateY(180deg)" }}>
              <Light />
              <p className="v4-label relative">Informations importantes</p>
              <p className="relative mt-5 text-[0.98rem] leading-relaxed text-cloud/88">Le pass SKYLINE donne accès à l&apos;événement. Ce n&apos;est <strong className="font-medium text-cloud">pas un titre de transport</strong> : il ne remplace pas la carte d&apos;embarquement de la compagnie aérienne.</p>
              <p className="relative mt-4 text-[0.98rem] leading-relaxed text-cloud/70">Seules les informations confirmées par SKYLINE s&apos;affichent ici. Aucun code d&apos;accès n&apos;est émis pour le moment.</p>
              <p className="v4-mono relative mt-auto text-cloud/50">Skyline · Ibiza 2027</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3">
        <button type="button" onClick={() => setBack((b) => !b)} aria-pressed={back} data-testid="v4-flip" className="v4-press v4-mono inline-flex min-h-12 items-center border border-cloud/40 px-6 text-cloud">{back ? "Recto" : "Verso"}</button>
        <p className="v4-mono text-right text-cloud/55">{metal.supported ? "Inclinez ou touchez le pass" : "Touchez le pass"}</p>
      </div>
    </div>
  );
}
