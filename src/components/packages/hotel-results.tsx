"use client";

import { useState } from "react";
import { FlowHeader } from "@/components/flow-header";
import { Badge } from "@/components/ui/badge";
import { formatDateLabel, formatNaira, nightsBetween } from "@/lib/flight-data";
import { MADINAH_HOTELS } from "@/lib/hotels";
import { SlidersHorizontalIcon, StarIcon } from "lucide-react";
import type { Hotel } from "@/lib/flight-types";

function downPayment(price: number): number {
  return Math.round((price * 0.25) / 500) * 500;
}

export function PackageHotelResults({
  city,
  checkIn,
  checkOut,
  guests,
  onSelect,
  onBack,
}: {
  city: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  onSelect: (hotel: Hotel) => void;
  onBack: () => void;
}) {
  const [showFilters, setShowFilters] = useState(false);
  const nights = nightsBetween(checkIn, checkOut);

  return (
    <div>
      <FlowHeader
        title={city}
        subtitle={`${formatDateLabel(checkIn, "short")} → ${formatDateLabel(checkOut, "short")} · ${guests} ${
          guests === 1 ? "Adult" : "Adults"
        }, 1 Room`}
        onBack={onBack}
      />
      <div className="space-y-4 p-4">
        <div className="flex items-center justify-between">
          <p className="text-[13px] font-semibold text-foreground">
            {MADINAH_HOTELS.length} properties · {nights} night{nights > 1 ? "s" : ""}
          </p>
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

        <div className="space-y-4">
          {MADINAH_HOTELS.map((hotel) => {
            const total = hotel.pricePerNight * nights;
            return (
              <div
                key={hotel.id}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={hotel.image} alt={hotel.name} className="h-40 w-full object-cover" />
                <div className="space-y-2 p-4">
                  <p className="text-[15px] font-bold text-foreground">{hotel.name}</p>
                  <p className="flex items-center gap-1 text-[12px] text-muted-foreground">
                    <svg width="12" height="12" viewBox="0 0 256 256" fill="currentColor" className="shrink-0">
                      <path d="M128,16a88.1,88.1,0,0,0-88,88c0,75.3,80,132.17,83.41,134.55a8,8,0,0,0,9.18,0C136,236.17,216,179.3,216,104A88.1,88.1,0,0,0,128,16Zm0,120a32,32,0,1,1,32-32A32,32,0,0,1,128,136Z" />
                    </svg>
                    {hotel.location}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <Badge className="gap-1 border-transparent bg-primary text-primary-foreground">
                      <StarIcon className="size-3 fill-current" />
                      {hotel.rating.toFixed(1)}
                    </Badge>
                    <span className="text-[12px] font-semibold text-foreground">{hotel.ratingLabel}</span>
                    <span className="text-[12px] text-muted-foreground">
                      ({hotel.reviewCount.toLocaleString()})
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {hotel.amenities.map((a) => (
                      <Badge key={a} className="border-border bg-transparent text-muted-foreground" variant="outline">
                        {a}
                      </Badge>
                    ))}
                  </div>
                  <div className="pt-1">
                    <p className="text-[11px] text-muted-foreground">
                      {nights} night{nights > 1 ? "s" : ""}
                    </p>
                    <p className="font-display text-lg font-bold text-primary">{formatNaira(total)}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {formatNaira(hotel.pricePerNight)}/night
                    </p>
                    <div className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-pss-soft px-2 py-1 text-[11px] font-semibold text-pss-strong">
                      <span className="rounded bg-pss px-1 py-0.5 text-[9px] font-bold text-pss-foreground">
                        PAY
                      </span>
                      Pay Small Small · {formatNaira(downPayment(total))} down
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelect(hotel)}
                    className="mt-2 w-full rounded-full bg-primary py-3 text-[14px] font-bold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
                  >
                    View Deal
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
