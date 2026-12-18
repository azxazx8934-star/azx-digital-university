import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WEEKS, getWeek } from "@/content/formation";
import { QuizView } from "./QuizView";

export function generateStaticParams() {
  return WEEKS.map((w) => ({ week: String(w.num) }));
}

type P = { params: Promise<{ week: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  return { title: `Évaluation semaine ${(await params).week}` };
}

export default async function Page({ params }: P) {
  const w = getWeek(Number((await params).week));
  if (!w) notFound();
  return <QuizView num={w.num} />;
}
