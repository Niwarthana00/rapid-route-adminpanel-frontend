import axios, { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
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
  HeaderNotification
} from '../types';

import { drivers as mockDrivers, driverDocuments as mockDocuments } from '../data/drivers';
import { vehicles as mockVehicles, maintenanceLogs as mockMaintenanceLogs, driverAssignments as mockAssignments } from '../data/fleet';
import { liveBuses as mockLiveBuses } from '../data/liveFleet';
import { halts as mockHalts, routes as mockRoutes } from '../data/routes';
import { schedules as mockSchedules, trips as mockTrips, tripHaltLogsTRP12 as mockHaltLogs } from '../data/schedules';
import { bookings as mockBookings, passengers as mockPassengers, SEAT_LAYOUT_WP_NA_7741 } from '../data/bookings';
import { fareRules as mockFareRules, payments as mockPayments, revenueFacts as mockRevenueFacts, revenueTrends as mockRevenueTrends } from '../data/finance';
import { auditLogs as mockAuditLogs, systemNotifications as mockNotifications, systemUsers as mockUsers, headerNotifications as mockHeaderNotifications } from '../data/system';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request Interceptor: Attach Auth Token if available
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
      // Unauthorized handling
      console.warn('[API Auth] Session expired or unauthorized');
    }
    return Promise.reject(error);
  }
);

/**
 * Safe API wrapper that calls the real backend with a fallback to mock data
 * when the backend is offline or during frontend development.
 */
async function apiCallWithFallback<T>(
  apiCall: () => Promise<AxiosResponse<T>>,
  fallbackData: T
): Promise<T> {
  try {
    const response = await apiCall();
    return response.data;
  } catch (error) {
    // Gracefully fallback to mock data when network fails
    return fallbackData;
  }
}

// 1. Dashboard API
export const dashboardApi = {
  getSummaryStats: () =>
    apiCallWithFallback(
      () => apiClient.get('/dashboard/summary'),
      {
        activeBuses: mockLiveBuses.length,
        inServiceVehicles: mockVehicles.filter((v) => v.status === 'IN_SERVICE').length,
        todayPassengerCount: 28412,
        passengerCountDelta: '6.4%',
        grossRevenueLkr: 5284600,
        revenueDelta: '3.1%',
        outOfServiceCount: mockVehicles.filter((v) => v.status === 'REPAIR' || v.status === 'MAINTENANCE').length,
        delayedTripsCount: mockTrips.filter((t) => t.status === 'DELAYED').length,
        expiringDocsCount: 4,
      }
    ),
  getLiveFleet: () =>
    apiCallWithFallback(() => apiClient.get<typeof mockLiveBuses>('/dashboard/live-fleet'), mockLiveBuses),
  getActiveTrips: () =>
    apiCallWithFallback(
      () => apiClient.get<Trip[]>('/dashboard/active-trips'),
      mockTrips.filter((t) => ['SCHEDULED', 'BOARDING', 'DEPARTED', 'IN_PROGRESS', 'DELAYED'].includes(t.status))
    ),
  dispatchReplacementBus: (payload: {
    tripId: string;
    vehicleId: string;
    driverId: string;
    haltId: string;
    notificationChannel: string;
    note: string;
  }) =>
    apiCallWithFallback(
      () => apiClient.post('/dashboard/dispatch-replacement', payload),
      { success: true, message: 'Replacement bus dispatched successfully', dispatchId: 'DSP-' + Date.now() }
    ),
};

// 2. Drivers API
export const driversApi = {
  getDrivers: () =>
    apiCallWithFallback(() => apiClient.get<Driver[]>('/drivers'), mockDrivers),
  getDriverById: (id: string) =>
    apiCallWithFallback(
      () => apiClient.get<Driver>(`/drivers/${id}`),
      mockDrivers.find((d) => d.id === id) || mockDrivers[0]
    ),
  createDriver: (driver: Partial<Driver>) =>
    apiCallWithFallback(
      () => apiClient.post<Driver>('/drivers', driver),
      { ...mockDrivers[0], ...driver, id: `D-${Date.now().toString().slice(-4)}` } as Driver
    ),
  updateDriver: (id: string, driver: Partial<Driver>) =>
    apiCallWithFallback(
      () => apiClient.put<Driver>(`/drivers/${id}`, driver),
      { ...mockDrivers[0], ...driver, id } as Driver
    ),
  deleteDriver: (id: string) =>
    apiCallWithFallback(() => apiClient.delete(`/drivers/${id}`), { success: true }),
  getDocuments: (driverId?: string) =>
    apiCallWithFallback(
      () => apiClient.get<DriverDocument[]>('/drivers/documents', { params: { driverId } }),
      driverId ? mockDocuments.filter((doc) => doc.driverId === driverId) : mockDocuments
    ),
  verifyDocument: (docId: string, status: 'VERIFIED' | 'REJECTED', notes?: string) =>
    apiCallWithFallback(
      () => apiClient.post(`/drivers/documents/${docId}/verify`, { status, notes }),
      { success: true, docId, status }
    ),
};

