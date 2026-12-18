import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LESSONS, getLesson } from "@/content/formation";
import { lessonId } from "@/content/types";
import { LessonView } from "./LessonView";

export function generateStaticParams() {
  return LESSONS.map((l) => ({ week: String(l.week.num), day: String(l.day.num) }));
}

type P = { params: Promise<{ week: string; day: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await params;
  const l = getLesson(lessonId(Number(p.week), Number(p.day)));
  return { title: l ? `S${l.week.num} J${l.day.num} — ${l.day.title}` : "Séance" };
}

export default async function Page({ params }: P) {
  const p = await params;
  const l = getLesson(lessonId(Number(p.week), Number(p.day)));
  if (!l) notFound();
  return <LessonView id={l.id} />;
}
