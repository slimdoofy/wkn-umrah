"use client";

import { useState } from "react";
import { FlowHeader } from "@/components/flow-header";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FareRulesSheet } from "@/components/fare-rules-sheet";
import { formatDateLabel, formatNaira, nightsBetween } from "@/lib/flight-data";
import { computePackageTotal } from "@/lib/package-pricing";
import { BuildingIcon, ChevronRightIcon, InfoIcon, PencilIcon, PlaneIcon } from "lucide-react";
import type { Flight, Hotel, RoomOption, Traveller } from "@/lib/flight-types";

export function PackageReviewConfirm({
  outboundFlight,
  returnFlight,
  outboundDate,
  returnDate,
  hotel,
  room,
  travellers,
  selectedAddonIds,
  onBack,
  onCancel,
  onEditTraveller,
  onContinue,
}: {
  outboundFlight: Flight;
  returnFlight: Flight;
  outboundDate: string;
  returnDate: string;
  hotel: Hotel;
  room: RoomOption;
  travellers: Traveller[];
  selectedAddonIds: string[];
  onBack: () => void;
  onCancel: () => void;
  onEditTraveller: (index: number) => void;
  onContinue: () => void;
}) {
  const [fareRulesOpen, setFareRulesOpen] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const nights = nightsBetween(outboundDate, returnDate);

  const { flightTotal, hotelTotal, grandTotal } = computePackageTotal({
    outboundFlight,
    returnFlight,
    selectedRoom: room,
    nights,
    selectedAddonIds,
    totalPassengers: travellers.length,
  });

  return (
    <div>
      <FlowHeader
        title="Review & confirm"
        subtitle="Check your travellers and accept the fare rules."
        onBack={onBack}
      />
      <div className="space-y-4 p-4">
        <div className="rounded-2xl border border-border bg-secondary/60 p-4">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-muted-foreground">
            <BuildingIcon className="size-3.5" />
            YOUR STAY
          </p>
          <p className="mt-1 text-[14px] font-bold text-foreground">{hotel.name}</p>
          <p className="text-[12px] text-muted-foreground">
            {hotel.city} · {room.name}
          </p>
          <p className="text-[12px] text-muted-foreground">
            {formatDateLabel(outboundDate, "short")} → {formatDateLabel(returnDate, "short")} · {nights}{" "}
            night{nights > 1 ? "s" : ""}
          </p>
          <div className="my-3 border-t border-dashed border-border" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold tracking-wide text-muted-foreground">TOTAL</p>
              <p className="text-[11px] text-muted-foreground">All taxes &amp; fees included</p>
            </div>
            <p className="font-display text-lg font-bold text-foreground">{formatNaira(hotelTotal)}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-secondary/60 p-4">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-muted-foreground">
            <PlaneIcon className="size-3.5" />
            FLIGHT SUMMARY
          </p>
          <p className="mt-1 text-[14px] font-bold text-foreground">
            {outboundFlight.from.code} ⇄ {outboundFlight.to.code}
          </p>
          <p className="text-[12px] text-muted-foreground">
            {outboundFlight.airline} outbound · {returnFlight.airline} return
          </p>
          <p className="text-[12px] text-muted-foreground">
            {formatDateLabel(outboundDate, "short")} → {formatDateLabel(returnDate, "short")} ·{" "}
            {travellers.length} passenger{travellers.length > 1 ? "s" : ""}
          </p>
          <div className="my-3 border-t border-dashed border-border" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold tracking-wide text-muted-foreground">TOTAL</p>
              <p className="text-[11px] text-muted-foreground">All taxes &amp; fees included</p>
            </div>
            <p className="font-display text-lg font-bold text-foreground">{formatNaira(flightTotal)}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-primary bg-accent/40 p-4">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-bold text-foreground">Grand Total</p>
            <p className="font-display text-xl font-bold text-primary">{formatNaira(grandTotal)}</p>
          </div>
          <p className="mt-0.5 text-[11px] text-muted-foreground">Flight + hotel + add-ons, all taxes included.</p>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-[14px] font-bold text-foreground">Travellers</p>
          <p className="text-[12px] text-muted-foreground">
            {travellers.length} traveller{travellers.length > 1 ? "s" : ""}
          </p>
        </div>

        <div className="space-y-2">
          {travellers.map((t, i) => (
            <div
              key={t.id}
              className="flex items-start gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-[12px] font-bold text-accent-foreground">
                {(t.firstName[0] ?? "").toUpperCase()}
                {(t.lastName[0] ?? "").toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-[13px] font-semibold text-foreground">
                    {t.title} {t.firstName} {t.middleName} {t.lastName}
                  </p>
                  <span className="shrink-0 rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent-foreground">
                    {i === 0 ? "Primary" : `Passenger ${i + 1}`}
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  {t.gender === "male" ? "Male" : "Female"} · {t.nationality} · {t.dateOfBirth}
                </p>
                {i === 0 && <p className="text-[11px] text-muted-foreground">{t.email}</p>}
              </div>
              <button
                type="button"
                onClick={() => onEditTraveller(i)}
                aria-label="Edit traveller"
                className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
              >
                <PencilIcon className="size-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="flex items-start gap-2 rounded-xl bg-accent/40 p-3 text-[12px] text-accent-foreground">
          <InfoIcon className="mt-0.5 size-4 shrink-0" />
          Names must match each passenger&apos;s government ID exactly. You can&apos;t change names
          after booking.
        </div>

        <p className="text-[14px] font-bold text-foreground">Fare rules</p>
        <button
          type="button"
          onClick={() => setFareRulesOpen(true)}
          className="flex w-full items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-[13px] font-semibold text-primary"
        >
          <span className="flex items-center gap-1.5">
            <InfoIcon className="size-4" />
            View baggage, changes &amp; fare rules
          </span>
          <ChevronRightIcon className="size-4" />
        </button>

        <div
          role="checkbox"
          aria-checked={accepted}
          tabIndex={0}
          onClick={() => setAccepted((v) => !v)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") setAccepted((v) => !v);
          }}
          className="flex cursor-pointer items-start gap-2 text-[12px] text-muted-foreground"
        >
          <Checkbox checked={accepted} className="mt-0.5 pointer-events-none" />
          I have read and accept the{" "}
          <span className="font-semibold text-primary underline underline-offset-2">flight rules</span>{" "}
          and{" "}
          <span className="font-semibold text-primary underline underline-offset-2">
            fare conditions
          </span>
          .
        </div>

        <div className="flex gap-3">
          <Button variant="outline" onClick={onCancel} className="h-13 flex-1 rounded-full text-[15px] font-bold">
            Cancel
          </Button>
          <Button
            disabled={!accepted}
            onClick={onContinue}
            className="h-13 flex-1 rounded-full text-[15px] font-bold"
          >
            Continue
          </Button>
        </div>
      </div>
      <FareRulesSheet open={fareRulesOpen} onOpenChange={setFareRulesOpen} />
    </div>
  );
}
