import type { Metadata } from "next";
import "./v4.css";
import { V4Shell } from "@/components/v4/V4Shell";

export const metadata: Metadata = {
  title: { default: "SKYLINE — Above the ordinary", template: "%s — SKYLINE" },
  robots: { index: false, follow: false },   // prototype V4 : jamais indexé
};
export default function V4Layout({ children }: { children: React.ReactNode }) { return <V4Shell>{children}</V4Shell>; }
