"use client";

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCardContainer } from "@/lib/card-container";
import { FARE_RULES_TEXT } from "@/lib/fare-rules";

export function FareRulesSheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const container = useCardContainer();

  return (
    <Drawer open={open} onOpenChange={onOpenChange} container={container ?? undefined}>
      <DrawerContent className="max-h-[85%]">
        <DrawerHeader>
          <DrawerTitle>Fare Rules</DrawerTitle>
        </DrawerHeader>
        <ScrollArea className="max-h-[60vh] px-4 pb-6">
          <p className="whitespace-pre-line text-[13px] leading-relaxed text-muted-foreground">
            {FARE_RULES_TEXT}
          </p>
        </ScrollArea>
      </DrawerContent>
    </Drawer>
  );
}