// 3. Fleet & Maintenance API
export const fleetApi = {
  getVehicles: () =>
    apiCallWithFallback(() => apiClient.get<Vehicle[]>('/fleet/vehicles'), mockVehicles),
  getVehicleById: (id: string) =>
    apiCallWithFallback(
      () => apiClient.get<Vehicle>(`/fleet/vehicles/${id}`),
      mockVehicles.find((v) => v.id === id) || mockVehicles[0]
    ),
  createVehicle: (vehicle: Partial<Vehicle>) =>
    apiCallWithFallback(
      () => apiClient.post<Vehicle>('/fleet/vehicles', vehicle),
      { ...mockVehicles[0], ...vehicle, id: `V-${Date.now().toString().slice(-4)}` } as Vehicle
    ),
  updateVehicle: (id: string, vehicle: Partial<Vehicle>) =>
    apiCallWithFallback(
      () => apiClient.put<Vehicle>(`/fleet/vehicles/${id}`, vehicle),
      { ...mockVehicles[0], ...vehicle, id } as Vehicle
    ),
  getMaintenanceLogs: (vehicleId?: string) =>
    apiCallWithFallback(
      () => apiClient.get<MaintenanceLog[]>('/fleet/maintenance', { params: { vehicleId } }),
      vehicleId ? mockMaintenanceLogs.filter((m) => m.vehicleId === vehicleId) : mockMaintenanceLogs
    ),
  createMaintenanceLog: (log: Partial<MaintenanceLog>) =>
    apiCallWithFallback(
      () => apiClient.post<MaintenanceLog>('/fleet/maintenance', log),
      { ...mockMaintenanceLogs[0], ...log, id: `LOG-${Date.now().toString().slice(-4)}` } as MaintenanceLog
    ),
  getDriverAssignments: () =>
    apiCallWithFallback(() => apiClient.get<DriverAssignment[]>('/fleet/assignments'), mockAssignments),
};

// 4. Routes & Halts API
export const routesApi = {
  getRoutes: () =>
    apiCallWithFallback(() => apiClient.get<TransitRoute[]>('/routes'), mockRoutes),
  getRouteById: (id: string) =>
    apiCallWithFallback(
      () => apiClient.get<TransitRoute>(`/routes/${id}`),
      mockRoutes.find((r) => r.id === id) || mockRoutes[0]
    ),
  createRoute: (route: Partial<TransitRoute>) =>
    apiCallWithFallback(
      () => apiClient.post<TransitRoute>('/routes', route),
      { ...mockRoutes[0], ...route, id: `R-${Date.now().toString().slice(-4)}` } as TransitRoute
    ),
  updateRoute: (id: string, route: Partial<TransitRoute>) =>
    apiCallWithFallback(
      () => apiClient.put<TransitRoute>(`/routes/${id}`, route),
      { ...mockRoutes[0], ...route, id } as TransitRoute
    ),
  getHalts: () =>
    apiCallWithFallback(() => apiClient.get<Halt[]>('/halts'), mockHalts),
  createHalt: (halt: Partial<Halt>) =>
    apiCallWithFallback(
      () => apiClient.post<Halt>('/halts', halt),
      { ...mockHalts[0], ...halt, id: `H-${Date.now().toString().slice(-3)}` } as Halt
    ),
};

