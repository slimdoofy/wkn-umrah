"use client";

import { FlowHeader } from "@/components/flow-header";
import { Badge } from "@/components/ui/badge";
import { formatNaira } from "@/lib/flight-data";
import { toast } from "sonner";
import { CheckIcon, ExternalLinkIcon, MapPinIcon, StarIcon, UserIcon, BedDoubleIcon } from "lucide-react";
import type { Hotel, RoomOption } from "@/lib/flight-types";

function downPayment(price: number): number {
  return Math.round((price * 0.25) / 500) * 500;
}

export function PackageHotelDetail({
  hotel,
  nights,
  onBack,
  onSelectRoom,
}: {
  hotel: Hotel;
  nights: number;
  onBack: () => void;
  onSelectRoom: (room: RoomOption) => void;
}) {
  return (
    <div>
      <FlowHeader title={hotel.name} onBack={onBack} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={hotel.image} alt={hotel.name} className="h-48 w-full object-cover" />
      <div className="space-y-4 p-4">
        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <p className="text-[16px] font-bold text-foreground">{hotel.name}</p>
          <p className="mt-1 flex items-center gap-1 text-[12px] text-muted-foreground">
            <MapPinIcon className="size-3.5 shrink-0" />
            {hotel.location}
          </p>
          <div className="mt-2 flex items-center gap-1.5">
            <Badge className="gap-1 border-transparent bg-primary text-primary-foreground">
              <StarIcon className="size-3 fill-current" />
              {hotel.rating.toFixed(1)}
            </Badge>
            <span className="text-[12px] font-semibold text-foreground">{hotel.ratingLabel}</span>
            <span className="text-[12px] text-muted-foreground">
              ({hotel.reviewCount.toLocaleString()} reviews)
            </span>
          </div>
          <button
            type="button"
            onClick={() => toast("Map view coming soon")}
            className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-[12px] font-semibold text-foreground transition-colors hover:bg-accent/40"
          >
            <MapPinIcon className="size-3.5" />
            View on map
            <ExternalLinkIcon className="size-3" />
          </button>
        </div>

        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <p className="mb-2 text-[14px] font-bold text-foreground">About this stay</p>
          <p className="text-[13px] leading-relaxed text-muted-foreground">{hotel.description}</p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <p className="mb-2 text-[14px] font-bold text-foreground">Amenities</p>
          <div className="grid grid-cols-2 gap-y-2">
            {hotel.amenities.map((a) => (
              <span key={a} className="flex items-center gap-1.5 text-[13px] text-foreground">
                <CheckIcon className="size-3.5 text-success" />
                {a}
              </span>
            ))}
          </div>
        </div>

        <p className="text-[15px] font-bold text-foreground">Choose your room</p>
        <div className="grid grid-cols-2 gap-3">
          {hotel.rooms.map((room) => {
            const total = room.pricePerNight * nights;
            return (
              <div
                key={room.id}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={room.image} alt={room.name} className="h-24 w-full object-cover" />
                <div className="space-y-1.5 p-2.5">
                  <p className="text-[12px] font-bold text-foreground">{room.name}</p>
                  <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <UserIcon className="size-3" />
                    {room.guests}
                    <BedDoubleIcon className="size-3" />
                    {room.bed}
                  </p>
                  <Badge
                    className={`border-transparent text-[10px] ${
                      room.refundable ? "bg-success-soft text-success" : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {room.refundable ? "Refundable" : "Non-refundable"}
                  </Badge>
                  <p className="font-display text-[15px] font-bold text-primary">{formatNaira(total)}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {formatNaira(room.pricePerNight)}/night · {nights}n
                  </p>
                  <div className="inline-flex items-center gap-1 rounded-full bg-pss-soft px-1.5 py-0.5 text-[9px] font-semibold text-pss-strong">
                    <span className="rounded bg-pss px-1 py-0.5 text-[8px] font-bold text-pss-foreground">
                      PAY
                    </span>
                    {formatNaira(downPayment(total))} down
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectRoom(room)}
                    className="w-full rounded-full bg-primary py-2 text-[12px] font-bold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
                  >
                    Reserve now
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
