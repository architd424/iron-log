"use client";

import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import { deleteSession, getSessions } from "@/lib/storage";
import { formatFriendly } from "@/lib/dates";
import { WorkoutSession } from "@/lib/types";

export default function HistoryPage() {
  const [sessions, setSessions] = useState<WorkoutSession[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    setSessions(getSessions());
  }, []);

  function handleDelete(id: string) {
    deleteSession(id);
    setSessions(getSessions());
  }

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-display text-4xl tracking-wide">History</h1>
      </header>

      {sessions.length === 0 ? (
        <div className="bg-surface rounded-2xl p-5 text-center text-muted text-sm">
          No workouts logged yet.
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {sessions.map((s) => {
            const open = openId === s.id;
            const totalSets = s.exercises.reduce(
              (n, e) => n + e.sets.length,
              0
            );
            return (
              <div key={s.id} className="bg-surface rounded-2xl p-4">
                <button
                  onClick={() => setOpenId(open ? null : s.id)}
                  className="w-full flex items-center justify-between text-left"
                >
                  <div>
                    <div className="text-sm font-medium">
                      {formatFriendly(s.date)}
                    </div>
                    <div className="text-xs text-muted mt-0.5">
                      {s.exercises.length} exercise
                      {s.exercises.length === 1 ? "" : "s"} · {totalSets} sets
                    </div>
                  </div>
                  {open ? (
                    <ChevronUp size={18} className="text-muted" />
                  ) : (
                    <ChevronDown size={18} className="text-muted" />
                  )}
                </button>

                {open && (
                  <div className="mt-3 flex flex-col gap-3 border-t border-surface2 pt-3">
                    {s.exercises.map((ex, i) => (
                      <div key={i}>
                        <div className="text-sm font-medium mb-1">
                          {ex.exerciseName}
                        </div>
                        <div className="flex flex-col gap-1">
                          {ex.sets.map((set, si) => (
                            <div
                              key={set.id}
                              className="text-xs text-muted font-mono tabular flex gap-3"
                            >
                              <span className="w-4">{si + 1}</span>
                              <span>
                                {set.weight} {set.unit} × {set.reps} reps
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                    <button
                      onClick={() => handleDelete(s.id)}
                      className="mt-1 self-start text-xs text-danger flex items-center gap-1"
                    >
                      <Trash2 size={13} /> Delete workout
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
