import type { Metadata } from "next";
import { V4Club } from "@/components/v4/V4Club";
export const metadata: Metadata = { title: "Club" };
export default function Page() { return <V4Club />; }
