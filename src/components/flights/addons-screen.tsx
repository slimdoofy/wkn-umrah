"use client";

import { useFlightStore } from "@/lib/flight-store";
import { formatNaira } from "@/lib/flight-data";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ADDONS } from "@/lib/addons";
import { BackLink } from "@/components/back-link";

export function AddonsScreen() {
  const flight = useFlightStore((s) => s.selectedFlight);
  const selectedAddons = useFlightStore((s) => s.selectedAddons);
  const toggleAddon = useFlightStore((s) => s.toggleAddon);
  const confirmAddons = useFlightStore((s) => s.confirmAddons);
  const goBack = useFlightStore((s) => s.goBack);

  if (!flight) return null;

  const addonsTotal = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
    (sum, a) => sum + a.price,
    0,
  );

  return (
    <>
      <BackLink label="Back to fare details" onClick={goBack} />
      <div className="space-y-4 p-4">
        <p className="text-[13px] text-muted-foreground">
          Enhance your trip with optional add-ons. No hidden fees.
        </p>

        <div className="space-y-3">
          {ADDONS.map((addon) => {
            const checked = selectedAddons.includes(addon.id);
            return (
              <div
                key={addon.id}
                role="button"
                tabIndex={0}
                onClick={() => toggleAddon(addon.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") toggleAddon(addon.id);
                }}
                className={`flex w-full cursor-pointer items-start gap-3 rounded-2xl border p-4 text-left shadow-sm transition-colors ${
                  checked ? "border-primary bg-accent/40" : "border-border bg-card hover:bg-accent/20"
                }`}
              >
                <Checkbox checked={checked} className="mt-0.5 pointer-events-none" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[14px] font-semibold text-foreground">{addon.label}</p>
                    <p className="shrink-0 text-[13px] font-bold text-primary">
                      {formatNaira(addon.price)}
                    </p>
                  </div>
                  <p className="mt-0.5 text-[12px] text-muted-foreground">{addon.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between rounded-xl bg-accent/40 px-4 py-3 text-[13px]">
          <span className="font-medium text-foreground">Add-ons total</span>
          <span className="font-bold text-foreground">{formatNaira(addonsTotal)}</span>
        </div>

        <Button onClick={confirmAddons} className="h-13 w-full rounded-full text-[15px] font-bold">
          Continue
        </Button>
      </div>
    </>
  );
}
