"use client";

import {
  FlightsIcon,
  HotelsIcon,
  PackagesIcon,
  ToursIcon,
  VisaIcon,
} from "@/components/icons/nav-icons";
import type { NavTab } from "@/lib/flight-store";

const TABS: { id: NavTab; label: string; Icon: typeof FlightsIcon }[] = [
  { id: "flights", label: "Flights", Icon: FlightsIcon },
  { id: "hotels", label: "Hotels", Icon: HotelsIcon },
  { id: "packages", label: "Packages", Icon: PackagesIcon },
  { id: "tours", label: "Tours", Icon: ToursIcon },
  { id: "visa", label: "Visa", Icon: VisaIcon },
];

export function VerticalNavTabs({
  active,
  onChange,
}: {
  active: NavTab;
  onChange: (tab: NavTab) => void;
}) {
  return (
    <div className="border-b border-border bg-card px-2">
      <div className="flex items-stretch">
        {TABS.map(({ id, label, Icon }) => {
          const isActive = id === active;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              className={`relative flex flex-1 flex-col items-center gap-1 px-1 pb-2.5 pt-2.5 transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon />
              <span
                className={`text-[11px] ${isActive ? "font-bold" : "font-medium"}`}
              >
                {label}
              </span>
              {isActive ? (
                <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-primary" />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
