import type { ReactNode } from "react";

export function FieldRowGroup({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="divide-y divide-border">{children}</div>
    </div>
  );
}

export function FieldRow({
  label,
  value,
  hint,
  placeholder,
  onClick,
  icon,
}: {
  label: string;
  value?: string;
  hint?: string;
  placeholder: string;
  onClick: () => void;
  icon?: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full flex-col gap-1 px-4 py-3 text-left transition-colors hover:bg-accent/40"
    >
      <span className="flex items-center gap-1 text-[12px] font-medium text-muted-foreground">
        {label}
        {icon}
      </span>
      <p
        className={`font-display truncate text-xl font-bold leading-none ${
          value ? "text-foreground" : "text-muted-foreground"
        }`}
      >
        {value || placeholder}
      </p>
      {hint ? <p className="truncate text-[12px] text-muted-foreground">{hint}</p> : null}
    </button>
  );
}
