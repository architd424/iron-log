"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ExternalLink, Plus, Trash2 } from "lucide-react";
import { getExercises, newId, saveSession } from "@/lib/storage";
import { todayISO } from "@/lib/dates";
import { Exercise, SetEntry, Unit, WorkoutExercise } from "@/lib/types";

export default function LogPage() {
  const router = useRouter();
  const [library, setLibrary] = useState<Exercise[]>([]);
  const [date, setDate] = useState(todayISO());
  const [blocks, setBlocks] = useState<WorkoutExercise[]>([]);
  const [picking, setPicking] = useState(false);

  useEffect(() => {
    setLibrary(getExercises());
  }, []);

  function addExercise(ex: Exercise) {
    setBlocks((prev) => [
      ...prev,
      { exerciseId: ex.id, exerciseName: ex.name, sets: [] },
    ]);
    setPicking(false);
  }

  function removeBlock(idx: number) {
    setBlocks((prev) => prev.filter((_, i) => i !== idx));
  }

  function addSet(blockIdx: number) {
    setBlocks((prev) =>
      prev.map((b, i) => {
        if (i !== blockIdx) return b;
        const last = b.sets[b.sets.length - 1];
        const newSet: SetEntry = {
          id: newId(),
          weight: last?.weight ?? 0,
          reps: last?.reps ?? 0,
          unit: last?.unit ?? "lb",
        };
        return { ...b, sets: [...b.sets, newSet] };
      })
    );
  }

  function updateSet(
    blockIdx: number,
    setId: string,
    patch: Partial<SetEntry>
  ) {
    setBlocks((prev) =>
      prev.map((b, i) => {
        if (i !== blockIdx) return b;
        return {
          ...b,
          sets: b.sets.map((s) => (s.id === setId ? { ...s, ...patch } : s)),
        };
      })
    );
  }

  function removeSet(blockIdx: number, setId: string) {
    setBlocks((prev) =>
      prev.map((b, i) => {
        if (i !== blockIdx) return b;
        return { ...b, sets: b.sets.filter((s) => s.id !== setId) };
      })
    );
  }

  function handleSave() {
    const nonEmpty = blocks.filter((b) => b.sets.length > 0);
    if (nonEmpty.length === 0) return;
    saveSession({
      id: newId(),
      date,
      exercises: nonEmpty,
      createdAt: new Date().toISOString(),
    });
    router.push("/history");
  }

  const canSave = blocks.some((b) => b.sets.length > 0);
  const tutorialFor = (id: string) =>
    library.find((e) => e.id === id)?.tutorialUrl;

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-display text-4xl tracking-wide">Log workout</h1>
      </header>

      <div>
        <label className="text-xs uppercase tracking-wide text-muted">
          Date
        </label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full mt-1 bg-surface rounded-lg px-3 py-2.5 text-chalk focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
        />
      </div>

      <div className="flex flex-col gap-4">
        {blocks.map((block, bi) => {
          const url = tutorialFor(block.exerciseId);
          return (
            <div key={bi} className="bg-surface rounded-2xl p-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-medium">{block.exerciseName}</div>
                  {url && (
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-teal flex items-center gap-1 mt-0.5"
                    >
                      How to <ExternalLink size={12} />
                    </a>
                  )}
                </div>
                <button
                  onClick={() => removeBlock(bi)}
                  className="text-muted hover:text-danger p-1"
                  aria-label={`Remove ${block.exerciseName}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {block.sets.length > 0 && (
                <div className="mt-3 flex flex-col gap-2">
                  <div className="grid grid-cols-[1.5rem_1fr_1fr_auto_auto] gap-2 text-[11px] text-muted uppercase tracking-wide px-1">
                    <span>#</span>
                    <span>Weight</span>
                    <span>Reps</span>
                    <span>Unit</span>
                    <span></span>
                  </div>
                  {block.sets.map((set, si) => (
                    <div
                      key={set.id}
                      className="grid grid-cols-[1.5rem_1fr_1fr_auto_auto] gap-2 items-center"
                    >
                      <span className="text-sm text-muted tabular">
                        {si + 1}
                      </span>
                      <input
                        type="number"
                        inputMode="decimal"
                        value={set.weight || ""}
                        onChange={(e) =>
                          updateSet(bi, set.id, {
                            weight: Number(e.target.value),
                          })
                        }
                        className="bg-surface2 rounded-lg px-2 py-2 text-chalk font-mono tabular text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                      />
                      <input
                        type="number"
                        inputMode="numeric"
                        value={set.reps || ""}
                        onChange={(e) =>
                          updateSet(bi, set.id, {
                            reps: Number(e.target.value),
                          })
                        }
                        className="bg-surface2 rounded-lg px-2 py-2 text-chalk font-mono tabular text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                      />
                      <button
                        onClick={() =>
                          updateSet(bi, set.id, {
                            unit: (set.unit === "lb" ? "kg" : "lb") as Unit,
                          })
                        }
                        className="bg-surface2 rounded-lg px-2 py-2 text-xs text-muted"
                      >
                        {set.unit}
                      </button>
                      <button
                        onClick={() => removeSet(bi, set.id)}
                        className="text-muted hover:text-danger p-1"
                        aria-label="Remove set"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={() => addSet(bi)}
                className="mt-3 w-full rounded-lg py-2 text-sm border border-surface2 text-chalk flex items-center justify-center gap-1"
              >
                <Plus size={14} /> Add set
              </button>
            </div>
          );
        })}
      </div>

      {picking ? (
        <div className="bg-surface rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs uppercase tracking-wide text-muted">
              Choose exercise
            </span>
            <button
              onClick={() => setPicking(false)}
              className="text-xs text-muted"
            >
              Cancel
            </button>
          </div>
          <div className="flex flex-col gap-1 max-h-64 overflow-y-auto">
            {library.map((ex) => (
              <button
                key={ex.id}
                onClick={() => addExercise(ex)}
                className="text-left px-3 py-2.5 rounded-lg hover:bg-surface2 flex items-center justify-between"
              >
                <span className="text-sm">{ex.name}</span>
                <span className="text-xs text-muted">{ex.category}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <button
          onClick={() => setPicking(true)}
          className="w-full rounded-2xl py-3.5 border border-surface2 text-chalk flex items-center justify-center gap-2"
        >
          <Plus size={18} /> Add exercise
        </button>
      )}

      <button
        onClick={handleSave}
        disabled={!canSave}
        className="w-full rounded-2xl py-4 bg-brass text-ink font-semibold disabled:opacity-30"
      >
        Save workout
      </button>
    </div>
  );
}
