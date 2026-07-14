"use client";

import { useFlightStore } from "@/lib/flight-store";
import type { NavTab } from "@/lib/flight-store";
import { HeroBanner } from "@/components/hero-banner";
import { ComingSoon } from "@/components/verticals/coming-soon";
import { HotelsSearchForm } from "@/components/verticals/hotels-search";
import { PackagesSearchForm } from "@/components/verticals/packages-search";
import { ToursSearchForm } from "@/components/verticals/tours-search";
import { VisaSearchForm } from "@/components/verticals/visa-search";
import { BuildingScreen } from "@/components/verticals/building-screen";
import { PackageFlow } from "@/components/packages/package-flow";

const COPY: Record<string, { title: string; description: string }> = {
  hotels: {
    title: "Hotel results coming soon",
    description: "We're finalising trusted stays near the Haram. Check back shortly.",
  },
  tours: {
    title: "Tour results coming soon",
    description: "Guided tours and day trips will be bookable here shortly.",
  },
  visa: {
    title: "Eligibility check coming soon",
    description: "Umrah visa eligibility results will be available here shortly.",
  },
};

export function VerticalApp({ tab }: { tab: Exclude<NavTab, "flights"> }) {
  const otherScreen = useFlightStore((s) => s.otherScreen);
  const goToOtherResults = useFlightStore((s) => s.goToOtherResults);
  const startPackagesSearch = useFlightStore((s) => s.startPackagesSearch);
  const backToOtherSearch = useFlightStore((s) => s.backToOtherSearch);

  if (otherScreen === "loading") {
    return (
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto">
        <BuildingScreen />
      </div>
    );
  }

  if (otherScreen === "results") {
    if (tab === "packages") {
      return (
        <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto">
          <PackageFlow onExitToSearch={backToOtherSearch} />
        </div>
      );
    }
    const copy = COPY[tab];
    return (
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto">
        <ComingSoon title={copy.title} description={copy.description} onBack={backToOtherSearch} />
      </div>
    );
  }

  return (
    <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto">
      <HeroBanner />
      {tab === "hotels" && <HotelsSearchForm onSearch={goToOtherResults} />}
      {tab === "packages" && <PackagesSearchForm onSearch={startPackagesSearch} />}
      {tab === "tours" && <ToursSearchForm onSearch={goToOtherResults} />}
      {tab === "visa" && <VisaSearchForm onSearch={goToOtherResults} />}
    </div>
  );
}
