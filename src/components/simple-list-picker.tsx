"use client";

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { CheckIcon } from "lucide-react";
import { useCardContainer } from "@/lib/card-container";

export type ListOption = { id: string; label: string; hint?: string };

export function SimpleListPicker({
  open,
  onOpenChange,
  title,
  options,
  value,
  onSelect,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  options: ListOption[];
  value?: string;
  onSelect: (id: string) => void;
}) {
  const container = useCardContainer();

  return (
    <Drawer open={open} onOpenChange={onOpenChange} container={container ?? undefined}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
        </DrawerHeader>
        <div className="space-y-1 px-4 pb-4">
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => {
                onSelect(option.id);
                onOpenChange(false);
              }}
              className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left transition-colors hover:bg-accent/40"
            >
              <div>
                <p className="text-[15px] font-semibold text-foreground">{option.label}</p>
                {option.hint ? (
                  <p className="text-[12px] text-muted-foreground">{option.hint}</p>
                ) : null}
              </div>
              {value === option.id ? <CheckIcon className="size-4 text-primary" /> : null}
            </button>
          ))}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
