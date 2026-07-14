"use client";

import {
  Drawer,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useCardContainer } from "@/lib/card-container";

export function DatePicker({
  open,
  onOpenChange,
  title,
  value,
  onSelect,
  minDate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  value?: string;
  onSelect: (isoDate: string) => void;
  minDate?: string;
}) {
  const [date, setDate] = useState<Date | undefined>(
    value ? new Date(value) : undefined,
  );
  const container = useCardContainer();

  return (
    <Drawer open={open} onOpenChange={onOpenChange} container={container ?? undefined}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
        </DrawerHeader>
        <div className="flex justify-center px-2 pb-2">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            disabled={{ before: minDate ? new Date(minDate) : new Date() }}
            autoFocus
          />
        </div>
        <DrawerFooter>
          <Button
            disabled={!date}
            onClick={() => {
              if (!date) return;
              onSelect(date.toISOString().slice(0, 10));
              onOpenChange(false);
            }}
            className="h-12 rounded-full text-[15px] font-bold"
          >
            Confirm date
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
