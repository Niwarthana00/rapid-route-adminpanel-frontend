export type LicenseClass = 'D' | 'DE';
export type DriverStatus = 'ACTIVE' | 'INACTIVE';
export type DocumentType = 'NIC' | 'LICENSE' | 'MEDICAL' | 'BACKGROUND_CHECK';
export type VerificationStatus = 'VERIFIED' | 'PENDING' | 'REJECTED';

export interface Driver {
  id: string;
  fullName: string;
  nic: string;
  licenseNo: string;
  licenseClass: LicenseClass;
  licenseExpiry: string;
  phone: string;
  emergencyContact: string;
  address: string;
  dob: string;
  gender: 'MALE' | 'FEMALE';
  status: DriverStatus;
  onDuty: boolean;
  assignedVehicle: string | null;
  avatar: string;
  notes?: string;
}

export interface DriverDocument {
  id: string;
  driverId: string;
  driverName: string;
  docType: DocumentType;
  docNo: string;
  issuedAt: string;
  expiresAt: string;
  verification: VerificationStatus;
  verifiedBy?: string;
  verifiedAt?: string;
}

export type FuelType = 'DIESEL' | 'PETROL' | 'CNG' | 'ELECTRIC' | 'HYBRID';
export type VehicleStatus = 'IN_SERVICE' | 'MAINTENANCE' | 'REPAIR' | 'RETIRED';
export type VehicleDocType =
'REVENUE_LICENSE' |
'INSURANCE' |
'FITNESS' |
'EMISSION' |
'ROUTE_PERMIT';

export interface Vehicle {
  id: string;
  registrationNo: string;
  make: string;
  model: string;
  year: number;
  seatingCapacity: number;
  fuelType: FuelType;
  isAc: boolean;
  odometerKm: number;
  status: VehicleStatus;
  depot: string;
  compliance: Record<VehicleDocType, string>;
}

export type MaintenanceType = 'ROUTINE' | 'REPAIR' | 'INSPECTION';

export interface MaintenanceLog {
  id: string;
  serviceDate: string;
  vehicleId: string;
  registrationNo: string;
  type: MaintenanceType;
  odometerKm: number;
  costLkr: number;
  performedBy: string;
  nextServiceDate: string;
  notes: string;
}

export interface DriverAssignment {
  id: string;
  driverId: string;
  driverName: string;
  vehicleId: string;
  registrationNo: string;
  assignedFrom: string;
  assignedTo: string | null;
  isCurrent: boolean;
}

export interface Halt {
  id: string;
  name: string;
  district: string;
  province: string;
  address: string;
  lat: number;
  lng: number;
  isTerminal: boolean;
}

export interface RouteHalt {
  haltId: string;
  haltName: string;
  sequence: number;
  distanceFromOriginKm: number;
  etaMinutes: number;
}

export interface TransitRoute {
  id: string;
  routeNumber: string;
  name: string;
  originHaltId: string;
  originHaltName?: string;
  destinationHaltId: string;
  destinationHaltName?: string;
  distanceKm: number;
  durationMinutes: number;
  isActive: boolean;
  halts: RouteHalt[];
}