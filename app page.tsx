"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Circle, ChevronRight } from "lucide-react";
import StreakHeader from "@/components/StreakHeader";
import Heatmap from "@/components/Heatmap";
import { computeStreaks } from "@/lib/streak";
import { addCheckIn, getCheckIns, getSessions } from "@/lib/storage";
import { formatFriendly, todayISO } from "@/lib/dates";
import { WorkoutSession } from "@/lib/types";

export default function HomePage() {
  const [checkins, setCheckins] = useState<string[]>([]);
  const [sessions, setSessions] = useState<WorkoutSession[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setCheckins(getCheckIns());
    setSessions(getSessions());
    setLoaded(true);
  }, []);

  const today = todayISO();
  const checkedInToday = checkins.includes(today);
  const stats = computeStreaks(checkins);

  function handleCheckIn() {
    addCheckIn(today);
    setCheckins(getCheckIns());
  }

  if (!loaded) return null;

  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="text-muted text-sm tracking-wide uppercase">
          {formatFriendly(today)}
        </p>
        <h1 className="font-display text-4xl tracking-wide mt-1">
          Iron Log
        </h1>
      </header>

      <button
        onClick={handleCheckIn}
        disabled={checkedInToday}
        className={`w-full rounded-2xl py-4 flex items-center justify-center gap-2 font-semibold text-base transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brass ${
          checkedInToday
            ? "bg-surface text-teal cursor-default"
            : "bg-brass text-ink active:bg-brass/90"
        }`}
      >
        {checkedInToday ? (
          <>
            <CheckCircle2 size={20} /> Checked in today
          </>
        ) : (
          <>
            <Circle size={20} /> Check in at the gym
          </>
        )}
      </button>

      <StreakHeader stats={stats} />

      <section>
        <h2 className="text-xs uppercase tracking-wide text-muted mb-2">
          Last 10 weeks
        </h2>
        <div className="bg-surface rounded-2xl p-3">
          <Heatmap checkins={checkins} />
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs uppercase tracking-wide text-muted">
            Recent workouts
          </h2>
          <Link
            href="/history"
            className="text-xs text-brass flex items-center gap-0.5"
          >
            See all <ChevronRight size={14} />
          </Link>
        </div>

        {sessions.length === 0 ? (
          <div className="bg-surface rounded-2xl p-5 text-center text-muted text-sm">
            No workouts logged yet.{" "}
            <Link href="/log" className="text-brass">
              Log your first one.
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {sessions.slice(0, 4).map((s) => (
              <Link
                key={s.id}
                href="/history"
                className="bg-surface rounded-2xl p-4 flex items-center justify-between"
              >
                <div>
                  <div className="text-sm font-medium">
                    {formatFriendly(s.date)}
                  </div>
                  <div className="text-xs text-muted mt-0.5">
                    {s.exercises.length} exercise
                    {s.exercises.length === 1 ? "" : "s"} ·{" "}
                    {s.exercises.reduce((n, e) => n + e.sets.length, 0)} sets
                  </div>
                </div>
                <ChevronRight size={18} className="text-muted" />
              </Link>
            ))}
          </div>
        )}
      </section>

      <Link
        href="/log"
        className="w-full rounded-2xl py-4 flex items-center justify-center gap-2 font-semibold text-base border border-surface2 text-chalk active:bg-surface"
      >
        Log a workout
      </Link>
    </div>
  );
}
