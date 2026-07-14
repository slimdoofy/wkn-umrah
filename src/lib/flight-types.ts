export type TripType = "one-way" | "round-trip" | "multi-city";
export type CabinClass = "economy" | "premium-economy" | "business" | "first";

export type Airport = {
  code: string;
  city: string;
  name: string;
  country: string;
};

export type PassengerCounts = {
  adults: number;
  children: number;
  infants: number;
};

export type FlightLeg = {
  from: Airport;
  to: Airport | null;
  date: string | null;
};

export type FlightSearch = {
  tripType: TripType;
  legs: FlightLeg[];
  passengers: PassengerCounts;
  cabinClass: CabinClass;
  flexibleDates: boolean;
};

export type FlightSegment = {
  from: Airport;
  to: Airport;
  departTime: string;
  arriveTime: string;
  durationMinutes: number;
};

export type Flight = {
  id: string;
  airline: string;
  airlineCode: string;
  flightNumber: string;
  from: Airport;
  to: Airport;
  departTime: string;
  arriveTime: string;
  durationMinutes: number;
  stops: number;
  price: number;
  cabinClass: CabinClass;
  tags: ("cheapest" | "fastest")[];
  refundable: boolean;
  segments: FlightSegment[];
  layoverCity?: string;
  layoverMinutes?: number;
  baggage: string;
  classCode: string;
};

export type AddonId = string;

export type Traveller = {
  id: string;
  title: string;
  firstName: string;
  middleName: string;
  lastName: string;
  dateOfBirth: string;
  gender: "male" | "female";
  nationality: string;
  mobileCountryCode: string;
  mobileNumber: string;
  email: string;
  passportNumber: string;
  passportExpiry: string;
  passportCountry: string;
};

export type PaymentPlan = "one-time" | "pay-small-small";

export type RoomOption = {
  id: string;
  name: string;
  guests: number;
  bed: string;
  refundable: boolean;
  pricePerNight: number;
  image: string;
};

export type Hotel = {
  id: string;
  name: string;
  location: string;
  city: string;
  rating: number;
  ratingLabel: string;
  reviewCount: number;
  amenities: string[];
  image: string;
  pricePerNight: number;
  description: string;
  rooms: RoomOption[];
};
