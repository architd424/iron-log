export type Unit = "lb" | "kg";

export interface SetEntry {
  id: string;
  weight: number;
  reps: number;
  unit: Unit;
}

export interface WorkoutExercise {
  exerciseId: string;
  exerciseName: string;
  sets: SetEntry[];
}

export interface WorkoutSession {
  id: string;
  date: string; // yyyy-mm-dd
  exercises: WorkoutExercise[];
  notes?: string;
  createdAt: string; // ISO timestamp
}

export interface Exercise {
  id: string;
  name: string;
  category: string;
  tutorialUrl?: string;
}

export const CATEGORIES = [
  "Chest",
  "Back",
  "Legs",
  "Shoulders",
  "Arms",
  "Core",
  "Cardio",
  "Other",
] as const;
