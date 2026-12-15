import type { Metadata } from "next";
import { V3Club } from "@/components/v3/V3Club";

export const metadata: Metadata = { title: "Club" };
/** PONT (prototype V4) : le contenu CLUB existant est affiché dans le nouveau cadre en attendant sa recomposition (phase F). */
export default function Page() { return <V3Club />; }
