"use client";

import { addDays, todayISO } from "@/lib/dates";

export default function Heatmap({ checkins }: { checkins: string[] }) {
  const set = new Set(checkins);
  const today = todayISO();

  // Build 10 weeks x 7 days, ending today, aligned so columns are weeks (Sun-Sat)
  const todayDate = new Date();
  const dayOfWeek = todayDate.getDay(); // 0 = Sun
  const totalCells = 70; // 10 weeks
  const start = addDays(today, -(totalCells - 1 - dayOfWeek) - (6 - dayOfWeek));

  const cells: string[] = [];
  let cursor = start;
  for (let i = 0; i < totalCells; i++) {
    cells.push(cursor);
    cursor = addDays(cursor, 1);
  }

  const weeks: string[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  return (
    <div className="flex gap-[3px] overflow-x-auto py-1">
      {weeks.map((week, wi) => (
        <div key={wi} className="flex flex-col gap-[3px]">
          {week.map((date) => {
            const isFuture = date > today;
            const active = set.has(date);
            return (
              <div
                key={date}
                title={date}
                className={`w-[10px] h-[10px] rounded-[2px] ${
                  isFuture
                    ? "bg-transparent"
                    : active
                    ? "bg-brass"
                    : "bg-surface2"
                }`}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
