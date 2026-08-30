import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios';
import {
  Driver,
  DriverDocument,
  Vehicle,
  MaintenanceLog,
  DriverAssignment,
  Halt,
  TransitRoute,
  Schedule,
  Trip,
  TripHaltLog,
  Booking,
  Seat,
  Passenger,
  FareRule,
  Payment,
  TripRevenueFact,
  RevenueTrendPoint,
  AuditLog,
  SystemNotification,
  SystemUser,
  HeaderNotification,
  LiveBus,
} from '../types';

const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

export const api = apiClient;

// Request Interceptor: Attach Auth Token if present
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('rapid_route_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Error handling
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      console.warn('[API Auth] Session expired or unauthorized');
    }
    return Promise.reject(error);
  }
);

function unwrap<T>(r: AxiosResponse<any>): T {
  if (r.data && typeof r.data === 'object' && 'data' in r.data && r.data.data !== undefined) {
    return r.data.data as T;
  }
  return r.data as T;
}

/**
 * Standard API call helper that unwraps { success: true, data: [...] } responses
 * or returns direct response arrays/objects.
 */
async function callApi<T>(
  apiCall: () => Promise<AxiosResponse<any>>,
  fallback: T
): Promise<T> {
  try {
    const response = await apiCall();
    if (response.data !== undefined && response.data !== null) {
      if (
        typeof response.data === 'object' &&
        'data' in response.data &&
        response.data.data !== undefined
      ) {
        return response.data.data as T;
      }
      return response.data as T;
    }
    return fallback;
  } catch (error) {
    console.error('[API Network Error]:', error);
    return fallback;
  }
}

// 1. Dashboard API
export const dashboardApi = {
  getSummaryStats: () =>
    callApi(
      () => apiClient.get('/dashboard/summary'),
      {
        activeBuses: 0,
        inServiceVehicles: 0,
        todayPassengerCount: 0,
        passengerCountDelta: '0%',
        grossRevenueLkr: 0,
        revenueDelta: '0%',
        outOfServiceCount: 0,
        delayedTripsCount: 0,
        expiringDocsCount: 0,
      }
    ),
  getLiveFleet: () => callApi(() => apiClient.get<LiveBus[]>('/dashboard/live-fleet'), [] as LiveBus[]),
  getActiveTrips: () => callApi(() => apiClient.get<Trip[]>('/dashboard/active-trips'), [] as Trip[]),
  dispatchReplacementBus: (payload: {
    tripId: string;
    vehicleId: string;
    driverId: string;
    haltId?: string;
    notificationChannel?: string;
    note?: string;
  }) =>
    apiClient.post('/dashboard/dispatch-replacement', payload).then(unwrap),
};

// 2. Drivers API
export const driversApi = {
  getDrivers: (params?: { status?: string; search?: string }) =>
    callApi(() => apiClient.get<Driver[]>('/drivers', { params }), [] as Driver[]),
  getDriverById: (id: string) =>
    apiClient.get<Driver>(`/drivers/${id}`).then((r) => unwrap<Driver>(r)),
  createDriver: (driver: Partial<Driver>) =>
    apiClient.post<Driver>('/drivers', driver).then((r) => unwrap<Driver>(r)),
  updateDriver: (id: string, driver: Partial<Driver>) =>
    apiClient.put<Driver>(`/drivers/${id}`, driver).then((r) => unwrap<Driver>(r)),
  deleteDriver: (id: string) =>
    apiClient.delete(`/drivers/${id}`).then((r) => unwrap<any>(r)),
  getDocuments: (driverId?: string) =>
    callApi(() => apiClient.get<DriverDocument[]>('/drivers/documents', { params: { driverId } }), [] as DriverDocument[]),
  verifyDocument: (docId: string, status: 'VERIFIED' | 'REJECTED', verifiedBy?: string) =>
    apiClient.post(`/drivers/documents/${docId}/verify`, { status, verifiedBy }).then(unwrap),
};

// 3. Fleet & Maintenance API
export const fleetApi = {
  getVehicles: () => callApi(() => apiClient.get<Vehicle[]>('/fleet/vehicles'), [] as Vehicle[]),
  getVehicleById: (id: string) =>
    apiClient.get<Vehicle>(`/fleet/vehicles/${id}`).then((r) => unwrap<Vehicle>(r)),
  createVehicle: (vehicle: Partial<Vehicle>) =>
    apiClient.post<Vehicle>('/fleet/vehicles', vehicle).then((r) => unwrap<Vehicle>(r)),
  updateVehicle: (id: string, vehicle: Partial<Vehicle>) =>
    apiClient.put<Vehicle>(`/fleet/vehicles/${id}`, vehicle).then((r) => unwrap<Vehicle>(r)),
  getMaintenanceLogs: (vehicleId?: string) =>
    callApi(() => apiClient.get<MaintenanceLog[]>('/fleet/maintenance', { params: { vehicleId } }), [] as MaintenanceLog[]),
  createMaintenanceLog: (log: Partial<MaintenanceLog>) =>
    apiClient.post<MaintenanceLog>('/fleet/maintenance', log).then((r) => unwrap<MaintenanceLog>(r)),
  getDriverAssignments: () =>
    callApi(() => apiClient.get<DriverAssignment[]>('/fleet/assignments'), [] as DriverAssignment[]),
};

