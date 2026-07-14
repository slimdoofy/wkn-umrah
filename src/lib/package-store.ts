import { create } from "zustand";
import { generateFlights } from "@/lib/flight-data";
import type {
  Airport,
  CabinClass,
  Flight,
  Hotel,
  PassengerCounts,
  PaymentPlan,
  RoomOption,
  Traveller,
} from "@/lib/flight-types";

export type PackageScreen =
  | "flight-results"
  | "flight-fare"
  | "addons"
  | "hotel-results"
  | "hotel-detail"
  | "passenger-details"
  | "review-confirm"
  | "payment"
  | "confirmation";

export type PackageSearchParams = {
  from: Airport;
  to: Airport;
  date: string;
  returnDate: string;
  passengers: PassengerCounts;
  cabinClass: CabinClass;
};

const BACK_MAP: Record<PackageScreen, PackageScreen> = {
  "flight-results": "flight-results",
  "flight-fare": "flight-results",
  addons: "flight-fare",
  "hotel-results": "addons",
  "hotel-detail": "hotel-results",
  "passenger-details": "hotel-detail",
  "review-confirm": "passenger-details",
  payment: "review-confirm",
  confirmation: "payment",
};

type PackageState = {
  screen: PackageScreen;
  searchParams: PackageSearchParams | null;
  outboundFlights: Flight[];
  outboundFlight: Flight | null;
  returnFlight: Flight | null;
  selectedAddons: string[];
  selectedHotel: Hotel | null;
  selectedRoom: RoomOption | null;
  travellers: Traveller[];
  paymentPlan: PaymentPlan;
  bookingId: string | null;

  start: (params: PackageSearchParams) => void;
  selectOutboundFlight: (flight: Flight) => void;
  confirmFare: () => void;
  toggleAddon: (id: string) => void;
  confirmAddons: () => void;
  selectHotel: (hotel: Hotel) => void;
  selectRoom: (room: RoomOption) => void;
  setTravellers: (travellers: Traveller[]) => void;
  confirmTravellers: () => void;
  confirmReview: () => void;
  setPaymentPlan: (plan: PaymentPlan) => void;
  completeBooking: () => void;
  goBack: () => void;
  reset: () => void;
};

const INITIAL = {
  screen: "flight-results" as PackageScreen,
  searchParams: null,
  outboundFlights: [],
  outboundFlight: null,
  returnFlight: null,
  selectedAddons: [],
  selectedHotel: null,
  selectedRoom: null,
  travellers: [],
  paymentPlan: "one-time" as PaymentPlan,
  bookingId: null,
};

export const usePackageStore = create<PackageState>((set, get) => ({
  ...INITIAL,

  start: (params) => {
    const outboundFlights = generateFlights(params.from, params.to, params.date, params.cabinClass);
    set({ ...INITIAL, screen: "flight-results", searchParams: params, outboundFlights });
  },

  selectOutboundFlight: (flight) => {
    const { searchParams } = get();
    if (!searchParams) return;
    const returnOptions = generateFlights(
      searchParams.to,
      searchParams.from,
      searchParams.returnDate,
      searchParams.cabinClass,
    ).filter((f) => f.airline !== flight.airline);
    const returnFlight = returnOptions[0] ?? null;
    set({ outboundFlight: flight, returnFlight, screen: "flight-fare" });
  },

  confirmFare: () => set({ screen: "addons" }),

  toggleAddon: (id) =>
    set((state) => ({
      selectedAddons: state.selectedAddons.includes(id)
        ? state.selectedAddons.filter((a) => a !== id)
        : [...state.selectedAddons, id],
    })),

  confirmAddons: () => set({ screen: "hotel-results" }),

  selectHotel: (hotel) => set({ selectedHotel: hotel, screen: "hotel-detail" }),

  selectRoom: (room) => set({ selectedRoom: room, screen: "passenger-details" }),

  setTravellers: (travellers) => set({ travellers }),

  confirmTravellers: () => set({ screen: "review-confirm" }),

  confirmReview: () => set({ screen: "payment" }),

  setPaymentPlan: (plan) => set({ paymentPlan: plan }),

  completeBooking: () => {
    const id = `WK${Math.floor(100000 + Math.random() * 900000)}`;
    set({ bookingId: id, screen: "confirmation" });
  },

  goBack: () => set((state) => ({ screen: BACK_MAP[state.screen] })),

  reset: () => set({ ...INITIAL }),
}));
