import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SESSIONS, getSession } from "@/content/programme";
import { SeanceView } from "./SeanceView";

export function generateStaticParams() {
  return SESSIONS.map((s) => ({ week: String(s.week.num), day: String(s.day.num) }));
}

type P = { params: Promise<{ week: string; day: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await params;
  const s = getSession(Number(p.week), Number(p.day));
  return { title: s ? `Séance ${s.num} : ${s.day.title}` : "Séance" };
}

export default async function Page({ params }: P) {
  const p = await params;
  const s = getSession(Number(p.week), Number(p.day));
  if (!s) notFound();
  return <SeanceView key={s.id} session={s} next={SESSIONS[s.num]?.href} prev={SESSIONS[s.num - 2]?.href} />;
}
