"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { Wordmark } from "@/components/ui/Wordmark";
import { headerBack, headerLabel } from "@/components/v3/headerMode";
import { Initials } from "@/components/v3/ui";
import { identityName, useParticipantIdentity } from "@/lib/participant/useParticipantIdentity";
import { Altitude } from "./Altitude";
import { LinkBridge } from "./LinkBridge";
import { v4Dur, v4Ease } from "@/design/v4";
import { cn } from "@/lib/cn";

const tabs = [
  { n: "01", label: "Home", href: "/v4" }, { n: "02", label: "My Flight", href: "/v4/flight" },
  { n: "03", label: "Explore", href: "/v4/explore" }, { n: "04", label: "Club", href: "/v4/club" },
] as const;
const isActive = (href: string, p: string) => (href === "/v4" ? p === "/v4" : p === href || p.startsWith(`${href}/`));
const labelFor = (p: string) => headerLabel(p) || tabs.find((t) => t.href !== "/v4" && isActive(t.href, p))?.label.toUpperCase() || "";

/** Ouverture de marque : filet d'horizon + logotype, 1,1 s, UNE fois par session (script de garde avant la première peinture), absente en reduced-motion. */
function Intro() {
  return (
    <>
      <div className="v4-intro" aria-hidden suppressHydrationWarning>
        <span className="v4-intro-line" />
        <span className="v4-intro-mark"><Wordmark size="lg" /></span>
      </div>
      <script dangerouslySetInnerHTML={{ __html: `try{var e=document.currentScript.previousElementSibling;if(sessionStorage.getItem("v4-intro")){e.style.display="none"}else{sessionStorage.setItem("v4-intro","1")}}catch(_){}` }} />
    </>
  );
}

/** Transition « Horizon » : un filet traverse l'écran à chaque changement de destination (transform + opacity, 380 ms). */
function Horizon({ pathname }: { pathname: string }) {
  const reduce = useReducedMotion();
  // Dérivation d'état pendant le rendu (motif React) : on mémorise la destination précédente ; le filet n'existe qu'après un VRAI changement.
  const [seen, setSeen] = useState(pathname); const [run, setRun] = useState<string | null>(null);
  if (seen !== pathname) { setSeen(pathname); setRun(pathname); }
  if (!run || reduce) return null;
  return <span key={run} aria-hidden className="v4-horizon pointer-events-none fixed inset-x-0 top-1/2 z-[60] mx-auto h-px max-w-[480px] bg-cloud/80" />;
}

export function V4Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname(); const reduce = useReducedMotion();
  const identity = useParticipantIdentity(); const name = identityName(identity) ?? "";
  const home = pathname === "/v4"; const back = headerBack(pathname);
  useEffect(() => { document.body.classList.add("v4-skin"); return () => document.body.classList.remove("v4-skin"); }, []);   // peau V4 des feuilles modales (portail)
  return (
    <div className="v4">
      <style>{`
        .v4-intro{position:fixed;inset:0;z-index:300;background:#080a0d;display:grid;place-items:center;animation:v4-lift 320ms cubic-bezier(.65,0,.35,1) 780ms forwards}
        .v4-intro-line{position:absolute;left:0;right:0;top:50%;height:1px;background:linear-gradient(90deg,transparent,#f5f5f3 30%,#8fb8ff 70%,transparent);transform-origin:left;animation:v4-horizon 520ms cubic-bezier(.22,1,.36,1) both}
        .v4-intro-mark{opacity:0;transform:translate3d(0,-26px,0);animation:v4-mark 560ms cubic-bezier(.22,1,.36,1) 220ms forwards}
        @keyframes v4-mark{to{opacity:1;transform:translate3d(0,-26px,0)}}
        .v4-horizon{transform-origin:left;animation:v4-horizon 380ms cubic-bezier(.22,1,.36,1) both,v4-fade 220ms 380ms forwards}
        @media (prefers-reduced-motion: reduce){.v4-intro{display:none!important}}
      `}</style>
      <Intro />
      <a href="#v4-main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[400] focus:rounded-full focus:bg-cloud focus:px-4 focus:py-2 focus:text-jet">Aller au contenu</a>
      <Horizon pathname={pathname} />
      <header className="fixed inset-x-0 top-0 z-50 mx-auto w-full max-w-[480px] px-5 pt-[var(--safe-top)]">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-28 bg-gradient-to-b from-jet from-25% via-jet/70 to-transparent" />
        <div className="flex h-12 items-center justify-between">
          <div className="flex min-w-0 items-center gap-3">
            {back && <Link href={back.href} aria-label={`Retour : ${back.label}`} data-testid="v4-back" className="-ml-[13px] -mr-2 grid size-11 shrink-0 place-items-center text-cloud/85"><ArrowLeft size={18} strokeWidth={1.5} aria-hidden /></Link>}
            <Link href="/v4" aria-label="SKYLINE — accueil" className="flex min-h-11 items-center"><Wordmark size={home ? "lg" : "sm"} /></Link>
            {!home && <><span aria-hidden className="h-3.5 w-px bg-cloud/30" /><span data-testid="v4-header-label" className="v4-mono text-cloud/90">{labelFor(pathname)}</span></>}
          </div>
          <Link href="/v3/profile" aria-label="Profil et paramètres" className="-mr-[7px] grid size-11 place-items-center"><Initials name={name || "·"} size={30} /></Link>
        </div>
      </header>
      {home && <Altitude />}
      <div id="v4-main" className={cn("relative mx-auto min-h-dvh w-full max-w-[480px] bg-jet overflow-x-clip", home ? "-mb-[calc(var(--nav-h)+var(--safe-bottom)+1.5rem)]" : "pb-4")}><LinkBridge>{children}</LinkBridge></div>
      <nav aria-label="Navigation principale" className="fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-[480px] bg-jet/90 pb-[var(--safe-bottom)] backdrop-blur-xl">
        <LayoutGroup id="v4-nav">
          <ul className="relative grid h-[var(--nav-h)] grid-cols-4 border-t border-[var(--v4-rule)]">
            {tabs.map((t) => {
              const on = isActive(t.href, pathname);
              return (
                <li key={t.href} className="relative">
                  <Link href={t.href} aria-current={on ? "page" : undefined} className="v4-press flex h-full min-h-11 flex-col items-start justify-center px-2.5">
                    <span className={cn("v4-mono text-[0.58rem] tracking-[0.3em] transition-colors", on ? "text-sky" : "text-cloud/40")}>{t.n}</span>
                    <span className={cn("v4-mono mt-0.5 whitespace-nowrap text-[0.68rem] tracking-[0.1em] transition-colors", on ? "text-cloud" : "text-cloud/60")}>{t.label}</span>
                  </Link>
                  {on && <motion.span layoutId="v4-horizon" aria-hidden className="absolute inset-x-0 -top-px h-[2px] bg-sky" transition={reduce ? { duration: 0 } : { duration: v4Dur.base, ease: v4Ease.out }} />}
                </li>
              );
            })}
          </ul>
        </LayoutGroup>
      </nav>
    </div>
  );
}
