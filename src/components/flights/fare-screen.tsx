"use client";

import { useFlightStore } from "@/lib/flight-store";
import { formatDuration, formatNaira } from "@/lib/flight-data";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { BackLink } from "@/components/back-link";

const CABIN_LABEL: Record<string, string> = {
  economy: "Economy",
  "premium-economy": "Premium Economy",
  business: "Business",
  first: "First Class",
};

export function FareScreen() {
  const flight = useFlightStore((s) => s.selectedFlight);
  const confirmFare = useFlightStore((s) => s.confirmFare);
  const goBack = useFlightStore((s) => s.goBack);

  if (!flight) return null;

  return (
    <>
      <BackLink label="Back to results" onClick={goBack} />
      <div className="space-y-4 p-4">
        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <p className="text-[13px] font-semibold text-foreground">{flight.airline}</p>
          <p className="mb-3 text-[12px] text-muted-foreground">{flight.flightNumber}</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-display text-xl font-bold leading-none text-foreground">
                {flight.departTime}
              </p>
              <p className="mt-1 text-[12px] text-muted-foreground">
                {flight.from.city} ({flight.from.code})
              </p>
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
              <p className="font-display text-xl font-bold leading-none text-foreground">
                {flight.arriveTime}
              </p>
              <p className="mt-1 text-[12px] text-muted-foreground">
                {flight.to.city} ({flight.to.code})
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <p className="mb-3 text-[14px] font-semibold text-foreground">Flight Fare Summary</p>
          <div className="space-y-2 text-[13px]">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Fare type</span>
              <span className="font-medium text-foreground">{CABIN_LABEL[flight.cabinClass]}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Base fare</span>
              <span className="font-medium text-foreground">
                {formatNaira(Math.round(flight.price * 0.82))}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Taxes &amp; fees</span>
              <span className="font-medium text-foreground">
                {formatNaira(flight.price - Math.round(flight.price * 0.82))}
              </span>
            </div>
            <Separator />
            <div className="flex justify-between text-[15px] font-bold text-foreground">
              <span>Total</span>
              <span>{formatNaira(flight.price)}</span>
            </div>
            <p className="pt-1 text-[11px] text-muted-foreground">All taxes &amp; fees included.</p>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <p className="mb-2 text-[14px] font-semibold text-foreground">Fare Rules</p>
          <ul className="space-y-1.5 text-[12px] text-muted-foreground">
            <li>Checked bag included per fare class.</li>
            <li>Date change fee applies; extra baggage fee not included.</li>
            <li>Full refund if the airline is liquidated before departure.</li>
          </ul>
        </div>

        <Button onClick={confirmFare} className="h-13 w-full rounded-full text-[15px] font-bold">
          Continue
        </Button>
      </div>
    </>
  );
}
