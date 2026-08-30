import { FareRule, Payment, RevenueTrendPoint, TripRevenueFact } from '../types/fin';

export const fareRules: FareRule[] = [
    { id: 'FR-101', routeId: 'R-138', routeNumber: '138', fromHalt: 'Pettah Central Terminal', toHalt: 'Nugegoda Super Market', distanceKm: 11.2, baseFareLkr: 60, perKmRateLkr: 7.6, acSurcharge: true, acSurchargeLkr: 35, effectiveFrom: '2026-01-01', effectiveTo: null, isActive: true },
    { id: 'FR-102', routeId: 'R-138', routeNumber: '138', fromHalt: 'Pettah Central Terminal', toHalt: 'Kottawa Terminal', distanceKm: 22.4, baseFareLkr: 60, perKmRateLkr: 7.2, acSurcharge: true, acSurchargeLkr: 45, effectiveFrom: '2026-01-01', effectiveTo: null, isActive: true },
    { id: 'FR-103', routeId: 'R-138', routeNumber: '138', fromHalt: 'Borella Cemetery', toHalt: 'Maharagama Clock Tower', distanceKm: 12.8, baseFareLkr: 55, perKmRateLkr: 7.4, acSurcharge: false, acSurchargeLkr: 0, effectiveFrom: '2026-01-01', effectiveTo: null, isActive: true },
    { id: 'FR-104', routeId: 'R-154', routeNumber: '154', fromHalt: 'Kadawatha Interchange', toHalt: 'Pettah Central Terminal', distanceKm: 18.9, baseFareLkr: 70, perKmRateLkr: 7.9, acSurcharge: true, acSurchargeLkr: 40, effectiveFrom: '2026-02-01', effectiveTo: null, isActive: true },
    { id: 'FR-105', routeId: 'R-154', routeNumber: '154', fromHalt: 'Kiribathgoda Bus Stand', toHalt: 'Pettah Central Terminal', distanceKm: 14.6, baseFareLkr: 65, perKmRateLkr: 7.5, acSurcharge: true, acSurchargeLkr: 30, effectiveFrom: '2026-02-01', effectiveTo: null, isActive: true },
    { id: 'FR-106', routeId: 'R-100', routeNumber: '100', fromHalt: 'Panadura Junction', toHalt: 'Pettah Central Terminal', distanceKm: 27.6, baseFareLkr: 75, perKmRateLkr: 7.1, acSurcharge: false, acSurchargeLkr: 0, effectiveFrom: '2026-01-01', effectiveTo: null, isActive: true },
    { id: 'FR-107', routeId: 'R-001', routeNumber: '001', fromHalt: 'Pettah Central Terminal', toHalt: 'Kandy Goods Shed', distanceKm: 116.2, baseFareLkr: 220, perKmRateLkr: 11.4, acSurcharge: true, acSurchargeLkr: 180, effectiveFrom: '2026-03-01', effectiveTo: null, isActive: true },
    { id: 'FR-108', routeId: 'R-001', routeNumber: '001', fromHalt: 'Pettah Central Terminal', toHalt: 'Kegalle Town', distanceKm: 78.5, baseFareLkr: 200, perKmRateLkr: 10.6, acSurcharge: true, acSurchargeLkr: 140, effectiveFrom: '2026-03-01', effectiveTo: null, isActive: true },
    { id: 'FR-109', routeId: 'R-002', routeNumber: '002', fromHalt: 'Pettah Central Terminal', toHalt: 'Galle Fort Terminal', distanceKm: 124.8, baseFareLkr: 240, perKmRateLkr: 10.9, acSurcharge: true, acSurchargeLkr: 190, effectiveFrom: '2026-06-01', effectiveTo: '2026-08-31', isActive: false }];


