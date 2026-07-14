"use client";

import { type ReactNode, useState } from "react";
import { BackgroundPattern } from "@/components/background-pattern";
import { CardContainerContext } from "@/lib/card-container";

export function AppShell({ children }: { children: ReactNode }) {
  const [cardNode, setCardNode] = useState<HTMLDivElement | null>(null);

  return (
    <main className="relative flex min-h-svh items-stretch justify-center bg-background sm:items-center sm:p-4">
      <BackgroundPattern />
      <div
        ref={setCardNode}
        className="relative z-10 flex min-h-svh w-full min-w-0 flex-col overflow-hidden border-border bg-card shadow-[0_24px_48px_-12px_rgba(15,42,56,0.22)] sm:min-h-[520px] sm:max-h-[calc(100svh-2rem)] sm:max-w-[440px] sm:rounded-[28px] sm:border dark:shadow-none"
      >
        <CardContainerContext.Provider value={cardNode}>
          <div className="flex min-h-0 flex-1 flex-col">{children}</div>
        </CardContainerContext.Provider>
      </div>
    </main>
  );
}
