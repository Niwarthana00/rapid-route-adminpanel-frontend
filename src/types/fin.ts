export interface FareRule {
  id: string;
  routeId: string;
  routeNumber: string;
  fromHalt: string;
  toHalt: string;
  distanceKm: number;
  baseFareLkr: number;
  perKmRateLkr: number;
  acSurcharge: boolean;
  acSurchargeLkr: number;
  effectiveFrom: string;
  effectiveTo: string | null;
  isActive: boolean;
}

export type PaymentMethod =
'CASH' |
'CARD' |
'ONLINE_BANKING' |
'MOBILE_WALLET' |
'KIOSK';

export type PaymentStatus = 'SUCCESS' | 'PENDING' | 'FAILED' | 'REFUNDED';

export interface Payment {
  id: string;
  txnRef: string;
  bookingRef: string;
  method: PaymentMethod;
  amountLkr: number;
  status: PaymentStatus;
  paidAt: string;
}

export interface TripRevenueFact {
  routeNumber: string;
  routeName: string;
  revenueLkr: number;
  passengers: number;
  avgFareLkr: number;
  occupancyRate: number;
  cancellations: number;
  noShows: number;
}

export interface RevenueTrendPoint {
  label: string;
  revenueLkr: number;
  passengers: number;
}