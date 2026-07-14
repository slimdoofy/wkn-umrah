"use client";

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { AIRPORTS } from "@/lib/airports";
import { CheckIcon } from "lucide-react";
import { useCardContainer } from "@/lib/card-container";
import type { Airport } from "@/lib/flight-types";

export function AirportPicker({
  open,
  onOpenChange,
  title,
  value,
  onSelect,
  airports = AIRPORTS,
  showSearch = true,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  value?: string;
  onSelect: (code: string) => void;
  airports?: Airport[];
  showSearch?: boolean;
}) {
  const container = useCardContainer();

  return (
    <Drawer open={open} onOpenChange={onOpenChange} container={container ?? undefined}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
        </DrawerHeader>
        <Command className="rounded-none border-t border-border" shouldFilter={true}>
          {showSearch ? <CommandInput placeholder="Search city or airport" /> : null}
          <CommandList className="max-h-[55vh] px-2 pb-4">
            <CommandEmpty>No airports found.</CommandEmpty>
            <CommandGroup>
              {airports.map((airport) => (
                <CommandItem
                  key={airport.code}
                  value={`${airport.city} ${airport.name} ${airport.code} ${airport.country}`}
                  onSelect={() => {
                    onSelect(airport.code);
                    onOpenChange(false);
                  }}
                  className="flex items-center justify-between gap-2 rounded-lg px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-semibold text-foreground">
                      {airport.city}{" "}
                      <span className="font-normal text-muted-foreground">
                        ({airport.code})
                      </span>
                    </p>
                    <p className="truncate text-[12px] text-muted-foreground">
                      {airport.name}, {airport.country}
                    </p>
                  </div>
                  {value === airport.code ? (
                    <CheckIcon className="size-4 shrink-0 text-primary" />
                  ) : null}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </DrawerContent>
    </Drawer>
  );
}
