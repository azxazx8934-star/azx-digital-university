import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WEEKS, getWeek } from "@/content/formation";
import { WeekView } from "./WeekView";

export function generateStaticParams() {
  return WEEKS.map((w) => ({ week: String(w.num) }));
}

export async function generateMetadata({ params }: { params: Promise<{ week: string }> }): Promise<Metadata> {
  const w = getWeek(Number((await params).week));
  return { title: w ? `Semaine ${w.num} — ${w.title}` : "Semaine" };
}

export default async function Page({ params }: { params: Promise<{ week: string }> }) {
  const w = getWeek(Number((await params).week));
  if (!w) notFound();
  return <WeekView num={w.num} />;
}
