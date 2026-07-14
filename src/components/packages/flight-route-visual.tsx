import { PlaneIcon } from "lucide-react";
import { formatDuration } from "@/lib/flight-data";

export function FlightRouteVisual({
  departTime,
  arriveTime,
  fromCode,
  toCode,
  durationMinutes,
  stops,
}: {
  departTime: string;
  arriveTime: string;
  fromCode: string;
  toCode: string;
  durationMinutes: number;
  stops: number;
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="font-display text-lg font-bold leading-none text-foreground">{departTime}</p>
        <p className="mt-1 text-[12px] text-muted-foreground">{fromCode}</p>
      </div>
      <div className="flex flex-1 flex-col items-center px-2">
        <span className="text-[11px] text-muted-foreground">{formatDuration(durationMinutes)}</span>
        <div className="relative my-1.5 flex w-full items-center">
          <span className="size-1.5 rounded-full border border-primary" />
          <div className="mx-1 h-px flex-1 bg-border" />
          <PlaneIcon className="size-3.5 rotate-90 text-primary" />
          <div className="mx-1 h-px flex-1 bg-border" />
          <span className="size-1.5 rounded-full bg-primary" />
        </div>
        <span className="text-[11px] text-muted-foreground">
          {stops === 0 ? "Direct" : `${stops} stop${stops > 1 ? "s" : ""}`}
        </span>
      </div>
      <div className="text-right">
        <p className="font-display text-lg font-bold leading-none text-foreground">{arriveTime}</p>
        <p className="mt-1 text-[12px] text-muted-foreground">{toCode}</p>
      </div>
    </div>
  );
}
