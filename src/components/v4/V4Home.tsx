"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";
import { Reveal } from "./Reveal";
import { Parallax } from "./Parallax";
import { IBZ } from "@/design/v4";
import { useV4Status } from "@/lib/v4/status";
import { cn } from "@/lib/cn";

/**
 * Archives de la PREMIÈRE ÉDITION fournies par SKYLINE (public/photos). Légende neutre « Archives SKYLINE » : aucune photographie générée.
 * Les droits de diffusion publique restent à confirmer par l'organisation avant tout lancement public (voir docs/v4/ASSETS.md).
 */
const P = (n: string) => `/photos/${n}.jpg`;
const reel = ["cabin-aisle", "cabin-dance", "crowd-joy", "laser-phone", "champagne", "cabin-laugh", "stairs-night", "cabin-seats"] as const;

const Cta = ({ href, children, tone = "solid" }: { href: string; children: React.ReactNode; tone?: "solid" | "line" }) => (
  <Link href={href} className={cn("v4-press v4-mono inline-flex min-h-12 items-center gap-3 px-6", tone === "solid" ? "bg-cloud text-jet" : "border border-cloud/40 text-cloud")}>{children}<ArrowRight size={15} strokeWidth={1.5} aria-hidden /></Link>
);
const Row = ({ k, v, pending }: { k: string; v: string; pending?: boolean }) => (
  <div className="flex items-baseline justify-between gap-6 border-t border-[var(--v4-rule)] py-4"><dt className="v4-label">{k}</dt><dd className={cn("v4-mono text-right", pending ? "text-sunset" : "text-cloud")}>{v}</dd></div>
);

