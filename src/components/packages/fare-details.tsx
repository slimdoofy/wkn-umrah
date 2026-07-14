"use client";

import { useState } from "react";
import { formatDateLabel, formatDuration } from "@/lib/flight-data";
import { FlowHeader } from "@/components/flow-header";
import { AirlineAvatar } from "@/components/packages/airline-avatar";
import { FareRulesSheet } from "@/components/fare-rules-sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ClockIcon,
  InfoIcon,
  ChevronRightIcon,
  LuggageIcon,
  PlaneIcon,
  PlaneTakeoffIcon,
  PlaneLandingIcon,
} from "lucide-react";
import type { Flight } from "@/lib/flight-types";

const CABIN_LABEL: Record<string, string> = {
  economy: "Economy",
  "premium-economy": "Premium Economy",
  business: "Business",
  first: "First Class",
};

function FlightLegCard({
  flight,
  label,
  date,
  onViewFareRules,
}: {
  flight: Flight;
  label: string;
  date: string;
  onViewFareRules: () => void;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <AirlineAvatar name={flight.airline} code={flight.airlineCode} size={32} />
          <div>
            <p className="text-[14px] font-semibold text-foreground">{flight.airline}</p>
            <p className="text-[12px] text-muted-foreground">
              {label} · {formatDateLabel(date, "short")}
            </p>
          </div>
        </div>
        <Badge className="gap-1 border-transparent bg-secondary text-muted-foreground">
          <ClockIcon className="size-3" />
          {formatDuration(flight.durationMinutes + (flight.layoverMinutes ?? 0))}
        </Badge>
      </div>

      <div className="space-y-2">
        {flight.segments.map((segment, i) => (
          <div key={i}>
            {i > 0 && flight.layoverCity && (
              <div className="my-2 flex items-center gap-2 rounded-lg bg-search-from/15 px-3 py-2 text-[12px] font-medium text-foreground">
                <ClockIcon className="size-3.5 text-search-to" />
                Layover in {flight.layoverCity} · {formatDuration(flight.layoverMinutes ?? 0)}
              </div>
            )}
            <div className="flex items-center justify-between text-[13px]">
              <div className="flex items-center gap-2">
                <PlaneTakeoffIcon className="size-3.5 text-primary" />
                <span className="font-display text-base font-bold text-foreground">
                  {segment.departTime}
                </span>
              </div>
              <span className="text-foreground">{segment.from.code}</span>
            </div>
            <p className="pl-5 text-[11px] text-muted-foreground">
              {formatDuration(segment.durationMinutes)}
            </p>
            <div className="flex items-center justify-between text-[13px]">
              <div className="flex items-center gap-2">
                <PlaneLandingIcon className="size-3.5 text-primary" />
                <span className="font-display text-base font-bold text-foreground">
                  {segment.arriveTime}
                </span>
              </div>
              <span className="text-foreground">{segment.to.code}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border pt-3 text-[12px]">
        <div className="flex items-start gap-1.5">
          <LuggageIcon className="mt-0.5 size-3.5 shrink-0 text-primary" />
          <div>
            <p className="font-semibold text-foreground">Baggage</p>
            <p className="text-muted-foreground">{flight.baggage}</p>
            <p className="text-muted-foreground">Extra baggage not available for this flight</p>
          </div>
        </div>
        <div className="flex items-start gap-1.5">
          <PlaneIcon className="mt-0.5 size-3.5 shrink-0 text-primary" />
          <div>
            <p className="font-semibold text-foreground">Airline</p>
            <p className="text-muted-foreground">
              {flight.airline} · {flight.flightNumber} · {CABIN_LABEL[flight.cabinClass]} · Class{" "}
              {flight.classCode}
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onViewFareRules}
        className="mt-3 flex w-full items-center justify-between border-t border-border pt-3 text-[13px] font-semibold text-primary"
      >
        <span className="flex items-center gap-1.5">
          <InfoIcon className="size-4" />
          View fare rules
        </span>
        <ChevronRightIcon className="size-4" />
      </button>
    </div>
  );
}

export function PackageFareDetails({
  outbound,
  returnFlight,
  outboundDate,
  returnDate,
  onBack,
  onContinue,
}: {
  outbound: Flight;
  returnFlight: Flight;
  outboundDate: string;
  returnDate: string;
  onBack: () => void;
  onContinue: () => void;
}) {
  const [fareRulesOpen, setFareRulesOpen] = useState(false);

  return (
    <div>
      <FlowHeader
        title={`${outbound.from.code} ⇄ ${outbound.to.code}`}
        subtitle={`Total ${formatDuration(outbound.durationMinutes)} + ${formatDuration(
          returnFlight.durationMinutes,
        )} · 1 passenger`}
        onBack={onBack}
      />
      <div className="space-y-4 p-4">
        <FlightLegCard
          flight={outbound}
          label="Outbound"
          date={outboundDate}
          onViewFareRules={() => setFareRulesOpen(true)}
        />
        <FlightLegCard
          flight={returnFlight}
          label="Return"
          date={returnDate}
          onViewFareRules={() => setFareRulesOpen(true)}
        />
        <Button onClick={onContinue} className="h-13 w-full rounded-full text-[15px] font-bold">
          Continue
        </Button>
      </div>
      <FareRulesSheet open={fareRulesOpen} onOpenChange={setFareRulesOpen} />
    </div>
  );
}