// 4. Routes & Halts API
export const routesApi = {
  getRoutes: () => callApi(() => apiClient.get<TransitRoute[]>('/routes'), [] as TransitRoute[]),
  getRouteById: (id: string) =>
    apiClient.get<TransitRoute>(`/routes/${id}`).then((r) => unwrap<TransitRoute>(r)),
  createRoute: (route: Partial<TransitRoute>) =>
    apiClient.post<TransitRoute>('/routes', route).then((r) => unwrap<TransitRoute>(r)),
  updateRoute: (id: string, route: Partial<TransitRoute>) =>
    apiClient.put<TransitRoute>(`/routes/${id}`, route).then((r) => unwrap<TransitRoute>(r)),
  getHalts: () => callApi(() => apiClient.get<Halt[]>('/halts'), [] as Halt[]),
  createHalt: (halt: Partial<Halt>) =>
    apiClient.post<Halt>('/halts', halt).then((r) => unwrap<Halt>(r)),
};

// 5. Schedules & Trips API
export const schedulesApi = {
  getSchedules: () => callApi(() => apiClient.get<Schedule[]>('/schedules'), [] as Schedule[]),
  createSchedule: (schedule: Partial<Schedule>) =>
    apiClient.post<Schedule>('/schedules', schedule).then((r) => unwrap<Schedule>(r)),
  updateSchedule: (id: string, schedule: Partial<Schedule>) =>
    apiClient.put<Schedule>(`/schedules/${id}`, schedule).then((r) => unwrap<Schedule>(r)),
  getTrips: (params?: { status?: string; date?: string; routeId?: string }) =>
    callApi(() => apiClient.get<Trip[]>('/trips', { params }), [] as Trip[]),
  updateTripStatus: (tripId: string, status: Trip['status'], delayMinutes?: number, delayReason?: string) =>
    apiClient.patch(`/trips/${tripId}/status`, { status, delayMinutes, delayReason }).then(unwrap),
  getTripHaltLogs: (tripRef: string) =>
    callApi(() => apiClient.get<TripHaltLog[]>(`/trips/${tripRef}/logs`), [] as TripHaltLog[]),
};

// 6. Bookings & Passengers API
export const bookingsApi = {
  getBookings: (params?: { search?: string; status?: string }) =>
    callApi(() => apiClient.get<Booking[]>('/bookings', { params }), [] as Booking[]),
  getBookingById: (id: string) =>
    apiClient.get<Booking>(`/bookings/${id}`).then((r) => unwrap<Booking>(r)),
  createBooking: (booking: {
    passengerName: string;
    passengerPhone: string;
    passengerEmail?: string;
    tripId: string;
    boardingHaltId: string;
    alightingHaltId: string;
    seatNo: string;
    fareLkr: number;
  }) => apiClient.post<Booking>('/bookings', booking).then((r) => unwrap<Booking>(r)),
  cancelBooking: (id: string, reason: string) =>
    apiClient.post(`/bookings/${id}/cancel`, { reason }).then(unwrap),
  getSeatLayout: (vehicleId?: string) =>
    callApi(() => apiClient.get<Seat[]>('/bookings/seat-map', { params: { vehicleId } }), [] as Seat[]),
  getPassengers: () => callApi(() => apiClient.get<Passenger[]>('/passengers'), [] as Passenger[]),
};

// 7. Finance & Fare Rules API
export const financeApi = {
  getFareRules: () => callApi(() => apiClient.get<FareRule[]>('/finance/fare-rules'), [] as FareRule[]),
  createFareRule: (rule: Partial<FareRule>) =>
    apiClient.post<FareRule>('/finance/fare-rules', rule).then((r) => unwrap<FareRule>(r)),
  updateFareRule: (id: string, rule: Partial<FareRule>) =>
    apiClient.put<FareRule>(`/finance/fare-rules/${id}`, rule).then((r) => unwrap<FareRule>(r)),
  getPayments: () => callApi(() => apiClient.get<Payment[]>('/finance/payments'), [] as Payment[]),
  getRevenueFacts: () => callApi(() => apiClient.get<TripRevenueFact[]>('/finance/revenue-facts'), [] as TripRevenueFact[]),
  getRevenueTrends: (days = 7) =>
    callApi(() => apiClient.get<RevenueTrendPoint[]>('/finance/revenue-trends', { params: { days } }), [] as RevenueTrendPoint[]),
};

// 8. System & Audit Center API
export const systemApi = {
  getAuditLogs: () => callApi(() => apiClient.get<AuditLog[]>('/system/audit-logs'), [] as AuditLog[]),
  getNotifications: () => callApi(() => apiClient.get<SystemNotification[]>('/system/notifications'), [] as SystemNotification[]),
  broadcastNotification: (notification: Partial<SystemNotification>) =>
    apiClient.post<SystemNotification>('/system/notifications', notification).then((r) => unwrap<SystemNotification>(r)),
  getUsers: () => callApi(() => apiClient.get<SystemUser[]>('/system/users'), [] as SystemUser[]),
  getHeaderNotifications: () =>
    callApi(() => apiClient.get<HeaderNotification[]>('/system/header-notifications'), [] as HeaderNotification[]),
};

export default {
  dashboard: dashboardApi,
  drivers: driversApi,
  fleet: fleetApi,
  routes: routesApi,
  schedules: schedulesApi,
  bookings: bookingsApi,
  finance: financeApi,
  system: systemApi,
};
