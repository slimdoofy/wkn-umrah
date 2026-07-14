"use client";

import { useState } from "react";
import {
  Drawer,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { MinusIcon, PlusIcon } from "lucide-react";
import { useCardContainer } from "@/lib/card-container";

export type CountField = { key: string; label: string; hint: string; min: number };

export function CountPicker({
  open,
  onOpenChange,
  title,
  fields,
  values,
  onApply,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  fields: CountField[];
  values: Record<string, number>;
  onApply: (values: Record<string, number>) => void;
}) {
  const [draft, setDraft] = useState(values);
  const container = useCardContainer();

  return (
    <Drawer
      open={open}
      onOpenChange={(next) => {
        if (next) setDraft(values);
        onOpenChange(next);
      }}
      container={container ?? undefined}
    >
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
        </DrawerHeader>
        <div className="divide-y divide-border px-4">
          {fields.map((field) => {
            const value = draft[field.key] ?? field.min;
            return (
              <div key={field.key} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-[15px] font-semibold text-foreground">{field.label}</p>
                  <p className="text-[12px] text-muted-foreground">{field.hint}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={value <= field.min}
                    onClick={() =>
                      setDraft((d) => ({ ...d, [field.key]: Math.max(field.min, value - 1) }))
                    }
                    className="inline-flex size-8 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <MinusIcon className="size-4" />
                  </button>
                  <span className="w-4 text-center text-[15px] font-semibold text-foreground">
                    {value}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDraft((d) => ({ ...d, [field.key]: value + 1 }))}
                    className="inline-flex size-8 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-accent"
                  >
                    <PlusIcon className="size-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <DrawerFooter>
          <Button
            onClick={() => {
              onApply(draft);
              onOpenChange(false);
            }}
            className="h-12 rounded-full text-[15px] font-bold"
          >
            Apply
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
