"use client";

import { useMemo } from "react";
import { FlowHeader } from "@/components/flow-header";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { formatNaira } from "@/lib/flight-data";
import { computePackageTotal } from "@/lib/package-pricing";
import type { Flight, Hotel, PaymentPlan, RoomOption } from "@/lib/flight-types";

const INSTALMENT_MONTHS = 3;

export function PackagePaymentScreen({
  outboundFlight,
  returnFlight,
  hotel,
  room,
  nights,
  totalPassengers,
  selectedAddonIds,
  paymentPlan,
  onSetPaymentPlan,
  onBack,
  onPay,
}: {
  outboundFlight: Flight;
  returnFlight: Flight;
  hotel: Hotel;
  room: RoomOption;
  nights: number;
  totalPassengers: number;
  selectedAddonIds: string[];
  paymentPlan: PaymentPlan;
  onSetPaymentPlan: (plan: PaymentPlan) => void;
  onBack: () => void;
  onPay: () => void;
}) {
  const { flightTotal, hotelTotal, addonsTotal, grandTotal } = useMemo(
    () =>
      computePackageTotal({
        outboundFlight,
        returnFlight,
        selectedRoom: room,
        nights,
        selectedAddonIds,
        totalPassengers,
      }),
    [outboundFlight, returnFlight, room, nights, selectedAddonIds, totalPassengers],
  );

  const { downPayment, monthly } = useMemo(() => {
    const down = Math.round((grandTotal * 0.3) / 500) * 500;
    const remaining = grandTotal - down;
    return { downPayment: down, monthly: Math.ceil(remaining / INSTALMENT_MONTHS / 500) * 500 };
  }, [grandTotal]);

  return (
    <div>
      <FlowHeader title="Payment" subtitle={`${hotel.city} package · ${totalPassengers} passenger(s)`} onBack={onBack} />
      <div className="space-y-4 p-4">
        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <p className="mb-3 text-[14px] font-semibold text-foreground">Payment Breakdown</p>
          <div className="space-y-2 text-[13px]">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Flights ({outboundFlight.airline} + {returnFlight.airline})</span>
              <span className="font-medium text-foreground">{formatNaira(flightTotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{hotel.name} · {room.name}</span>
              <span className="font-medium text-foreground">{formatNaira(hotelTotal)}</span>
            </div>
            {addonsTotal > 0 && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Add-ons</span>
                <span className="font-medium text-foreground">{formatNaira(addonsTotal)}</span>
              </div>
            )}
            <Separator />
            <div className="flex justify-between text-[15px] font-bold text-foreground">
              <span>Total</span>
              <span>{formatNaira(grandTotal)}</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <PlanOption
            id="one-time"
            title="One time payment"
            description="One-time payment from wallet or card."
            selected={paymentPlan === "one-time"}
            onSelect={onSetPaymentPlan}
          >
            <p className="text-[15px] font-bold text-foreground">{formatNaira(grandTotal)}</p>
          </PlanOption>

          <PlanOption
            id="pay-small-small"
            title="Pay Small Small"
            description="Lock down your booking and spread payment over time."
            selected={paymentPlan === "pay-small-small"}
            onSelect={onSetPaymentPlan}
            accent
          >
            <div className="space-y-1">
              <div className="flex justify-between text-[13px]">
                <span className="text-muted-foreground">Down payment (today)</span>
                <span className="font-bold text-foreground">{formatNaira(downPayment)}</span>
              </div>
              <div className="flex justify-between text-[13px]">
                <span className="text-muted-foreground">{INSTALMENT_MONTHS} monthly instalments</span>
                <span className="font-bold text-foreground">{formatNaira(monthly)}/mo</span>
              </div>
              <p className="pt-1 text-[11px] text-muted-foreground">
                Down payment is charged today and you pay instalments later.
              </p>
            </div>
          </PlanOption>
        </div>

        <Button onClick={onPay} className="h-13 w-full rounded-full text-[15px] font-bold">
          {paymentPlan === "one-time"
            ? `Pay ${formatNaira(grandTotal)}`
            : `Pay ${formatNaira(downPayment)} & apply`}
        </Button>
      </div>
    </div>
  );
}

function PlanOption({
  id,
  title,
  description,
  selected,
  onSelect,
  accent,
  children,
}: {
  id: PaymentPlan;
  title: string;
  description: string;
  selected: boolean;
  onSelect: (plan: PaymentPlan) => void;
  accent?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      className={`w-full rounded-2xl border p-4 text-left shadow-sm transition-colors ${
        selected
          ? accent
            ? "border-pss bg-pss-soft"
            : "border-primary bg-accent/40"
          : "border-border bg-card hover:bg-accent/20"
      }`}
    >
      <div className="mb-2 flex items-center justify-between">
        <p
          className={`text-[14px] font-semibold ${
            selected && accent ? "text-pss-strong" : "text-foreground"
          }`}
        >
          {title}
        </p>
        <span
          className={`flex size-5 items-center justify-center rounded-full border-2 ${
            selected ? (accent ? "border-pss bg-pss" : "border-primary bg-primary") : "border-border"
          }`}
        >
          {selected && <span className="size-2 rounded-full bg-white" />}
        </span>
      </div>
      <p className="mb-3 text-[12px] text-muted-foreground">{description}</p>
      {children}
    </button>
  );
}