export function V4Home() {
  const { status, signupOpen } = useV4Status();
  const heroCta = status === "visitor" ? { href: "/v3/login?next=/v4", label: signupOpen ? "Se connecter ou créer un compte" : "Se connecter" }
    : status === "member" ? { href: "/v4/club", label: "Mon espace CLUB" } : status === "traveler" ? { href: "/v4/flight", label: "Mon pass" } : null;
  return (
    <>
      {/* 01 — Hero : 10 000 M. Photographie plein cadre, titre monumental. Aucune authentification exigée pour découvrir l'univers. */}
      <section aria-labelledby="v4-h1" className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden px-5 pb-[calc(var(--nav-h)+var(--safe-bottom)+2.5rem)]">
        <Parallax factor={0.1} className="-z-10"><Image src={P("window-sunset")} alt="Le soleil se couche sur les nuages, vu par le hublot de l'avion SKYLINE" fill priority sizes="(max-width: 480px) 100vw, 480px" className="object-cover" style={{ objectPosition: "50% 62%" }} /></Parallax>
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-jet/80 to-transparent" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[68%] bg-gradient-to-t from-jet via-jet/80 to-transparent" />
        <p className="v4-label text-cloud/85">SKYLINE · Ibiza 2027</p>
        <h1 id="v4-h1" className="v4-mega mt-5 [text-shadow:0_2px_30px_rgb(0_0_0/0.55)]">
          <span className="block">Above</span><span className="block">the</span><span className="block text-sky">Ordinary.</span>
        </h1>
        <dl className="mt-8 border-t border-cloud/25 pt-4">
          <div className="flex items-baseline justify-between gap-4"><dt className="v4-label">Départ</dt><dd className="v4-mono text-sunset">Dates à confirmer</dd></div>
        </dl>
        <div className="mt-5 flex items-center justify-between gap-4">
          {heroCta ? <Cta href={heroCta.href}>{heroCta.label}</Cta> : <span aria-hidden className="h-12" />}
          <a href="#v4-concept" className="v4-press v4-mono inline-flex min-h-11 items-center gap-2 text-cloud/80" aria-label="Descendre vers le récit">Descendre <ArrowDown size={14} strokeWidth={1.5} aria-hidden /></a>
        </div>
      </section>

      {/* 02 — Concept : presque exclusivement typographique. */}
      <section id="v4-concept" aria-labelledby="v4-concept-t" className="px-5 py-28">
        <Reveal><p className="v4-label">01 — Le concept</p></Reveal>
        <Reveal delay={80}><h2 id="v4-concept-t" className="v4-title mt-6">La fête commence à 10 000 mètres.</h2></Reveal>
        <ul className="mt-14 border-b border-[var(--v4-rule)]">
          {["Un avion.", "Des artistes.", "Des passagers.", "Une expérience musicale dans les airs.", "Ibiza."].map((l, i) => (
            <Reveal as="li" key={l} delay={i * 70} className="border-t border-[var(--v4-rule)] py-4"><span className="v4-lede">{l}</span></Reveal>
          ))}
        </ul>
      </section>

      {/* 03 — À bord : photographie bord à bord, titre qui chevauche. */}
      <section aria-labelledby="v4-board-t" className="relative">
        <div className="relative h-[78svh] min-h-[28rem] overflow-hidden">
          <Parallax factor={0.14}><Image src={P("dj-set")} alt="Un DJ aux platines, en plein vol, dans la cabine SKYLINE" fill sizes="(max-width: 480px) 100vw, 480px" className="object-cover" style={{ objectPosition: "50% 40%" }} /></Parallax>
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-jet to-transparent" />
        </div>
        <div className="relative -mt-24 px-5 pb-24">
          <Reveal><p className="v4-label">02 — L&apos;expérience aérienne</p></Reveal>
          <Reveal delay={80}><h2 id="v4-board-t" className="v4-mega mt-4">À bord.</h2></Reveal>
          <Reveal delay={140}><p className="v4-body mt-6 max-w-[30ch]">La cabine devient une piste. Archives de la première édition.</p></Reveal>
        </div>
      </section>

      {/* 04 — Ibiza : composition asymétrique. */}
      <section aria-labelledby="v4-ibiza-t" className="relative px-5 pb-28">
        <Reveal><p className="v4-label">03 — Destination</p></Reveal>
        <div className="relative mt-6">
          <Reveal><h2 id="v4-ibiza-t" className="v4-mega relative z-10 mix-blend-difference">Ibiza.</h2></Reveal>
          <Reveal delay={100} className="relative -mt-6 ml-[26%]"><div className="relative aspect-[3/4] overflow-hidden"><Parallax factor={0.1}><Image src={P("ibiza-airport")} alt="L'arrivée à l'aéroport d'Ibiza, de nuit" fill sizes="(max-width: 480px) 74vw, 355px" className="object-cover" /></Parallax></div></Reveal>
        </div>
        <Reveal delay={60}><p className="v4-mono mt-5 text-silver">{IBZ.code} · {IBZ.lat} {IBZ.lon}</p></Reveal>
        <Reveal delay={100}><p className="v4-body mt-3 max-w-[30ch]">Le programme sera dévoilé ici dès sa confirmation.</p></Reveal>
      </section>

      {/* 05 — Communauté : s'adapte au statut réel. */}
      <section aria-labelledby="v4-club-t" className="border-t border-[var(--v4-rule)] px-5 py-24">
        <Reveal><p className="v4-label">04 — La communauté</p></Reveal>
        <Reveal delay={80}><h2 id="v4-club-t" className="v4-title mt-6">Le Club des passagers.</h2></Reveal>
        <Reveal delay={140}><p className="v4-body mt-5 max-w-[32ch]">{status === "traveler" ? "Votre réservation est vérifiée : l'annuaire des membres vous est ouvert, avec leur accord." : status === "member" ? "Votre profil CLUB est privé tant que vous ne décidez pas de le publier." : "Créez votre profil, gardez-le privé, ou rejoignez l'annuaire des voyageurs vérifiés."}</p></Reveal>
        <Reveal delay={200} className="mt-8">
          {status === "traveler" ? <Cta href="/v4/club" tone="line">Les membres</Cta> : status === "member" ? <Cta href="/v4/club" tone="line">Mon profil CLUB</Cta>
            : status === "visitor" ? <Cta href="/v3/login?next=/v3/club/space" tone="line">{signupOpen ? "Se connecter ou créer un compte" : "Se connecter"}</Cta> : null}
        </Reveal>
      </section>

      {/* 06 — Informations : tableau d'affichage. Ce qui n'est pas confirmé est écrit comme tel. */}
      <section aria-labelledby="v4-info-t" className="px-5 pb-24">
        <Reveal><p className="v4-label">05 — Informations</p></Reveal>
        <Reveal delay={80}><h2 id="v4-info-t" className="v4-title mt-6">Ce qui est confirmé.</h2></Reveal>
        <Reveal delay={120}>
          <dl className="mt-8 border-b border-[var(--v4-rule)]">
            <Row k="Destination" v={`Ibiza · ${IBZ.code}`} /><Row k="Départ" v="À confirmer" pending /><Row k="Dates" v="À confirmer" pending /><Row k="Programme" v="À confirmer" pending /><Row k="Billetterie" v="Site officiel SKYLINE" />
          </dl>
        </Reveal>
      </section>

      {/* 07 — Souvenirs : pellicule horizontale (archives de la première édition). */}
      <section aria-labelledby="v4-mem-t" className="pb-24">
        <div className="px-5"><Reveal><p className="v4-label">06 — Souvenirs</p></Reveal><Reveal delay={80}><h2 id="v4-mem-t" className="v4-title mt-6">Première édition.</h2></Reveal></div>
        <ul className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 [scroll-padding-inline:1.25rem]" aria-label="Archives de la première édition">
          {reel.map((n, i) => (
            <li key={n} className="relative aspect-[2/3] w-[64%] shrink-0 snap-start overflow-hidden bg-surface-1">
              <Image src={P(n)} alt="Archive SKYLINE, première édition" fill loading="lazy" sizes="(max-width: 480px) 64vw, 310px" className="object-cover" />
              <span className="v4-mono absolute bottom-3 left-3 text-cloud/85 [text-shadow:0_1px_8px_rgb(0_0_0/0.8)]">{String(i + 1).padStart(2, "0")} / {String(reel.length).padStart(2, "0")}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 08 — Atterrissage : la lecture d'altitude de l'en-tête atteint IBIZA · 0 M. */}
      <section aria-label="Atterrissage" className="border-t border-[var(--v4-rule)] px-5 pb-[calc(var(--nav-h)+var(--safe-bottom)+6rem)] pt-16">
        <p className="v4-label">Atterrissage</p>
        <p className="v4-mega mt-4 text-sky">Ibiza.</p>
        <p className="v4-mono mt-6 text-cloud/60">Skyline · 2027</p>
      </section>
    </>
  );
}
