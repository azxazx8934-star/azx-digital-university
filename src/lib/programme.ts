import { SESSIONS, type BlockId, type Session } from "@/content/programme";
import { stepKey } from "@/content/cours/ordinateur-internet";
import type { AppData } from "./store";

export const blockKey = (session: string, block: BlockId) => `p-${session}-${block}`;
export const scoreKey = (session: string, block: BlockId) => `p-${session}-${block}-quiz`;

type Data = Pick<AppData, "selfChecks" | "lessons">;

/** La séance principale compte aussi quand la leçon est « validée » et que les étapes du cours interactif sont finies. */
export function autoDone(d: Data, s: Session, block: BlockId) {
  return block === "principal" && d.lessons[s.id]?.state === "valide" && s.steps.every((n) => d.selfChecks[stepKey(n)]);
}

export function blockDone(d: Data, s: Session, block: BlockId) {
  return !!d.selfChecks[blockKey(s.id, block)] || autoDone(d, s, block);
}

export function blocksDone(d: Data, s: Session) {
  return s.blocks.filter((b) => blockDone(d, s, b.id)).length;
}

export const sessionDone = (d: Data, s: Session) => blocksDone(d, s) === s.blocks.length;

/** Séance du jour : la première qui n'est pas terminée. */
export function currentSession(d: Data) {
  return SESSIONS.find((s) => !sessionDone(d, s)) ?? SESSIONS[SESSIONS.length - 1];
}

export function programmeProgress(d: Data) {
  return { done: SESSIONS.filter((s) => sessionDone(d, s)).length, total: SESSIONS.length };
}
