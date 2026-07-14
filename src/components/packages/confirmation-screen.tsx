"use client";

import { formatNaira } from "@/lib/flight-data";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { CheckIcon, CopyIcon } from "lucide-react";
import type { Flight, Hotel, PaymentPlan, RoomOption } from "@/lib/flight-types";

export function PackageConfirmationScreen({
  bookingId,
  outboundFlight,
  hotel,
  room,
  grandTotal,
  paymentPlan,
  onDone,
}: {
  bookingId: string;
  outboundFlight: Flight;
  hotel: Hotel;
  room: RoomOption;
  grandTotal: number;
  paymentPlan: PaymentPlan;
  onDone: () => void;
}) {
  return (
    <div className="flex flex-col items-center gap-4 p-6 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-success-soft text-success">
        <CheckIcon className="size-8" />
      </span>
      <div>
        <p className="font-display text-lg font-bold text-foreground">Booking confirmed</p>
        <p className="mt-1 text-[13px] text-muted-foreground">
          Confirmation is received instantly at the time of booking.
        </p>
      </div>

      <button
        type="button"
        onClick={async () => {
          await navigator.clipboard.writeText(bookingId);
          toast("Booking ID copied");
        }}
        className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-[13px] font-semibold text-foreground"
      >
        Booking ID: {bookingId}
        <CopyIcon className="size-3.5 text-muted-foreground" />
      </button>

      <div className="w-full space-y-2 rounded-2xl border border-border bg-card p-4 text-left shadow-sm">
        <div className="flex justify-between text-[13px]">
          <span className="text-muted-foreground">Route</span>
          <span className="font-medium text-foreground">
            {outboundFlight.from.code} ⇄ {outboundFlight.to.code}
          </span>
        </div>
        <div className="flex justify-between text-[13px]">
          <span className="text-muted-foreground">Hotel</span>
          <span className="font-medium text-foreground">
            {hotel.name} · {room.name}
          </span>
        </div>
        <div className="flex justify-between text-[13px]">
          <span className="text-muted-foreground">Payment plan</span>
          <span className="font-medium text-foreground">
            {paymentPlan === "one-time" ? "One time payment" : "Pay Small Small"}
          </span>
        </div>
        <div className="flex justify-between text-[13px]">
          <span className="text-muted-foreground">Total</span>
          <span className="font-bold text-foreground">{formatNaira(grandTotal)}</span>
        </div>
      </div>

      <Button onClick={onDone} className="h-13 w-full rounded-full text-[15px] font-bold">
        Done
      </Button>
    </div>
  );
}
