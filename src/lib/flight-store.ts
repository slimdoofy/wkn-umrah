import { create } from "zustand";
import { AIRPORTS } from "@/lib/airports";
import { generateFlights } from "@/lib/flight-data";
import { usePackageStore } from "@/lib/package-store";
import type {
  AddonId,
  CabinClass,
  Flight,
  FlightSearch,
  PassengerCounts,
  PaymentPlan,
  Traveller,
  TripType,
} from "@/lib/flight-types";
import type { PackageSearchParams } from "@/lib/package-store";

export type NavTab = "flights" | "hotels" | "packages" | "tours" | "visa";
export type FlightScreen =
  | "search"
  | "results"
  | "fare"
  | "addons"
  | "travellers"
  | "payment"
  | "confirmation";

const DEFAULT_SEARCH: FlightSearch = {
  tripType: "one-way",
  legs: [{ from: AIRPORTS[0], to: null, date: null }],
  passengers: { adults: 1, children: 0, infants: 0 },
  cabinClass: "economy",
  flexibleDates: false,
};

type FlightState = {
  activeTab: NavTab;
  otherScreen: "search" | "loading" | "results";
  screen: FlightScreen;
  search: FlightSearch;
  results: Flight[] | null;
  selectedFlight: Flight | null;
  selectedAddons: AddonId[];
  travellers: Traveller[];
  paymentPlan: PaymentPlan;
  bookingId: string | null;

  setActiveTab: (tab: NavTab) => void;
  goToOtherResults: () => void;
  startPackagesSearch: (params: PackageSearchParams) => void;
  backToOtherSearch: () => void;
  setTripType: (tripType: TripType) => void;
  setFrom: (index: number, airportCode: string) => void;
  setTo: (index: number, airportCode: string) => void;
  setDate: (index: number, date: string) => void;
  swapLeg: (index: number) => void;
  setPassengers: (passengers: PassengerCounts) => void;
  setCabinClass: (cabinClass: CabinClass) => void;
  toggleFlexibleDates: () => void;
  runSearch: () => void;
  selectFlight: (flight: Flight) => void;
  confirmFare: () => void;
  toggleAddon: (addon: AddonId) => void;
  confirmAddons: () => void;
  setTravellers: (travellers: Traveller[]) => void;
  confirmTravellers: () => void;
  setPaymentPlan: (plan: PaymentPlan) => void;
  completeBooking: () => void;
  goBack: () => void;
  resetToSearch: () => void;
};

const BACK_MAP: Record<FlightScreen, FlightScreen> = {
  search: "search",
  results: "search",
  fare: "results",
  addons: "fare",
  travellers: "addons",
  payment: "travellers",
  confirmation: "payment",
};

export const useFlightStore = create<FlightState>((set, get) => ({
  activeTab: "packages",
  otherScreen: "search",
  screen: "search",
  search: DEFAULT_SEARCH,
  results: null,
  selectedFlight: null,
  selectedAddons: [],
  travellers: [],
  paymentPlan: "one-time",
  bookingId: null,

  setActiveTab: (tab) => set({ activeTab: tab, otherScreen: "search" }),
  goToOtherResults: () => set({ otherScreen: "results" }),
  startPackagesSearch: (params) => {
    usePackageStore.getState().start(params);
    set({ otherScreen: "loading" });
    setTimeout(() => {
      if (get().otherScreen === "loading") set({ otherScreen: "results" });
    }, 1200);
  },
  backToOtherSearch: () => set({ otherScreen: "search" }),

  setTripType: (tripType) =>
    set((state) => ({ search: { ...state.search, tripType } })),

  setFrom: (index, airportCode) =>
    set((state) => {
      const airport = AIRPORTS.find((a) => a.code === airportCode);
      if (!airport) return state;
      const legs = [...state.search.legs];
      legs[index] = { ...legs[index], from: airport };
      return { search: { ...state.search, legs } };
    }),

  setTo: (index, airportCode) =>
    set((state) => {
      const airport = AIRPORTS.find((a) => a.code === airportCode);
      if (!airport) return state;
      const legs = [...state.search.legs];
      legs[index] = { ...legs[index], to: airport };
      return { search: { ...state.search, legs } };
    }),

  setDate: (index, date) =>
    set((state) => {
      const legs = [...state.search.legs];
      legs[index] = { ...legs[index], date };
      return { search: { ...state.search, legs } };
    }),

  swapLeg: (index) =>
    set((state) => {
      const legs = [...state.search.legs];
      const leg = legs[index];
      if (!leg.to) return state;
      legs[index] = { ...leg, from: leg.to, to: leg.from };
      return { search: { ...state.search, legs } };
    }),

  setPassengers: (passengers) =>
    set((state) => ({ search: { ...state.search, passengers } })),

  setCabinClass: (cabinClass) =>
    set((state) => ({ search: { ...state.search, cabinClass } })),

  toggleFlexibleDates: () =>
    set((state) => ({
      search: { ...state.search, flexibleDates: !state.search.flexibleDates },
    })),

  runSearch: () => {
    const { search } = get();
    const leg = search.legs[0];
    if (!leg.to) return;
    const results = generateFlights(leg.from, leg.to, leg.date, search.cabinClass);
    set({ results, screen: "results" });
  },

  selectFlight: (flight) => set({ selectedFlight: flight, screen: "fare" }),

  confirmFare: () => set({ screen: "addons" }),

  toggleAddon: (addon) =>
    set((state) => ({
      selectedAddons: state.selectedAddons.includes(addon)
        ? state.selectedAddons.filter((a) => a !== addon)
        : [...state.selectedAddons, addon],
    })),

  confirmAddons: () => set({ screen: "travellers" }),

  setTravellers: (travellers) => set({ travellers }),

  confirmTravellers: () => set({ screen: "payment" }),

  setPaymentPlan: (plan) => set({ paymentPlan: plan }),

  completeBooking: () => {
    const id = `WK${Math.floor(100000 + Math.random() * 900000)}`;
    set({ bookingId: id, screen: "confirmation" });
  },

  goBack: () =>
    set((state) => ({ screen: BACK_MAP[state.screen] })),

  resetToSearch: () =>
    set({
      screen: "search",
      results: null,
      selectedFlight: null,
      selectedAddons: [],
      travellers: [],
      paymentPlan: "one-time",
      bookingId: null,
    }),
}));
