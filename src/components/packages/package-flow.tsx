"use client";

import { useEffect } from "react";
import { usePackageStore } from "@/lib/package-store";
import { nightsBetween } from "@/lib/flight-data";
import { computePackageTotal } from "@/lib/package-pricing";
import { PackageFlightResults } from "@/components/packages/flight-results";
import { PackageFareDetails } from "@/components/packages/fare-details";
import { PackageAddonsScreen } from "@/components/packages/addons-screen";
import { PackageHotelResults } from "@/components/packages/hotel-results";
import { PackageHotelDetail } from "@/components/packages/hotel-detail";
import { PackagePassengerDetails } from "@/components/packages/passenger-details";
import { PackageReviewConfirm } from "@/components/packages/review-confirm";
import { PackagePaymentScreen } from "@/components/packages/payment-screen";
import { PackageConfirmationScreen } from "@/components/packages/confirmation-screen";

export function PackageFlow({ onExitToSearch }: { onExitToSearch: () => void }) {
  const store = usePackageStore();
  const {
    screen,
    searchParams,
    outboundFlights,
    outboundFlight,
    returnFlight,
    selectedAddons,
    selectedHotel,
    selectedRoom,
    travellers,
    paymentPlan,
    bookingId,
  } = store;

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [screen]);

  if (!searchParams) return null;

  function exit() {
    onExitToSearch();
    store.reset();
  }

  const totalPassengers = searchParams.passengers.adults + searchParams.passengers.children;
  const nights = nightsBetween(searchParams.date, searchParams.returnDate);

  let content = null;

  if (screen === "flight-results") {
    content = (
      <PackageFlightResults
        params={searchParams}
        flights={outboundFlights}
        onSelect={store.selectOutboundFlight}
        onBack={exit}
      />
    );
  } else if (screen === "flight-fare" && outboundFlight && returnFlight) {
    content = (
      <PackageFareDetails
        outbound={outboundFlight}
        returnFlight={returnFlight}
        outboundDate={searchParams.date}
        returnDate={searchParams.returnDate}
        onBack={store.goBack}
        onContinue={store.confirmFare}
      />
    );
  } else if (screen === "addons") {
    content = (
      <PackageAddonsScreen
        selectedAddons={selectedAddons}
        onToggle={store.toggleAddon}
        onBack={store.goBack}
        onContinue={store.confirmAddons}
      />
    );
  } else if (screen === "hotel-results") {
    content = (
      <PackageHotelResults
        city={searchParams.to.city}
        checkIn={searchParams.date}
        checkOut={searchParams.returnDate}
        guests={totalPassengers}
        onSelect={store.selectHotel}
        onBack={store.goBack}
      />
    );
  } else if (screen === "hotel-detail" && selectedHotel) {
    content = (
      <PackageHotelDetail
        hotel={selectedHotel}
        nights={nights}
        onBack={store.goBack}
        onSelectRoom={store.selectRoom}
      />
    );
  } else if (screen === "passenger-details") {
    content = (
      <PackagePassengerDetails
        count={totalPassengers}
        onBack={store.goBack}
        onContinue={(t) => {
          store.setTravellers(t);
          store.confirmTravellers();
        }}
      />
    );
  } else if (
    screen === "review-confirm" &&
    outboundFlight &&
    returnFlight &&
    selectedHotel &&
    selectedRoom
  ) {
    content = (
      <PackageReviewConfirm
        outboundFlight={outboundFlight}
        returnFlight={returnFlight}
        outboundDate={searchParams.date}
        returnDate={searchParams.returnDate}
        hotel={selectedHotel}
        room={selectedRoom}
        travellers={travellers}
        selectedAddonIds={selectedAddons}
        onBack={store.goBack}
        onCancel={exit}
        onEditTraveller={() => store.goBack()}
        onContinue={store.confirmReview}
      />
    );
  } else if (screen === "payment" && outboundFlight && returnFlight && selectedHotel && selectedRoom) {
    content = (
      <PackagePaymentScreen
        outboundFlight={outboundFlight}
        returnFlight={returnFlight}
        hotel={selectedHotel}
        room={selectedRoom}
        nights={nights}
        totalPassengers={travellers.length || totalPassengers}
        selectedAddonIds={selectedAddons}
        paymentPlan={paymentPlan}
        onSetPaymentPlan={store.setPaymentPlan}
        onBack={store.goBack}
        onPay={store.completeBooking}
      />
    );
  } else if (
    screen === "confirmation" &&
    outboundFlight &&
    returnFlight &&
    selectedHotel &&
    selectedRoom &&
    bookingId
  ) {
    const { grandTotal } = computePackageTotal({
      outboundFlight,
      returnFlight,
      selectedRoom,
      nights,
      selectedAddonIds: selectedAddons,
      totalPassengers: travellers.length || totalPassengers,
    });
    content = (
      <PackageConfirmationScreen
        bookingId={bookingId}
        outboundFlight={outboundFlight}
        hotel={selectedHotel}
        room={selectedRoom}
        grandTotal={grandTotal}
        paymentPlan={paymentPlan}
        onDone={exit}
      />
    );
  }

  return (
    <div key={screen} className="no-scrollbar min-h-0 flex-1 overflow-y-auto">
      {content}
    </div>
  );
}
