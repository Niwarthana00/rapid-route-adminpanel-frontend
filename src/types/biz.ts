export type TripStatus =
  | 'SCHEDULED'
  | 'BOARDING'
  | 'DEPARTED'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'DELAYED';

export type DayOfWeek = 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT' | 'SUN';

export interface Schedule {
  id: string;
  routeId: string;
  routeNumber: string;
  routeName: string;
  vehicleId: string;
  registrationNo: string;
  driverId: string;
  driverName: string;
  departureTime: string;
  arrivalTime: string;
  daysOfWeek: DayOfWeek[];
  validFrom: string;
  validTo: string;
  isActive: boolean;
}

export interface Trip {
  id: string;
  tripRef: string;
  scheduleId: string;
  routeNumber: string;
  routeName: string;
  registrationNo: string;
  driverName: string;
  status: TripStatus;
  serviceDate: string;
  scheduledDeparture: string;
  departedAt: string | null;
  occupancy: number;
  capacity: number;
  currentHaltIndex: number;
  delayMinutes?: number;
  delayReason?: string;
}

export interface TripHaltLog {
  id: string;
  tripRef: string;
  sequence: number;
  haltName: string;
  arrivedAt: string;
  departedAt: string | null;
  boarded: number;
  alighted: number;
  occupancyAfter: number;
  source: 'IOT_SENSOR' | 'CONDUCTOR' | 'ESTIMATED';
}

export type BookingStatus =
  | 'CONFIRMED'
  | 'PENDING'
  | 'CANCELLED'
  | 'COMPLETED'
  | 'NO_SHOW';

export interface Booking {
  id: string;
  bookingRef: string;
  passengerName: string;
  passengerPhone: string;
  passengerEmail?: string;
  routeNumber: string;
  routeName: string;
  serviceDate: string;
  seatNo: string;
  boardingHalt: string;
  alightingHalt: string;
  fareLkr: number;
  status: BookingStatus;
  bookedAt: string;
  cancelReason?: string;
}

export type SeatType = 'STANDARD' | 'PREMIUM' | 'FRONT_ROW' | 'DISABLED';

export interface Seat {
  seatNo: string;
  type: SeatType;
  booked: boolean;
  passengerName?: string;
}

export type LoyaltyTier = 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM';

export interface Passenger {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  tier: LoyaltyTier;
  totalTrips: number;
  totalSpentLkr: number;
  loyaltyPoints: number;
  joinedAt: string;
}

export interface LiveBus {
  id: string;
  registrationNo: string;
  routeNumber: string;
  routeName?: string;
  driverName: string;
  status: TripStatus;
  speedKmh: number;
  occupancy: number;
  capacity: number;
  currentHaltIndex: number;
  totalHalts: number;
  currentHaltName: string;
  lat: number;
  lng: number;
}