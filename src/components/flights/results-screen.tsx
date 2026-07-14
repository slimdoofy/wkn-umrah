"use client";

import { useMemo, useState } from "react";
import { formatDuration, formatNaira } from "@/lib/flight-data";
import { Badge } from "@/components/ui/badge";
import { BackLink } from "@/components/back-link";
import type { Airport, Flight } from "@/lib/flight-types";

type SortKey = "price" | "duration";

function FlightCard({ flight, onSelect }: { flight: Flight; onSelect: () => void }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="flex w-full flex-col gap-3 rounded-2xl border border-border bg-card p-4 text-left shadow-sm transition-colors hover:bg-accent/30"
    >
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-semibold text-foreground">{flight.airline}</span>
        <div className="flex gap-1">
          {flight.tags.includes("cheapest") && (
            <Badge className="bg-success-soft text-success border-transparent">
              Cheapest
            </Badge>
          )}
          {flight.tags.includes("fastest") && (
            <Badge className="bg-accent text-accent-foreground border-transparent">
              Fastest
            </Badge>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div>
          <p className="font-display text-lg font-bold leading-none text-foreground">
            {flight.departTime}
          </p>
          <p className="mt-1 text-[12px] text-muted-foreground">{flight.from.code}</p>
        </div>
        <div className="flex flex-1 flex-col items-center px-2">
          <span className="text-[11px] text-muted-foreground">
            {formatDuration(flight.durationMinutes)}
          </span>
          <div className="my-1 h-px w-full bg-border" />
          <span className="text-[11px] text-muted-foreground">
            {flight.stops === 0 ? "Direct" : `${flight.stops} stop${flight.stops > 1 ? "s" : ""}`}
          </span>
        </div>
        <div className="text-right">
          <p className="font-display text-lg font-bold leading-none text-foreground">
            {flight.arriveTime}
          </p>
          <p className="mt-1 text-[12px] text-muted-foreground">{flight.to.code}</p>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-border pt-3">
        <span className="text-[12px] text-muted-foreground">{flight.flightNumber}</span>
        <span className="font-display text-base font-bold text-primary">
          {formatNaira(flight.price)}
        </span>
      </div>
    </button>
  );
}

export function ResultsScreen({
  flights,
  from,
  to,
  onBack,
  onSelectFlight,
  backLabel = "Back to search",
}: {
  flights: Flight[];
  from: Airport;
  to: Airport;
  onBack: () => void;
  onSelectFlight: (flight: Flight) => void;
  backLabel?: string;
}) {
  const [sortKey, setSortKey] = useState<SortKey>("price");
  const [airlineFilter, setAirlineFilter] = useState<string | null>(null);
  const [directOnly, setDirectOnly] = useState(false);

  const airlines = useMemo(
    () => Array.from(new Set(flights.map((f) => f.airline))),
    [flights],
  );

  const filtered = useMemo(() => {
    let list = flights;
    if (airlineFilter) list = list.filter((f) => f.airline === airlineFilter);
    if (directOnly) list = list.filter((f) => f.stops === 0);
    return [...list].sort((a, b) =>
      sortKey === "price" ? a.price - b.price : a.durationMinutes - b.durationMinutes,
    );
  }, [flights, airlineFilter, directOnly, sortKey]);

  return (
    <>
      <BackLink label={backLabel} onClick={onBack} />
      <div className="space-y-4 p-4">
        <div className="rounded-xl border border-border bg-accent/40 px-3 py-2 text-[12px] text-foreground">
          {from.city} ({from.code}) → {to.city} ({to.code})
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setDirectOnly((v) => !v)}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
              directOnly
                ? "border-primary bg-accent text-accent-foreground"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            Direct only
          </button>
          <button
            type="button"
            onClick={() => setSortKey("price")}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
              sortKey === "price"
                ? "border-primary bg-accent text-accent-foreground"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            Cheapest
          </button>
          <button
            type="button"
            onClick={() => setSortKey("duration")}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
              sortKey === "duration"
                ? "border-primary bg-accent text-accent-foreground"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            Fastest
          </button>
          {airlines.map((airline) => (
            <button
              key={airline}
              type="button"
              onClick={() => setAirlineFilter((a) => (a === airline ? null : airline))}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                airlineFilter === airline
                  ? "border-primary bg-accent text-accent-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {airline}
            </button>
          ))}
        </div>

        <p className="text-[12px] font-medium text-muted-foreground">
          Best Deals by Airline · {filtered.length} flight{filtered.length === 1 ? "" : "s"}
        </p>

        <div className="space-y-3 pb-2">
          {filtered.map((flight) => (
            <FlightCard key={flight.id} flight={flight} onSelect={() => onSelectFlight(flight)} />
          ))}
          {filtered.length === 0 && (
            <p className="py-10 text-center text-[13px] text-muted-foreground">
              No flights match these filters.
            </p>
          )}
        </div>
      </div>
    </>
  );
}
