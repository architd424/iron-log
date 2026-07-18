"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Dumbbell, ListPlus, History } from "lucide-react";

const TABS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/log", label: "Log", icon: ListPlus },
  { href: "/exercises", label: "Exercises", icon: Dumbbell },
  { href: "/history", label: "History", icon: History },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t border-surface2 bg-ink/95 backdrop-blur">
      <div className="mx-auto max-w-md flex">
        {TABS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className="flex-1 flex flex-col items-center gap-1 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass rounded-md"
            >
              <Icon
                size={22}
                strokeWidth={2}
                className={active ? "text-brass" : "text-muted"}
              />
              <span
                className={`text-[11px] tracking-wide ${
                  active ? "text-brass" : "text-muted"
                }`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
