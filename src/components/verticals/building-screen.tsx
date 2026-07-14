import { Loader2Icon } from "lucide-react";

export function BuildingScreen() {
  return (
    <div className="flex flex-col items-center gap-4 p-10 text-center">
      <Loader2Icon className="size-10 animate-spin text-primary" />
      <div>
        <p className="font-display text-base font-bold text-foreground">
          Building your Umrah package...
        </p>
        <p className="mt-1 text-[13px] text-muted-foreground">
          Finding the best hotels near Al-Masjid an-Nabawi in Madinah.
        </p>
      </div>
    </div>
  );
}
