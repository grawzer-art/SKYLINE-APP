"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { Parallax } from "./Parallax";
import { IBZ } from "@/design/v4";

const P = (n: string) => `/photos/${n}.jpg`;

/** EXPLORE — le magazine SKYLINE. Composition éditoriale ; aucune programmation, aucun artiste, aucun partenaire n'est inventé : tout ce qui manque est écrit « à confirmer ». */
export function V4Explore({ signals }: { signals: React.ReactNode }) {
  return (
    <>
      <header className="px-5 pt-[calc(var(--safe-top)+5.5rem)]">
        <p className="v4-label">Le magazine SKYLINE</p>
        <h1 className="v4-mega mt-4">Explore.</h1>
        <p className="v4-lede mt-6 max-w-[24ch] text-cloud/85">Musique, voyage, Ibiza. Ce qui est confirmé, et ce qui arrive.</p>
      </header>

      {/* 01 — Ouverture d'article : SKYLINE SOUND, photographie bord à bord. */}
      <section aria-labelledby="x-sound" className="mt-14">
        <Link href="/v4/explore/sound" className="v4-press group relative block aspect-[4/5] overflow-hidden">
          <Parallax factor={0.1}><Image src={P("laser-phone")} alt="" fill priority sizes="(max-width: 480px) 100vw, 480px" className="object-cover" /></Parallax>
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-jet via-jet/35 to-transparent" />
          <span className="absolute inset-x-5 bottom-6">
            <span className="v4-label block text-sunset">01 — Collections musicales</span>
            <span id="x-sound" className="v4-title mt-3 block">Skyline Sound</span>
            <span className="v4-mono mt-5 inline-flex items-center gap-3 border-b border-cloud/70 pb-0.5">Écouter <ArrowRight size={14} strokeWidth={1.5} aria-hidden className="transition group-hover:translate-x-1" /></span>
          </span>
        </Link>
      </section>

      {/* 02 — Texte seul : respiration typographique. */}
      <section aria-labelledby="x-exp" className="px-5 py-24">
        <Reveal><p className="v4-label">02 — L&apos;expérience</p></Reveal>
        <Reveal delay={80}><h2 id="x-exp" className="v4-title mt-6">La cabine devient une piste.</h2></Reveal>
        <Reveal delay={140}><p className="v4-body mt-5 max-w-[32ch]">Un avion, des artistes, des passagers, une expérience musicale dans les airs. Le récit complet se dévoile au fil des annonces officielles.</p></Reveal>
      </section>

      {/* 03 — Ibiza : photographie décalée, données de destination. */}
      <section aria-labelledby="x-ibiza" className="px-5 pb-24">
        <Reveal><p className="v4-label">03 — Destination</p></Reveal>
        <div className="mt-6 grid grid-cols-[1fr_62%] items-end gap-4">
          <Reveal><h2 id="x-ibiza" className="v4-title [writing-mode:vertical-rl] rotate-180 self-start">Ibiza</h2></Reveal>
          <Reveal delay={100}><div className="relative aspect-[3/4] overflow-hidden"><Parallax factor={0.1}><Image src={P("ibiza-airport")} alt="L'arrivée à l'aéroport d'Ibiza, de nuit" fill sizes="(max-width: 480px) 60vw, 290px" className="object-cover" /></Parallax></div></Reveal>
        </div>
        <Reveal delay={60}><dl className="mt-8 border-b border-[var(--v4-rule)]">
          {[["Aéroport", `${IBZ.code} · ${IBZ.lat} ${IBZ.lon}`, false], ["Artistes", "À annoncer", true], ["Lieux", "À confirmer", true], ["Programme", "À confirmer", true]].map(([k, v, pending]) => (
            <div key={k as string} className="flex items-baseline justify-between gap-6 border-t border-[var(--v4-rule)] py-4"><dt className="v4-label">{k}</dt><dd className={`v4-mono text-right ${pending ? "text-sunset" : "text-cloud"}`}>{v}</dd></div>
          ))}
        </dl></Reveal>
      </section>

      {/* 04 — Révélations officielles (données réelles publiées ; sinon état vide honnête). */}
      <div className="border-t border-[var(--v4-rule)] pb-6 pt-6">{signals}</div>

      {/* 05 — Archives. */}
      <section aria-labelledby="x-arch" className="px-5 pb-16 pt-12">
        <Reveal><p className="v4-label">05 — Archives</p></Reveal>
        <Reveal delay={80}><h2 id="x-arch" className="v4-title mt-5">Première édition.</h2></Reveal>
        <Reveal delay={140}><Link href="/v4/club/memories" className="v4-press v4-mono mt-8 inline-flex min-h-12 items-center gap-3 border border-cloud/40 px-6">Voir les souvenirs <ArrowRight size={15} strokeWidth={1.5} aria-hidden /></Link></Reveal>
      </section>
    </>
  );
}
