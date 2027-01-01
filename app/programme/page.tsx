import type { Metadata } from "next";
import { ProgrammeView } from "./ProgrammeView";

export const metadata: Metadata = { title: "Mon programme" };

export default function Page() {
  return <ProgrammeView />;
}
