"use client";

import { useFlightStore } from "@/lib/flight-store";
import { HeroBanner } from "@/components/hero-banner";
import { SearchScreen } from "@/components/flights/search-screen";
import { ResultsScreen } from "@/components/flights/results-screen";
import { FareScreen } from "@/components/flights/fare-screen";
import { AddonsScreen } from "@/components/flights/addons-screen";
import { TravellersScreen } from "@/components/flights/travellers-screen";
import { PaymentScreen } from "@/components/flights/payment-screen";
import { ConfirmationScreen } from "@/components/flights/confirmation-screen";
import { Button } from "@/components/ui/button";

export function FlightApp() {
  const screen = useFlightStore((s) => s.screen);
  const search = useFlightStore((s) => s.search);
  const runSearch = useFlightStore((s) => s.runSearch);
  const results = useFlightStore((s) => s.results);
  const selectFlight = useFlightStore((s) => s.selectFlight);
  const goBack = useFlightStore((s) => s.goBack);

  if (screen === "search") {
    return (
      <>
        <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto">
          <HeroBanner />
          <SearchScreen />
        </div>
        <footer className="shrink-0 border-t border-border bg-card px-4 py-3">
          <Button
            disabled={!search.legs[0].to}
            onClick={runSearch}
            className="h-13 w-full rounded-full text-[15px] font-bold shadow-[0_10px_22px_-8px_var(--primary)]"
          >
            Search
          </Button>
        </footer>
      </>
    );
  }

  if (screen === "confirmation") {
    return (
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto">
        <ConfirmationScreen />
      </div>
    );
  }

  return (
    <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto">
      {screen === "results" && search.legs[0].to && (
        <ResultsScreen
          flights={results ?? []}
          from={search.legs[0].from}
          to={search.legs[0].to}
          onBack={goBack}
          onSelectFlight={selectFlight}
        />
      )}
      {screen === "fare" && <FareScreen />}
      {screen === "addons" && <AddonsScreen />}
      {screen === "travellers" && <TravellersScreen />}
      {screen === "payment" && <PaymentScreen />}
    </div>
  );
}
