"use client";

import { useTheme } from "next-themes";
import { ThemeIcon } from "@/components/icons/nav-icons";

const ORDER = ["system", "light", "dark"] as const;

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const current = (theme ?? "system") as (typeof ORDER)[number];
  const label = current.charAt(0).toUpperCase() + current.slice(1);

  function cycle() {
    const idx = ORDER.indexOf(current);
    setTheme(ORDER[(idx + 1) % ORDER.length]);
  }

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={`Theme: ${label}. Click to change.`}
      title={`Theme: ${label}`}
      className="inline-flex size-8 shrink-0 items-center justify-center gap-2 rounded-full text-muted-foreground transition-all hover:bg-accent hover:text-foreground active:scale-[0.99]"
    >
      <ThemeIcon />
    </button>
  );
}
