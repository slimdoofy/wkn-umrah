"use client";

import { useState } from "react";
import { useFlightStore } from "@/lib/flight-store";
import { TripTypeToggle } from "@/components/flights/trip-type-toggle";
import { AirportPicker } from "@/components/flights/airport-picker";
import { DatePicker } from "@/components/flights/date-picker";
import { PassengerClassPicker } from "@/components/flights/passenger-class-picker";
import { SwapIcon, ChevronDownIcon } from "@/components/icons/nav-icons";
import { Checkbox } from "@/components/ui/checkbox";

const CABIN_LABEL: Record<string, string> = {
  economy: "Economy",
  "premium-economy": "Premium Economy",
  business: "Business",
  first: "First Class",
};

function formatDateLabel(iso: string | null): string {
  if (!iso) return "Choose";
  return new Date(iso).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function SearchScreen() {
  const search = useFlightStore((s) => s.search);
  const setTripType = useFlightStore((s) => s.setTripType);
  const setFrom = useFlightStore((s) => s.setFrom);
  const setTo = useFlightStore((s) => s.setTo);
  const setDate = useFlightStore((s) => s.setDate);
  const swapLeg = useFlightStore((s) => s.swapLeg);
  const setPassengers = useFlightStore((s) => s.setPassengers);
  const setCabinClass = useFlightStore((s) => s.setCabinClass);
  const toggleFlexibleDates = useFlightStore((s) => s.toggleFlexibleDates);

  const [pickerOpen, setPickerOpen] = useState<null | "from" | "to" | "date" | "passengers">(
    null,
  );

  const leg = search.legs[0];
  const totalPassengers = search.passengers.adults + search.passengers.children + search.passengers.infants;

  return (
    <div className="space-y-4 p-4">
      <TripTypeToggle value={search.tripType} onChange={setTripType} />

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="relative divide-y divide-border">
          <button
            type="button"
            onClick={() => setPickerOpen("from")}
            className="flex w-full flex-col gap-1 px-4 py-3 pr-16 text-left transition-colors hover:bg-accent/40"
          >
            <span className="flex items-center gap-1 text-[12px] font-medium text-muted-foreground">
              From
            </span>
            <p className="font-display truncate text-xl font-bold leading-none text-foreground">
              {leg.from.city}
            </p>
            <p className="truncate text-[12px] text-muted-foreground">
              {leg.from.code}, {leg.from.name}
            </p>
          </button>
          <button
            type="button"
            onClick={() => setPickerOpen("to")}
            className="flex w-full flex-col gap-1 px-4 py-3 pr-16 text-left transition-colors hover:bg-accent/40"
          >
            <span className="flex items-center gap-1 text-[12px] font-medium text-muted-foreground">
              To
            </span>
            <p
              className={`font-display truncate text-xl font-bold leading-none ${
                leg.to ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              {leg.to ? leg.to.city : "Select"}
            </p>
            <p className="truncate text-[12px] text-muted-foreground">
              {leg.to ? `${leg.to.code}, ${leg.to.name}` : "Select destination"}
            </p>
          </button>
          <button
            type="button"
            aria-label="Swap airports"
            onClick={() => swapLeg(0)}
            className="absolute right-4 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-primary shadow-md transition-transform duration-200 hover:rotate-180"
          >
            <SwapIcon />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setPickerOpen("date")}
          className="flex w-full flex-col gap-1 border-t border-border px-4 py-3 text-left transition-colors hover:bg-accent/40"
        >
          <span className="flex items-center gap-1 text-[12px] font-medium text-muted-foreground">
            Departure <ChevronDownIcon />
          </span>
          <p
            className={`font-display truncate text-xl font-bold leading-none ${
              leg.date ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            {formatDateLabel(leg.date)}
          </p>
          <p className="truncate text-[12px] text-muted-foreground">
            {leg.date ? "Departure date" : "Select date"}
          </p>
        </button>

        <button
          type="button"
          onClick={() => setPickerOpen("passengers")}
          className="flex w-full flex-col gap-1 border-t border-border px-4 py-3 text-left transition-colors hover:bg-accent/40"
        >
          <span className="flex items-center gap-1 text-[12px] font-medium text-muted-foreground">
            Passenger <ChevronDownIcon />
          </span>
          <p className="font-display text-xl font-bold leading-none text-foreground">
            {totalPassengers}{" "}
            <span className="text-[15px] font-semibold text-muted-foreground">
              {totalPassengers === 1 ? "Passenger" : "Passengers"}
            </span>
          </p>
          <p className="truncate text-[12px] text-muted-foreground">
            {CABIN_LABEL[search.cabinClass]}
          </p>
        </button>
      </div>

      <div
        role="button"
        tabIndex={0}
        onClick={toggleFlexibleDates}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") toggleFlexibleDates();
        }}
        className="flex cursor-pointer items-center gap-2 text-[13px] text-muted-foreground"
      >
        <Checkbox checked={search.flexibleDates} className="pointer-events-none" />
        My dates are flexible{" "}
        <span className="font-medium text-foreground">(+/- 3 days)</span>
      </div>

      <AirportPicker
        open={pickerOpen === "from"}
        onOpenChange={(o) => setPickerOpen(o ? "from" : null)}
        title="Flying From"
        value={leg.from.code}
        onSelect={(code) => setFrom(0, code)}
      />
      <AirportPicker
        open={pickerOpen === "to"}
        onOpenChange={(o) => setPickerOpen(o ? "to" : null)}
        title="Flying To"
        value={leg.to?.code}
        onSelect={(code) => setTo(0, code)}
      />
      <DatePicker
        open={pickerOpen === "date"}
        onOpenChange={(o) => setPickerOpen(o ? "date" : null)}
        title="Choose a departure date"
        value={leg.date ?? undefined}
        onSelect={(date) => setDate(0, date)}
      />
      <PassengerClassPicker
        open={pickerOpen === "passengers"}
        onOpenChange={(o) => setPickerOpen(o ? "passengers" : null)}
        passengers={search.passengers}
        cabinClass={search.cabinClass}
        onApply={(passengers, cabinClass) => {
          setPassengers(passengers);
          setCabinClass(cabinClass);
        }}
      />
    </div>
  );
}
