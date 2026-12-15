import type { Metadata } from "next";
import { V4Flight } from "@/components/v4/V4Flight";
export const metadata: Metadata = { title: "My Flight" };
export default function Page() { return <V4Flight />; }
