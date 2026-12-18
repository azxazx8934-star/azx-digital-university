import type { Metadata } from "next";
import { FormationOverview } from "./FormationOverview";

export const metadata: Metadata = { title: "Formation 3 mois" };

export default function Page() {
  return <FormationOverview />;
}
