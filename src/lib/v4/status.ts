"use client";
import { useParticipantIdentity } from "@/lib/participant/useParticipantIdentity";

/** Statut RÉEL du visiteur, tel que résolu par le serveur (jamais déduit côté navigateur) : visitor (non connecté ou authentification inactive) · member (Membre CLUB) · traveler (Voyageur vérifié). */
export type V4Status = "loading" | "visitor" | "member" | "traveler";
export function useV4Status(): { status: V4Status; signupOpen: boolean; name: string | null } {
  const id = useParticipantIdentity();
  if (id.status === "loading") return { status: "loading", signupOpen: false, name: null };
  if (id.status === "ready") return { status: id.traveler === "verified" ? "traveler" : "member", signupOpen: false, name: id.profile?.displayName ?? null };
  return { status: "visitor", signupOpen: id.status === "anonymous" && id.signupOpen === true, name: null };
}
