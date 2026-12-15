"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { V4Pass, type V4PassStatus } from "./V4Pass";
import { useV4Status } from "@/lib/v4/status";
import { cn } from "@/lib/cn";

const Row = ({ k, v }: { k: string; v: string }) => (
  <div className="flex items-baseline justify-between gap-6 border-t border-[var(--v4-rule)] py-4"><dt className="v4-label">{k}</dt><dd className="v4-mono text-right text-sunset">{v}</dd></div>
);
const Cta = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="v4-press v4-mono inline-flex min-h-12 items-center gap-3 bg-cloud px-6 text-jet">{children}<ArrowRight size={15} strokeWidth={1.5} aria-hidden /></Link>
);

/** MY FLIGHT : le pass comme objet. Chaque statut reçoit un écran soigné ; aucune réservation, aucun vol, aucun code n'est jamais inventé. */
export function V4Flight() {
  const { status, signupOpen, name } = useV4Status();
  const ps: V4PassStatus = status === "traveler" ? "verified" : status === "member" ? "member" : "visitor";
  return (
    <div className="px-5 pt-[calc(var(--safe-top)+4.5rem)]">
      <h1 className="sr-only">My Flight</h1>
      <V4Pass name={name ?? "Participant"} status={ps} />
      <section aria-labelledby="v4-trip-t" className="pt-16">
        <Reveal><p className="v4-label">Votre voyage</p></Reveal>
        <Reveal delay={60}><h2 id="v4-trip-t" className="v4-title mt-4">{status === "visitor" || status === "loading" ? "Embarquez." : status === "member" ? "Votre place vous attend." : "Vous êtes à bord."}</h2></Reveal>
        <Reveal delay={110}><p className="v4-body mt-4 max-w-[32ch]" data-testid="v4-trip-note">
          {status === "traveler" ? "Votre réservation est vérifiée. Les détails de votre vol apparaîtront ici dès leur confirmation."
            : status === "member" ? "Votre compte est actif. Dès que votre réservation est vérifiée par l'équipe, votre pass s'active ici, sans rien à faire."
            : "Connectez-vous pour retrouver votre pass et les informations de votre voyage."}</p></Reveal>
        <Reveal delay={150}>
          <dl className="mt-8 border-b border-[var(--v4-rule)]"><Row k="Départ" v="À confirmer" /><Row k="Date et heure" v="À confirmer" /><Row k="Rendez-vous" v="À confirmer" /><Row k="Embarquement" v="À confirmer" /></dl>
        </Reveal>
        <Reveal delay={190} className={cn("mt-8")}>
          {status === "visitor" ? <Cta href="/v3/login?next=/v4/flight">{signupOpen ? "Se connecter ou créer un compte" : "Se connecter"}</Cta>
            : status === "member" || status === "traveler" ? <Cta href="/v4/club">Mon espace CLUB</Cta> : null}
        </Reveal>
      </section>
    </div>
  );
}
