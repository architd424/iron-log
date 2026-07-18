"use client";

import { Exercise, WorkoutSession } from "./types";
import { todayISO } from "./dates";

const KEYS = {
  exercises: "iron-log:exercises",
  sessions: "iron-log:sessions",
  checkins: "iron-log:checkins",
} as const;

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

const SEED_EXERCISES: Exercise[] = [
  { id: "seed-bench", name: "Bench Press", category: "Chest" },
  { id: "seed-squat", name: "Back Squat", category: "Legs" },
  { id: "seed-deadlift", name: "Deadlift", category: "Back" },
  { id: "seed-ohp", name: "Overhead Press", category: "Shoulders" },
  { id: "seed-pullup", name: "Pull-up", category: "Back" },
  { id: "seed-row", name: "Barbell Row", category: "Back" },
  { id: "seed-curl", name: "Bicep Curl", category: "Arms" },
];

export function getExercises(): Exercise[] {
  const existing = read<Exercise[] | null>(KEYS.exercises, null);
  if (existing === null) {
    write(KEYS.exercises, SEED_EXERCISES);
    return SEED_EXERCISES;
  }
  return existing;
}

export function saveExercise(exercise: Exercise): void {
  const all = getExercises();
  const idx = all.findIndex((e) => e.id === exercise.id);
  if (idx >= 0) {
    all[idx] = exercise;
  } else {
    all.push(exercise);
  }
  write(KEYS.exercises, all);
}

export function deleteExercise(id: string): void {
  const all = getExercises().filter((e) => e.id !== id);
  write(KEYS.exercises, all);
}

export function getSessions(): WorkoutSession[] {
  return read<WorkoutSession[]>(KEYS.sessions, []).sort((a, b) =>
    b.date.localeCompare(a.date)
  );
}

export function saveSession(session: WorkoutSession): void {
  const all = read<WorkoutSession[]>(KEYS.sessions, []);
  const idx = all.findIndex((s) => s.id === session.id);
  if (idx >= 0) {
    all[idx] = session;
  } else {
    all.push(session);
  }
  write(KEYS.sessions, all);
  addCheckIn(session.date);
}

export function deleteSession(id: string): void {
  const all = read<WorkoutSession[]>(KEYS.sessions, []).filter(
    (s) => s.id !== id
  );
  write(KEYS.sessions, all);
}

export function getCheckIns(): string[] {
  return read<string[]>(KEYS.checkins, []);
}

export function addCheckIn(dateISO?: string): void {
  const date = dateISO ?? todayISO();
  const all = getCheckIns();
  if (!all.includes(date)) {
    all.push(date);
    write(KEYS.checkins, all);
  }
}

export function isCheckedInOn(dateISO: string): boolean {
  return getCheckIns().includes(dateISO);
}

export function newId(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}
