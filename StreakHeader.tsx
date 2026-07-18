"use client";

import { StreakStats } from "@/lib/streak";

export default function StreakHeader({ stats }: { stats: StreakStats }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      <div className="bg-surface rounded-2xl p-4 text-center">
        <div className="font-display text-4xl text-brass leading-none tabular">
          {stats.current}
        </div>
        <div className="text-[11px] text-muted mt-1 tracking-wide uppercase">
          Day streak
        </div>
      </div>
      <div className="bg-surface rounded-2xl p-4 text-center">
        <div className="font-display text-4xl text-chalk leading-none tabular">
          {stats.longest}
        </div>
        <div className="text-[11px] text-muted mt-1 tracking-wide uppercase">
          Best streak
        </div>
      </div>
      <div className="bg-surface rounded-2xl p-4 text-center">
        <div className="font-display text-4xl text-teal leading-none tabular">
          {stats.totalDays}
        </div>
        <div className="text-[11px] text-muted mt-1 tracking-wide uppercase">
          Total days
        </div>
      </div>
    </div>
  );
}
