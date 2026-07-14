"use client";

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

  if (!searchParams) return null;

  function exit() {
    onExitToSearch();
    store.reset();
  }

  const totalPassengers = searchParams.passengers.adults + searchParams.passengers.children;
  const nights = nightsBetween(searchParams.date, searchParams.returnDate);

  if (screen === "flight-results") {
    return (
      <PackageFlightResults
        params={searchParams}
        flights={outboundFlights}
        onSelect={store.selectOutboundFlight}
        onBack={exit}
      />
    );
  }

  if (screen === "flight-fare" && outboundFlight && returnFlight) {
    return (
      <PackageFareDetails
        outbound={outboundFlight}
        returnFlight={returnFlight}
        outboundDate={searchParams.date}
        returnDate={searchParams.returnDate}
        onBack={store.goBack}
        onContinue={store.confirmFare}
      />
    );
  }

  if (screen === "addons") {
    return (
      <PackageAddonsScreen
        selectedAddons={selectedAddons}
        onToggle={store.toggleAddon}
        onBack={store.goBack}
        onContinue={store.confirmAddons}
      />
    );
  }

  if (screen === "hotel-results") {
    return (
      <PackageHotelResults
        city={searchParams.to.city}
        checkIn={searchParams.date}
        checkOut={searchParams.returnDate}
        guests={totalPassengers}
        onSelect={store.selectHotel}
        onBack={store.goBack}
      />
    );
  }

  if (screen === "hotel-detail" && selectedHotel) {
    return (
      <PackageHotelDetail
        hotel={selectedHotel}
        nights={nights}
        onBack={store.goBack}
        onSelectRoom={store.selectRoom}
      />
    );
  }

  if (screen === "passenger-details") {
    return (
      <PackagePassengerDetails
        count={totalPassengers}
        onBack={store.goBack}
        onContinue={(t) => {
          store.setTravellers(t);
          store.confirmTravellers();
        }}
      />
    );
  }

  if (screen === "review-confirm" && outboundFlight && returnFlight && selectedHotel && selectedRoom) {
    return (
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
  }

  if (screen === "payment" && outboundFlight && returnFlight && selectedHotel && selectedRoom) {
    return (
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
  }

  if (screen === "confirmation" && outboundFlight && returnFlight && selectedHotel && selectedRoom && bookingId) {
    const { grandTotal } = computePackageTotal({
      outboundFlight,
      returnFlight,
      selectedRoom,
      nights,
      selectedAddonIds: selectedAddons,
      totalPassengers: travellers.length || totalPassengers,
    });
    return (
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

  return null;
}
