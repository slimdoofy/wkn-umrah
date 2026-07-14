"use client";

import { useMemo } from "react";
import { useFlightStore } from "@/lib/flight-store";
import { formatNaira } from "@/lib/flight-data";
import { ADDONS } from "@/lib/addons";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { BackLink } from "@/components/back-link";
import type { PaymentPlan } from "@/lib/flight-types";

const INSTALMENT_MONTHS = 3;

export function PaymentScreen() {
  const flight = useFlightStore((s) => s.selectedFlight);
  const selectedAddons = useFlightStore((s) => s.selectedAddons);
  const paymentPlan = useFlightStore((s) => s.paymentPlan);
  const setPaymentPlan = useFlightStore((s) => s.setPaymentPlan);
  const completeBooking = useFlightStore((s) => s.completeBooking);
  const goBack = useFlightStore((s) => s.goBack);

  const addonsTotal = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
    (sum, a) => sum + a.price,
    0,
  );
  const total = (flight?.price ?? 0) + addonsTotal;

  const { downPayment, monthly } = useMemo(() => {
    const down = Math.round((total * 0.3) / 500) * 500;
    const remaining = total - down;
    return { downPayment: down, monthly: Math.ceil(remaining / INSTALMENT_MONTHS / 500) * 500 };
  }, [total]);

  if (!flight) return null;

  return (
    <>
      <BackLink label="Back to travellers" onClick={goBack} />
      <div className="space-y-4 p-4">
        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <p className="mb-3 text-[14px] font-semibold text-foreground">Payment Breakdown</p>
          <div className="space-y-2 text-[13px]">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Flight fare</span>
              <span className="font-medium text-foreground">{formatNaira(flight.price)}</span>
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
              <span>{formatNaira(total)}</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <PlanOption
            id="one-time"
            title="One time payment"
            description="One-time payment from wallet or card."
            selected={paymentPlan === "one-time"}
            onSelect={setPaymentPlan}
          >
            <p className="text-[15px] font-bold text-foreground">{formatNaira(total)}</p>
          </PlanOption>

          <PlanOption
            id="pay-small-small"
            title="Pay Small Small"
            description="Lock down your flight ticket and spread payment over time."
            selected={paymentPlan === "pay-small-small"}
            onSelect={setPaymentPlan}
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

        <Button
          onClick={completeBooking}
          className="h-13 w-full rounded-full text-[15px] font-bold"
        >
          {paymentPlan === "one-time"
            ? `Pay ${formatNaira(total)}`
            : `Pay ${formatNaira(downPayment)} & apply`}
        </Button>
      </div>
    </>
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
            selected
              ? accent
                ? "border-pss bg-pss"
                : "border-primary bg-primary"
              : "border-border"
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
