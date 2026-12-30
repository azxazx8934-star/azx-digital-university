import type { Metadata } from "next";
import { COURSE } from "@/content/cours/ordinateur-internet";
import { CoursView } from "./CoursView";

export const metadata: Metadata = { title: COURSE.title, description: COURSE.intro };

export default function Page() {
  return <CoursView />;
}
