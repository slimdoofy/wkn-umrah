import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

export function FlowHeader({
  title,
  subtitle,
  onBack,
  right,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  onBack: () => void;
  right?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-2 border-b border-border px-4 pb-3 pt-4">
      <div className="flex items-start gap-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center text-foreground transition-colors hover:text-primary"
        >
          <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor">
            <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
          </svg>
        </button>
        <div className="min-w-0">
          <p className="font-display truncate text-base font-bold leading-tight text-foreground">
            {title}
          </p>
          {subtitle ? (
            <p className="truncate text-[12px] text-muted-foreground">{subtitle}</p>
          ) : null}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1">{right ?? <ThemeToggle />}</div>
    </div>
  );
}
