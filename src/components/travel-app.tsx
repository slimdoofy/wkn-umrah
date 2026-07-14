"use client";

import { AppShell } from "@/components/app-shell";
import { useFlightStore } from "@/lib/flight-store";
import { FlightApp } from "@/components/flights/flight-app";
import { VerticalApp } from "@/components/verticals/vertical-app";

export function TravelApp() {
  const activeTab = useFlightStore((s) => s.activeTab);

  return (
    <AppShell>
      {activeTab === "flights" ? <FlightApp /> : <VerticalApp tab={activeTab} />}
    </AppShell>
  );
}
