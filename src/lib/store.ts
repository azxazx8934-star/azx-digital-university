"use client";

/**
 * Stockage local de l'apprenant (navigateur).
 *
 * - Tout est gardé dans localStorage sous une seule clé, donc l'appli marche hors ligne.
 * - Chaque modification ajoute un événement au journal d'activité (`events`).
 *   Ce journal sert à l'export lisible pour Claude, et plus tard à la synchro Supabase :
 *   chaque événement a un UUID et un horodatage, le serveur pourra les dédupliquer.
 */

import { useSyncExternalStore } from "react";

export type LessonState = "consulte" | "compris" | "valide";

export const STATE_LABEL: Record<LessonState, string> = {
  consulte: "Consulté",
  compris: "Compris",
  valide: "Validé",
};

export const STATE_RANK: Record<LessonState, number> = { consulte: 1, compris: 2, valide: 3 };

export interface QuizAttempt {
  score: number;
  total: number;
  at: string;
  wrong: string[]; // ids des questions ratées
}

export interface JournalEntry {
  id: string;
  date: string; // AAAA-MM-JJ
  lessonId?: string;
  understood: string;
  difficult: string;
  result: string;
  createdAt: string;
}

export interface ActivityEvent {
  id: string;
  at: string;
  type:
    | "lesson_state"
    | "lesson_opened"
    | "quiz_attempt"
    | "note_saved"
    | "journal_added"
    | "journal_deleted"
    | "deliverable"
    | "selfcheck"
    | "import"
    | "reset";
  ref?: string;
  data?: Record<string, unknown>;
  synced?: boolean;
}

export interface AppData {
  version: 1;
  createdAt: string;
  lessons: Record<string, { state: LessonState; updatedAt: string; openedAt?: string }>;
  quizzes: Record<string, QuizAttempt[]>;
  notes: Record<string, { text: string; updatedAt: string }>;
  journal: JournalEntry[];
  deliverables: Record<string, boolean>;
  selfChecks: Record<string, boolean>;
  lastLessonId?: string;
  lastSeenChangelog?: string;
  events: ActivityEvent[];
}

const KEY = "azx-du-data-v1";
const MAX_EVENTS = 5000;

function now() {
  return new Date().toISOString();
}

export function uid() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return "id-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function empty(): AppData {
  return {
    version: 1,
    createdAt: now(),
    lessons: {},
    quizzes: {},
    notes: {},
    journal: [],
    deliverables: {},
    selfChecks: {},
    events: [],
  };
}

let cache: AppData | null = null;
const listeners = new Set<() => void>();

function load(): AppData {
  if (cache) return cache;
  if (typeof window === "undefined") return empty();
  try {
    const raw = window.localStorage.getItem(KEY);
    cache = raw ? { ...empty(), ...(JSON.parse(raw) as AppData) } : empty();
  } catch {
    cache = empty();
  }
  return cache;
}

function save(next: AppData) {
  if (next.events.length > MAX_EVENTS) next.events = next.events.slice(-MAX_EVENTS);
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // stockage plein ou bloqué : on garde en mémoire pour la session
  }
  listeners.forEach((l) => l());
}

function update(fn: (d: AppData) => AppData) {
  save(fn(structuredClone(load())));
}

function event(type: ActivityEvent["type"], ref?: string, data?: Record<string, unknown>): ActivityEvent {
  return { id: uid(), at: now(), type, ref, data };
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === KEY) {
      cache = null;
      listeners.forEach((l) => l());
    }
  });
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

const SERVER_SNAPSHOT = empty();

/** Hook React : renvoie les données à jour. Côté serveur, renvoie des données vides. */
export function useData(): AppData {
  return useSyncExternalStore(subscribe, load, () => SERVER_SNAPSHOT);
}

/** Vrai une fois monté dans le navigateur (évite les écarts d'hydratation). */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

// ---------- Actions ----------

export function markOpened(lessonId: string) {
  update((d) => {
    const cur = d.lessons[lessonId];
    d.lastLessonId = lessonId;
    if (!cur) {
      d.lessons[lessonId] = { state: "consulte", updatedAt: now(), openedAt: now() };
      d.events.push(event("lesson_state", lessonId, { state: "consulte" }));
    } else {
      cur.openedAt = now();
      d.events.push(event("lesson_opened", lessonId));
    }
    return d;
  });
}

export function setLessonState(lessonId: string, state: LessonState | null) {
  update((d) => {
    if (state === null) {
      d.lessons[lessonId] = { state: "consulte", updatedAt: now() };
    } else {
      d.lessons[lessonId] = { ...d.lessons[lessonId], state, updatedAt: now() };
    }
    d.events.push(event("lesson_state", lessonId, { state: state ?? "consulte" }));
    return d;
  });
}

export function addQuizAttempt(quizId: string, attempt: Omit<QuizAttempt, "at">) {
  update((d) => {
    const a = { ...attempt, at: now() };
    d.quizzes[quizId] = [...(d.quizzes[quizId] ?? []), a];
    d.events.push(event("quiz_attempt", quizId, { score: a.score, total: a.total, wrong: a.wrong }));
    return d;
  });
}

export function saveNote(lessonId: string, text: string) {
  update((d) => {
    d.notes[lessonId] = { text, updatedAt: now() };
    d.events.push(event("note_saved", lessonId, { length: text.length }));
    return d;
  });
}

export function addJournalEntry(e: Omit<JournalEntry, "id" | "createdAt">) {
  update((d) => {
    const entry: JournalEntry = { ...e, id: uid(), createdAt: now() };
    d.journal = [entry, ...d.journal];
    d.events.push(event("journal_added", entry.id, { date: entry.date, lessonId: entry.lessonId }));
    return d;
  });
}

export function deleteJournalEntry(id: string) {
  update((d) => {
    d.journal = d.journal.filter((j) => j.id !== id);
    d.events.push(event("journal_deleted", id));
    return d;
  });
}

export function toggleDeliverable(id: string, value: boolean) {
  update((d) => {
    d.deliverables[id] = value;
    d.events.push(event("deliverable", id, { done: value }));
    return d;
  });
}

export function toggleSelfCheck(id: string, value: boolean) {
  update((d) => {
    d.selfChecks[id] = value;
    d.events.push(event("selfcheck", id, { done: value }));
    return d;
  });
}

export function setLastSeenChangelog(id: string) {
  update((d) => {
    d.lastSeenChangelog = id;
    return d;
  });
}

export function getData(): AppData {
  return load();
}

export function importData(raw: unknown): { ok: true } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") return { ok: false, error: "Fichier illisible." };
  const obj = raw as Record<string, unknown>;
  const data = (obj.data ?? obj) as Partial<AppData>;
  if (data.version !== 1 || typeof data.lessons !== "object") {
    return { ok: false, error: "Ce fichier n'est pas une sauvegarde AZX valide." };
  }
  const next = { ...empty(), ...data } as AppData;
  next.events = [...(next.events ?? []), event("import")];
  save(next);
  return { ok: true };
}

export function resetAll() {
  const fresh = empty();
  fresh.events.push(event("reset"));
  save(fresh);
}