// 5. Schedules & Timetable API
export const schedulesApi = {
  getSchedules: () =>
    apiCallWithFallback(() => apiClient.get<Schedule[]>('/schedules'), mockSchedules),
  createSchedule: (schedule: Partial<Schedule>) =>
    apiCallWithFallback(
      () => apiClient.post<Schedule>('/schedules', schedule),
      { ...mockSchedules[0], ...schedule, id: `SCH-${Date.now().toString().slice(-4)}` } as Schedule
    ),
  updateSchedule: (id: string, schedule: Partial<Schedule>) =>
    apiCallWithFallback(
      () => apiClient.put<Schedule>(`/schedules/${id}`, schedule),
      { ...mockSchedules[0], ...schedule, id } as Schedule
    ),
  getTrips: () =>
    apiCallWithFallback(() => apiClient.get<Trip[]>('/trips'), mockTrips),
  updateTripStatus: (tripId: string, status: Trip['status'], delayMinutes?: number, delayReason?: string) =>
    apiCallWithFallback(
      () => apiClient.patch(`/trips/${tripId}/status`, { status, delayMinutes, delayReason }),
      { success: true, tripId, status, delayMinutes, delayReason }
    ),
  getTripHaltLogs: (tripRef: string) =>
    apiCallWithFallback(
      () => apiClient.get<TripHaltLog[]>(`/trips/${tripRef}/logs`),
      mockHaltLogs
    ),
};

// 6. Bookings & Passengers API
export const bookingsApi = {
  getBookings: () =>
    apiCallWithFallback(() => apiClient.get<Booking[]>('/bookings'), mockBookings),
  getBookingById: (id: string) =>
    apiCallWithFallback(
      () => apiClient.get<Booking>(`/bookings/${id}`),
      mockBookings.find((b) => b.id === id) || mockBookings[0]
    ),
  createBooking: (booking: Partial<Booking>) =>
    apiCallWithFallback(
      () => apiClient.post<Booking>('/bookings', booking),
      { ...mockBookings[0], ...booking, id: `BK-${Date.now().toString().slice(-4)}`, bookingRef: `RR-BK-${Date.now().toString().slice(-5)}` } as Booking
    ),
  cancelBooking: (id: string, reason: string) =>
    apiCallWithFallback(
      () => apiClient.post(`/bookings/${id}/cancel`, { reason }),
      { success: true, id, status: 'CANCELLED', reason }
    ),
  getSeatLayout: (vehicleId?: string) =>
    apiCallWithFallback(
      () => apiClient.get<Seat[]>('/bookings/seat-map', { params: { vehicleId } }),
      SEAT_LAYOUT_WP_NA_7741
    ),
  getPassengers: () =>
    apiCallWithFallback(() => apiClient.get<Passenger[]>('/passengers'), mockPassengers),
};

// 7. Finance & Fare Rules API
export const financeApi = {
  getFareRules: () =>
    apiCallWithFallback(() => apiClient.get<FareRule[]>('/finance/fare-rules'), mockFareRules),
  createFareRule: (rule: Partial<FareRule>) =>
    apiCallWithFallback(
      () => apiClient.post<FareRule>('/finance/fare-rules', rule),
      { ...mockFareRules[0], ...rule, id: `FR-${Date.now().toString().slice(-3)}` } as FareRule
    ),
  updateFareRule: (id: string, rule: Partial<FareRule>) =>
    apiCallWithFallback(
      () => apiClient.put<FareRule>(`/finance/fare-rules/${id}`, rule),
      { ...mockFareRules[0], ...rule, id } as FareRule
    ),
  getPayments: () =>
    apiCallWithFallback(() => apiClient.get<Payment[]>('/finance/payments'), mockPayments),
  getRevenueFacts: () =>
    apiCallWithFallback(() => apiClient.get<TripRevenueFact[]>('/finance/revenue-facts'), mockRevenueFacts),
  getRevenueTrends: () =>
    apiCallWithFallback(() => apiClient.get<RevenueTrendPoint[]>('/finance/revenue-trends'), mockRevenueTrends),
};

// 8. System & Audit Center API
export const systemApi = {
  getAuditLogs: () =>
    apiCallWithFallback(() => apiClient.get<AuditLog[]>('/system/audit-logs'), mockAuditLogs),
  getNotifications: () =>
    apiCallWithFallback(() => apiClient.get<SystemNotification[]>('/system/notifications'), mockNotifications),
  broadcastNotification: (notification: Partial<SystemNotification>) =>
    apiCallWithFallback(
      () => apiClient.post<SystemNotification>('/system/notifications', notification),
      {
        ...mockNotifications[0],
        ...notification,
        id: `NOTIF-${Date.now().toString().slice(-4)}`,
        status: 'SENT',
        sentAt: new Date().toISOString(),
      } as SystemNotification
    ),
  getUsers: () =>
    apiCallWithFallback(() => apiClient.get<SystemUser[]>('/system/users'), mockUsers),
  getHeaderNotifications: () =>
    apiCallWithFallback(() => apiClient.get<HeaderNotification[]>('/system/header-notifications'), mockHeaderNotifications),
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
