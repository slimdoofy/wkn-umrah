"use client";

import { useMemo, useState } from "react";
import { formatDateLabel, formatNaira } from "@/lib/flight-data";
import { FlowHeader } from "@/components/flow-header";
import { AirlineAvatar } from "@/components/packages/airline-avatar";
import { FlightRouteVisual } from "@/components/packages/flight-route-visual";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { BanIcon, CalendarDaysIcon, ChevronDownIcon, SlidersHorizontalIcon } from "lucide-react";
import type { Flight } from "@/lib/flight-types";
import type { PackageSearchParams } from "@/lib/package-store";

const CABIN_LABEL: Record<string, string> = {
  economy: "Economy",
  "premium-economy": "Premium Economy",
  business: "Business",
  first: "First Class",
};

function downPayment(price: number): number {
  return Math.round((price * 0.3) / 500) * 500;
}

function FlightCard({ flight, onSelect }: { flight: Flight; onSelect: () => void }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <AirlineAvatar name={flight.airline} code={flight.airlineCode} size={32} />
          <div>
            <p className="text-[14px] font-semibold text-foreground">{flight.airline}</p>
            <Badge
              className={`mt-0.5 border-transparent text-[11px] ${
                flight.stops === 0 ? "bg-success-soft text-success" : "bg-secondary text-muted-foreground"
              }`}
            >
              {flight.stops === 0 ? "Direct" : `${flight.stops} stop${flight.stops > 1 ? "s" : ""}`}
            </Badge>
          </div>
        </div>
        <Badge
          className={`gap-1 border-transparent text-[11px] ${
            flight.refundable ? "bg-success-soft text-success" : "bg-destructive-soft text-destructive"
          }`}
        >
          {!flight.refundable && <BanIcon className="size-3" />}
          {flight.refundable ? "Refundable" : "Non-refundable"}
        </Badge>
      </div>

      <FlightRouteVisual
        departTime={flight.departTime}
        arriveTime={flight.arriveTime}
        fromCode={flight.from.code}
        toCode={flight.to.code}
        durationMinutes={flight.durationMinutes}
        stops={flight.stops}
      />

      <div className="mt-3 flex items-end justify-between border-t border-border pt-3">
        <div>
          <p className="text-[11px] font-medium tracking-wide text-muted-foreground">PER PASSENGER</p>
          <p className="font-display text-lg font-bold text-foreground">{formatNaira(flight.price)}</p>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toast(`Pay Small Small: ${formatNaira(downPayment(flight.price))} down payment today`);
            }}
            className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-pss"
          >
            <span className="rounded bg-pss-soft px-1 py-0.5 text-[9px] font-bold text-pss-strong">PAY</span>
            Pay {formatNaira(downPayment(flight.price))} now
          </button>
        </div>
        <button
          type="button"
          onClick={onSelect}
          className="flex items-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-[13px] font-bold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
        >
          Book now
          <svg width="14" height="14" viewBox="0 0 256 256" fill="currentColor">
            <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export function PackageFlightResults({
  params,
  flights,
  onSelect,
  onBack,
}: {
  params: PackageSearchParams;
  flights: Flight[];
  onSelect: (flight: Flight) => void;
  onBack: () => void;
}) {
  const [showFilters, setShowFilters] = useState(false);
  const [directOnly, setDirectOnly] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const totalPax = params.passengers.adults + params.passengers.children + params.passengers.infants;

  const filtered = useMemo(
    () => (directOnly ? flights.filter((f) => f.stops === 0) : flights),
    [flights, directOnly],
  );

  const groups = useMemo(() => {
    const byAirline = new Map<string, Flight[]>();
    for (const flight of filtered) {
      const list = byAirline.get(flight.airline) ?? [];
      list.push(flight);
      byAirline.set(flight.airline, list);
    }
    return Array.from(byAirline.entries())
      .map(([airline, list]) => ({ airline, flights: list.sort((a, b) => a.price - b.price) }))
      .sort((a, b) => a.flights[0].price - b.flights[0].price);
  }, [filtered]);

  const bestDeals = useMemo(() => groups.slice(0, 3).map((g) => g.flights[0]), [groups]);

  return (
    <div>
      <FlowHeader
        title={`${params.from.code} → ${params.to.code}`}
        subtitle={`${formatDateLabel(params.date, "short")} · ${totalPax} pax · ${CABIN_LABEL[params.cabinClass]}`}
        onBack={onBack}
      />
      <div className="space-y-4 p-4">
        <Badge className="border-transparent bg-accent text-accent-foreground">Outbound</Badge>

        <div className="flex items-center justify-between">
          <p className="text-[14px] font-bold text-foreground">{filtered.length} flights</p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => toast("Fare calendar coming soon")}
              className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-[12px] font-semibold text-foreground transition-colors hover:bg-accent/40"
            >
              <CalendarDaysIcon className="size-3.5" />
              Fare Calendar
            </button>
            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                showFilters
                  ? "border-primary bg-accent text-accent-foreground"
                  : "border-border text-foreground hover:bg-accent/40"
              }`}
            >
              <SlidersHorizontalIcon className="size-3.5" />
              Filters
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="flex gap-2 rounded-xl border border-border bg-accent/20 p-2">
            <button
              type="button"
              onClick={() => setDirectOnly((v) => !v)}
              className={`rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                directOnly
                  ? "border-primary bg-accent text-accent-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              Direct only
            </button>
          </div>
        )}

        <div>
          <p className="text-[15px] font-bold text-foreground">Best Deals by Airline</p>
          <p className="mb-2 text-[12px] text-muted-foreground">
            {params.from.code} → {params.to.code} · Cheapest fares at a glance
          </p>
          <div className="space-y-2">
            {bestDeals.map((flight) => (
              <button
                key={flight.id}
                type="button"
                onClick={() => onSelect(flight)}
                className="flex w-full items-center gap-3 rounded-xl border border-border bg-card p-3 text-left shadow-sm transition-colors hover:bg-accent/20"
              >
                <AirlineAvatar name={flight.airline} code={flight.airlineCode} size={36} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-semibold text-foreground">{flight.airline}</p>
                  <p className="text-[12px] text-muted-foreground">
                    {flight.stops === 0 ? "Non stop" : `${flight.stops} stop${flight.stops > 1 ? "s" : ""}`}
                  </p>
                </div>
                <span className="font-display text-[15px] font-bold text-primary">
                  {formatNaira(flight.price)}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-[13px] font-semibold text-muted-foreground">All flights</p>
          {groups.map((group) => {
            const [main, ...rest] = group.flights;
            const isExpanded = expanded[group.airline];
            return (
              <div key={group.airline} className="space-y-0">
                <FlightCard flight={main} onSelect={() => onSelect(main)} />
                {rest.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      setExpanded((e) => ({ ...e, [group.airline]: !e[group.airline] }))
                    }
                    className="flex w-full items-center justify-center gap-1 rounded-b-xl bg-accent/30 py-2 text-[12px] font-semibold text-primary"
                  >
                    {isExpanded ? "Show fewer" : `+${rest.length} more ${group.airline} flight${rest.length > 1 ? "s" : ""}`}
                    <ChevronDownIcon
                      className={`size-3.5 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                    />
                  </button>
                )}
                {isExpanded && (
                  <div className="mt-3 space-y-3">
                    {rest.map((flight) => (
                      <FlightCard key={flight.id} flight={flight} onSelect={() => onSelect(flight)} />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
