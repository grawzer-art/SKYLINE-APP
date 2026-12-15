"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { useV4Status, type V4Status } from "@/lib/v4/status";
import { cn } from "@/lib/cn";

const STATUS_LINE: Record<V4Status, string> = { loading: "", visitor: "Visiteur", member: "Membre CLUB", traveler: "Voyageur vérifié" };

function Entry({ n, href, title, sub, photo }: { n: string; href: string; title: string; sub: string; photo: string }) {
  return (
    <li className="border-t border-[var(--v4-rule)]">
      <Link href={href} className="v4-press group flex min-h-[7.5rem] items-center gap-4 py-5">
        <span className="v4-mono w-7 shrink-0 text-cloud/40">{n}</span>
        <span className="min-w-0 flex-1"><span className="v4-title block" style={{ fontSize: "clamp(1.1rem, 5.6vw, 1.55rem)" }}>{title}</span><span className="v4-body mt-2 block max-w-[26ch] text-[0.9rem] leading-snug">{sub}</span></span>
        <span aria-hidden className="relative h-24 w-[4.5rem] shrink-0 overflow-hidden"><Image src={photo} alt="" fill sizes="72px" className="object-cover transition duration-500 group-hover:scale-105" /></span>
        <ArrowRight size={16} strokeWidth={1.5} aria-hidden className="shrink-0 text-silver" />
      </Link>
    </li>
  );
}

/** CLUB — la communauté privée. Pas de cartes : un tableau d'entrées séparées par des filets. Statut RÉEL (serveur) ; règles de confidentialité rendues lisibles. */
export function V4Club() {
  const { status, name, signupOpen } = useV4Status();
  const visitor = status === "visitor" || status === "loading";
  return (
    <>
      <header className="px-5 pt-[calc(var(--safe-top)+5.5rem)]">
        <p className="v4-label">La communauté</p>
        <h1 className="v4-mega mt-4">Club.</h1>
        <div className="mt-8 border-t border-cloud/25 pt-4">
          <p className="v4-label">Statut</p>
          <p data-testid="v4-club-status" className="v4-lede mt-2">{name && !visitor ? name : "Passager"}</p>
          <p className={cn("v4-mono mt-1", status === "traveler" ? "text-sky" : "text-cloud/70")}>{STATUS_LINE[status]}</p>
        </div>
      </header>
      <section aria-label="Espaces du Club" className="mt-12 px-5">
        <ul className="border-b border-[var(--v4-rule)]">
          <Entry n="01" href="/v4/club/space" title="Mon profil CLUB" photo="/photos/cabin-aisle.jpg" sub={visitor ? "Connectez-vous pour créer et gérer votre profil." : "Pseudo, photo, ville, goûts. Privé tant que vous ne publiez pas."} />
          <Entry n="02" href="/v4/club/members" title="Membres" photo="/photos/cabin-laugh.jpg" sub={status === "traveler" ? "L'annuaire des voyageurs vérifiés ayant publié leur profil." : "Réservé aux voyageurs vérifiés."} />
          <Entry n="03" href="/v4/club/memories" title="Souvenirs" photo="/photos/stairs-night.jpg" sub="Les archives de la première édition." />
        </ul>
      </section>
      <section aria-labelledby="v4-privacy" className="px-5 pb-16 pt-14">
        <Reveal><p className="v4-label" id="v4-privacy">Vos données</p></Reveal>
        <Reveal delay={80}><ul className="mt-5 space-y-3">{["Votre profil est privé par défaut.", "Vous le publiez vous-même, avec votre accord explicite.", "Vous pouvez le retirer à tout moment."].map((l) => <li key={l} className="v4-lede border-l border-sky pl-4">{l}</li>)}</ul></Reveal>
        {visitor && <Reveal delay={140} className="mt-10"><Link href="/v3/login?next=/v4/club" className="v4-press v4-mono inline-flex min-h-12 items-center gap-3 bg-cloud px-6 text-jet">{signupOpen ? "Se connecter ou créer un compte" : "Se connecter"}<ArrowRight size={15} strokeWidth={1.5} aria-hidden /></Link></Reveal>}
      </section>
    </>
  );
}
