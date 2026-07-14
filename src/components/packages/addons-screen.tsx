"use client";

import { useMemo } from "react";
import { FlowHeader } from "@/components/flow-header";
import { Button } from "@/components/ui/button";
import { ADDONS } from "@/lib/addons";
import { formatNaira } from "@/lib/flight-data";
import { CheckIcon, PlusIcon } from "lucide-react";
import { toast } from "sonner";

export function PackageAddonsScreen({
  selectedAddons,
  onToggle,
  onBack,
  onContinue,
}: {
  selectedAddons: string[];
  onToggle: (id: string) => void;
  onBack: () => void;
  onContinue: () => void;
}) {
  const total = useMemo(
    () => ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce((sum, a) => sum + a.price, 0),
    [selectedAddons],
  );

  return (
    <div className="flex min-h-full flex-col">
      <FlowHeader
        title="Enhance your trip"
        subtitle="Add optional extras — they're added to your total."
        onBack={onBack}
      />
      <div className="flex-1 space-y-3 p-4">
        {ADDONS.map((addon) => {
          const Icon = addon.icon;
          const added = selectedAddons.includes(addon.id);
          return (
            <div key={addon.id} className="flex gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Icon className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold text-foreground">{addon.label}</p>
                <p className="mt-0.5 text-[12px] text-muted-foreground">{addon.description}</p>
                <button
                  type="button"
                  onClick={() => toast(`${addon.label}: full terms available at checkout.`)}
                  className="mt-1 text-[12px] font-semibold text-primary underline underline-offset-2"
                >
                  Terms &amp; Conditions
                </button>
                <div className="mt-2 flex items-center justify-between">
                  <p className="text-[14px] font-bold text-foreground">
                    {formatNaira(addon.price)}
                    {addon.perPassenger && (
                      <span className="text-[11px] font-normal text-muted-foreground"> / passenger</span>
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => onToggle(addon.id)}
                    className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-[12px] font-bold transition-colors ${
                      added
                        ? "bg-primary text-primary-foreground"
                        : "bg-accent text-primary hover:bg-accent/70"
                    }`}
                  >
                    {added ? <CheckIcon className="size-3.5" /> : <PlusIcon className="size-3.5" />}
                    {added ? "Added" : "Add"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        <button
          type="button"
          onClick={onContinue}
          className="flex w-full items-center justify-center gap-1.5 py-3 text-[13px] font-semibold text-muted-foreground"
        >
          Skip add-ons
          <svg width="14" height="14" viewBox="0 0 256 256" fill="currentColor">
            <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
          </svg>
        </button>
      </div>
      <div className="flex shrink-0 items-center justify-between gap-3 border-t border-border bg-card px-4 py-3">
        <div>
          <p className="text-[11px] text-muted-foreground">
            {selectedAddons.length === 0
              ? "No add-ons yet"
              : `${selectedAddons.length} add-on${selectedAddons.length > 1 ? "s" : ""} selected`}
          </p>
          <p className="font-display text-base font-bold text-foreground">{formatNaira(total)}</p>
        </div>
        <Button onClick={onContinue} className="h-12 rounded-full px-6 text-[14px] font-bold">
          Continue
        </Button>
      </div>
    </div>
  );
}
