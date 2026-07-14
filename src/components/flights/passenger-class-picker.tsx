"use client";

import { useState } from "react";
import { Drawer, DrawerClose, DrawerContent, DrawerFooter, DrawerTitle } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MinusIcon, PlaneIcon, PlusIcon, XIcon } from "lucide-react";
import { useCardContainer } from "@/lib/card-container";
import type { CabinClass, PassengerCounts } from "@/lib/flight-types";

const CABIN_CLASSES: { id: CabinClass; label: string }[] = [
  { id: "economy", label: "Economy" },
  { id: "premium-economy", label: "Premium Economy" },
  { id: "business", label: "Business" },
  { id: "first", label: "First Class" },
];

function Counter({
  label,
  hint,
  value,
  min,
  onChange,
}: {
  label: string;
  hint: string;
  value: number;
  min: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="text-[15px] font-semibold text-foreground">{label}</p>
        <p className="text-[12px] text-muted-foreground">{hint}</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
          className="inline-flex size-8 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
        >
          <MinusIcon className="size-4" />
        </button>
        <span className="w-4 text-center text-[15px] font-semibold text-foreground">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(value + 1)}
          className="inline-flex size-8 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-accent"
        >
          <PlusIcon className="size-4" />
        </button>
      </div>
    </div>
  );
}

export function PassengerClassPicker({
  open,
  onOpenChange,
  passengers,
  cabinClass,
  onApply,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  passengers: PassengerCounts;
  cabinClass: CabinClass;
  onApply: (passengers: PassengerCounts, cabinClass: CabinClass) => void;
}) {
  const [draft, setDraft] = useState(passengers);
  const [cabin, setCabin] = useState(cabinClass);
  const container = useCardContainer();

  return (
    <Drawer
      open={open}
      onOpenChange={(next) => {
        if (next) {
          setDraft(passengers);
          setCabin(cabinClass);
        }
        onOpenChange(next);
      }}
      container={container ?? undefined}
    >
      <DrawerContent>
        <div className="flex items-center justify-between px-4 pb-2 pt-4">
          <DrawerTitle className="text-base font-bold">Passengers &amp; Class</DrawerTitle>
          <DrawerClose className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
            <XIcon className="size-4" />
          </DrawerClose>
        </div>
        <div className="divide-y divide-border border-t border-border px-4">
          <Counter
            label="Adults"
            hint="Age 12+"
            value={draft.adults}
            min={1}
            onChange={(v) => setDraft((d) => ({ ...d, adults: v }))}
          />
          <Counter
            label="Children"
            hint="Age 2-11"
            value={draft.children}
            min={0}
            onChange={(v) => setDraft((d) => ({ ...d, children: v }))}
          />
          <Counter
            label="Infant"
            hint="Age 0-2"
            value={draft.infants}
            min={0}
            onChange={(v) => setDraft((d) => ({ ...d, infants: v }))}
          />
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-[15px] font-semibold text-foreground">Cabin Class</p>
              <p className="text-[12px] text-muted-foreground">Choose your fare class</p>
            </div>
            <Select value={cabin} onValueChange={(v) => setCabin(v as CabinClass)}>
              <SelectTrigger className="h-9 gap-1.5 rounded-full border-border bg-card px-3">
                <PlaneIcon className="size-3.5 text-primary" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent align="end">
                {CABIN_CLASSES.map((option) => (
                  <SelectItem key={option.id} value={option.id}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DrawerFooter>
          <Button
            onClick={() => {
              onApply(draft, cabin);
              onOpenChange(false);
            }}
            className="h-13 rounded-full text-[15px] font-bold"
          >
            Done
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
