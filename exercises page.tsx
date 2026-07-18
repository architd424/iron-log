"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Plus, Trash2, X } from "lucide-react";
import {
  deleteExercise,
  getExercises,
  newId,
  saveExercise,
} from "@/lib/storage";
import { CATEGORIES, Exercise } from "@/lib/types";

export default function ExercisesPage() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [tutorialUrl, setTutorialUrl] = useState("");

  useEffect(() => {
    setExercises(getExercises());
  }, []);

  function resetForm() {
    setName("");
    setCategory(CATEGORIES[0]);
    setTutorialUrl("");
    setShowForm(false);
  }

  function handleSave() {
    if (!name.trim()) return;
    saveExercise({
      id: newId(),
      name: name.trim(),
      category,
      tutorialUrl: tutorialUrl.trim() || undefined,
    });
    setExercises(getExercises());
    resetForm();
  }

  function handleDelete(id: string) {
    deleteExercise(id);
    setExercises(getExercises());
  }

  const grouped = CATEGORIES.map((cat) => ({
    cat,
    items: exercises.filter((e) => e.category === cat),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <h1 className="font-display text-4xl tracking-wide">Exercises</h1>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="w-10 h-10 rounded-full bg-brass text-ink flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
          aria-label={showForm ? "Close form" : "Add exercise"}
        >
          {showForm ? <X size={20} /> : <Plus size={20} />}
        </button>
      </header>

      {showForm && (
        <div className="bg-surface rounded-2xl p-4 flex flex-col gap-3">
          <div>
            <label className="text-xs uppercase tracking-wide text-muted">
              Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Incline Dumbbell Press"
              className="w-full mt-1 bg-surface2 rounded-lg px-3 py-2.5 text-chalk placeholder:text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
            />
          </div>

          <div>
            <label className="text-xs uppercase tracking-wide text-muted">
              Category
            </label>
            <div className="flex flex-wrap gap-2 mt-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-sm ${
                    category === cat
                      ? "bg-brass text-ink"
                      : "bg-surface2 text-muted"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-wide text-muted">
              Tutorial link (optional)
            </label>
            <input
              value={tutorialUrl}
              onChange={(e) => setTutorialUrl(e.target.value)}
              placeholder="https://..."
              className="w-full mt-1 bg-surface2 rounded-lg px-3 py-2.5 text-chalk placeholder:text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
            />
          </div>

          <button
            onClick={handleSave}
            disabled={!name.trim()}
            className="mt-1 w-full rounded-xl py-3 bg-brass text-ink font-semibold disabled:opacity-40"
          >
            Save exercise
          </button>
        </div>
      )}

      {grouped.length === 0 ? (
        <div className="bg-surface rounded-2xl p-5 text-center text-muted text-sm">
          No exercises yet. Add your first one.
        </div>
      ) : (
        grouped.map(({ cat, items }) => (
          <section key={cat}>
            <h2 className="text-xs uppercase tracking-wide text-muted mb-2">
              {cat}
            </h2>
            <div className="flex flex-col gap-2">
              {items.map((ex) => (
                <div
                  key={ex.id}
                  className="bg-surface rounded-2xl p-4 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">
                      {ex.name}
                    </div>
                    {ex.tutorialUrl && (
                      <a
                        href={ex.tutorialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-teal flex items-center gap-1 mt-0.5"
                      >
                        How to <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                  <button
                    onClick={() => handleDelete(ex.id)}
                    className="text-muted hover:text-danger p-1"
                    aria-label={`Delete ${ex.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
