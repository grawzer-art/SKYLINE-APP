import type { Metadata } from "next";
import { V4Explore } from "@/components/v4/V4Explore";
import { SignalList } from "@/components/signal/SignalList";
import { getPublishedSignals } from "@/data/signals";

export const metadata: Metadata = { title: "Explore" };
export default function Page() { return <V4Explore signals={<SignalList items={getPublishedSignals()} />} />; }