export const payments: Payment[] = [
    { id: 'PAY-1', txnRef: 'TXN-99120441', bookingRef: 'RR-8842019', method: 'MOBILE_WALLET', amountLkr: 145, status: 'SUCCESS', paidAt: '2026-08-24T19:43:00' },
    { id: 'PAY-2', txnRef: 'TXN-99120442', bookingRef: 'RR-8842020', method: 'CARD', amountLkr: 210, status: 'SUCCESS', paidAt: '2026-08-24T20:12:00' },
    { id: 'PAY-3', txnRef: 'TXN-99120443', bookingRef: 'RR-8842021', method: 'ONLINE_BANKING', amountLkr: 1_480, status: 'SUCCESS', paidAt: '2026-08-23T09:07:00' },
    { id: 'PAY-4', txnRef: 'TXN-99120444', bookingRef: 'RR-8842022', method: 'CASH', amountLkr: 175, status: 'SUCCESS', paidAt: '2026-08-24T22:40:00' },
    { id: 'PAY-5', txnRef: 'TXN-99120445', bookingRef: 'RR-8842023', method: 'MOBILE_WALLET', amountLkr: 190, status: 'PENDING', paidAt: '2026-08-25T06:03:00' },
    { id: 'PAY-6', txnRef: 'TXN-99120446', bookingRef: 'RR-8842024', method: 'CARD', amountLkr: 980, status: 'SUCCESS', paidAt: '2026-08-25T07:15:00' },
    { id: 'PAY-7', txnRef: 'TXN-99120447', bookingRef: 'RR-8842025', method: 'CARD', amountLkr: 160, status: 'REFUNDED', paidAt: '2026-08-24T18:22:00' },
    { id: 'PAY-8', txnRef: 'TXN-99120448', bookingRef: 'RR-8842026', method: 'KIOSK', amountLkr: 155, status: 'SUCCESS', paidAt: '2026-08-24T17:50:00' },
    { id: 'PAY-9', txnRef: 'TXN-99120449', bookingRef: 'RR-8842027', method: 'ONLINE_BANKING', amountLkr: 245, status: 'SUCCESS', paidAt: '2026-08-25T08:33:00' },
    { id: 'PAY-10', txnRef: 'TXN-99120450', bookingRef: 'RR-8842028', method: 'MOBILE_WALLET', amountLkr: 1_320, status: 'FAILED', paidAt: '2026-08-25T09:12:00' },
    { id: 'PAY-11', txnRef: 'TXN-99120451', bookingRef: 'RR-8842029', method: 'CASH', amountLkr: 205, status: 'SUCCESS', paidAt: '2026-08-25T05:14:00' },
    { id: 'PAY-12', txnRef: 'TXN-99120452', bookingRef: 'RR-8842030', method: 'KIOSK', amountLkr: 130, status: 'SUCCESS', paidAt: '2026-08-24T21:04:00' }];


export const tripRevenue: TripRevenueFact[] = [
    { routeNumber: '138', routeName: 'Pettah - Maharagama / Kottawa', revenueLkr: 1_842_400, passengers: 10_240, avgFareLkr: 179.9, occupancyRate: 82.4, cancellations: 128, noShows: 64 },
    { routeNumber: '154', routeName: 'Kadawatha - Pettah Express', revenueLkr: 1_296_800, passengers: 7_120, avgFareLkr: 182.1, occupancyRate: 76.8, cancellations: 96, noShows: 41 },
    { routeNumber: '100', routeName: 'Panadura - Pettah Coastal', revenueLkr: 984_600, passengers: 5_480, avgFareLkr: 179.7, occupancyRate: 68.2, cancellations: 74, noShows: 38 },
    { routeNumber: '001', routeName: 'Colombo - Kandy Intercity', revenueLkr: 2_418_900, passengers: 1_940, avgFareLkr: 1_246.9, occupancyRate: 91.6, cancellations: 42, noShows: 12 },
    { routeNumber: '002', routeName: 'Colombo - Galle Southern', revenueLkr: 612_300, passengers: 520, avgFareLkr: 1_177.5, occupancyRate: 54.1, cancellations: 31, noShows: 9 }];


export const revenueTrend: RevenueTrendPoint[] = [
    { label: 'Mon', revenueLkr: 984_200, passengers: 4_120 },
    { label: 'Tue', revenueLkr: 1_042_800, passengers: 4_380 },
    { label: 'Wed', revenueLkr: 1_118_400, passengers: 4_610 },
    { label: 'Thu', revenueLkr: 1_064_900, passengers: 4_490 },
    { label: 'Fri', revenueLkr: 1_284_600, passengers: 5_240 },
    { label: 'Sat', revenueLkr: 892_100, passengers: 3_710 },
    { label: 'Sun', revenueLkr: 726_500, passengers: 3_020 }];


export const paymentMix = [
    { method: 'MOBILE_WALLET', value: 34, color: '#2563EB' },
    { method: 'CASH', value: 26, color: '#0F172A' },
    { method: 'CARD', value: 21, color: '#64748B' },
    { method: 'ONLINE_BANKING', value: 12, color: '#93C5FD' },
    { method: 'KIOSK', value: 7, color: '#CBD5E1' }];


export const occupancyHeatmap: { route: string; slots: number[]; }[] = [
    { route: '138', slots: [42, 68, 94, 88, 61, 54, 72, 96, 81, 44] },
    { route: '154', slots: [38, 62, 89, 84, 57, 49, 66, 91, 77, 40] },
    { route: '100', slots: [31, 54, 78, 71, 48, 42, 58, 82, 69, 35] },
    { route: '001', slots: [64, 82, 96, 92, 88, 84, 90, 97, 86, 71] },
    { route: '002', slots: [22, 38, 54, 49, 41, 36, 45, 58, 47, 28] }];