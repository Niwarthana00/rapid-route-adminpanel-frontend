import { Booking, Passenger, Seat, SeatType } from '../types/biz';

export const bookings: Booking[] = [
{ id: 'B-1', bookingRef: 'RR-8842019', passengerName: 'Amali Rodrigo', passengerPhone: '+94 71 220 8891', routeNumber: '138', routeName: 'Pettah - Maharagama / Kottawa', serviceDate: '2026-08-25', seatNo: '12A', boardingHalt: 'Pettah Central Terminal', alightingHalt: 'Nugegoda Super Market', fareLkr: 145, status: 'CONFIRMED', bookedAt: '2026-08-24T19:42:00' },
{ id: 'B-2', bookingRef: 'RR-8842020', passengerName: 'Dinesh Kumar', passengerPhone: '+94 76 118 3320', routeNumber: '154', routeName: 'Kadawatha - Pettah Express', serviceDate: '2026-08-25', seatNo: '04B', boardingHalt: 'Kadawatha Interchange', alightingHalt: 'Pettah Central Terminal', fareLkr: 210, status: 'COMPLETED', bookedAt: '2026-08-24T20:11:00' },
{ id: 'B-3', bookingRef: 'RR-8842021', passengerName: 'Shanika Perera', passengerPhone: '+94 70 445 2201', routeNumber: '001', routeName: 'Colombo - Kandy Intercity', serviceDate: '2026-08-25', seatNo: '18C', boardingHalt: 'Pettah Central Terminal', alightingHalt: 'Kandy Goods Shed', fareLkr: 1_480, status: 'CONFIRMED', bookedAt: '2026-08-23T09:05:00' },
{ id: 'B-4', bookingRef: 'RR-8842022', passengerName: 'Ravindu Silva', passengerPhone: '+94 77 990 4412', routeNumber: '100', routeName: 'Panadura - Pettah Coastal', serviceDate: '2026-08-25', seatNo: '09A', boardingHalt: 'Panadura Junction', alightingHalt: 'Moratuwa University', fareLkr: 175, status: 'NO_SHOW', bookedAt: '2026-08-24T22:38:00' },
{ id: 'B-5', bookingRef: 'RR-8842023', passengerName: 'Nadeesha Fernando', passengerPhone: '+94 71 883 0021', routeNumber: '138', routeName: 'Pettah - Maharagama / Kottawa', serviceDate: '2026-08-25', seatNo: '22D', boardingHalt: 'Borella Cemetery', alightingHalt: 'Kottawa Terminal', fareLkr: 190, status: 'PENDING', bookedAt: '2026-08-25T06:02:00' },
{ id: 'B-6', bookingRef: 'RR-8842024', passengerName: 'Tharindu Jayawardena', passengerPhone: '+94 76 334 1180', routeNumber: '001', routeName: 'Colombo - Kandy Intercity', serviceDate: '2026-08-26', seatNo: '02A', boardingHalt: 'Pettah Central Terminal', alightingHalt: 'Kegalle Town', fareLkr: 980, status: 'CONFIRMED', bookedAt: '2026-08-25T07:14:00' },
{ id: 'B-7', bookingRef: 'RR-8842025', passengerName: 'Hiruni Wijesinghe', passengerPhone: '+94 70 220 5567', routeNumber: '154', routeName: 'Kadawatha - Pettah Express', serviceDate: '2026-08-25', seatNo: '15B', boardingHalt: 'Kiribathgoda Bus Stand', alightingHalt: 'Pettah Central Terminal', fareLkr: 160, status: 'CANCELLED', bookedAt: '2026-08-24T18:20:00', cancelReason: 'Passenger requested refund — schedule change.' },
{ id: 'B-8', bookingRef: 'RR-8842026', passengerName: 'Kavinda Bandara', passengerPhone: '+94 77 445 9908', routeNumber: '138', routeName: 'Pettah - Maharagama / Kottawa', serviceDate: '2026-08-25', seatNo: '07C', boardingHalt: 'Maradana Junction', alightingHalt: 'Maharagama Clock Tower', fareLkr: 155, status: 'COMPLETED', bookedAt: '2026-08-24T17:48:00' },
{ id: 'B-9', bookingRef: 'RR-8842027', passengerName: 'Sachini Herath', passengerPhone: '+94 71 662 7734', routeNumber: '100', routeName: 'Panadura - Pettah Coastal', serviceDate: '2026-08-26', seatNo: '11D', boardingHalt: 'Panadura Junction', alightingHalt: 'Pettah Central Terminal', fareLkr: 245, status: 'CONFIRMED', bookedAt: '2026-08-25T08:31:00' },
{ id: 'B-10', bookingRef: 'RR-8842028', passengerName: 'Mohamed Rizwan', passengerPhone: '+94 76 771 4402', routeNumber: '001', routeName: 'Colombo - Kandy Intercity', serviceDate: '2026-08-27', seatNo: '21A', boardingHalt: 'Peliyagoda Flyover', alightingHalt: 'Kandy Goods Shed', fareLkr: 1_320, status: 'PENDING', bookedAt: '2026-08-25T09:10:00' },
{ id: 'B-11', bookingRef: 'RR-8842029', passengerName: 'Chathuri Silva', passengerPhone: '+94 70 118 2290', routeNumber: '138', routeName: 'Pettah - Maharagama / Kottawa', serviceDate: '2026-08-25', seatNo: '16B', boardingHalt: 'Pettah Central Terminal', alightingHalt: 'Kottawa Terminal', fareLkr: 205, status: 'CONFIRMED', bookedAt: '2026-08-25T05:12:00' },
{ id: 'B-12', bookingRef: 'RR-8842030', passengerName: 'Asela Gunawardena', passengerPhone: '+94 77 220 6612', routeNumber: '154', routeName: 'Kadawatha - Pettah Express', serviceDate: '2026-08-25', seatNo: '19C', boardingHalt: 'Kadawatha Interchange', alightingHalt: 'Peliyagoda Flyover', fareLkr: 130, status: 'COMPLETED', bookedAt: '2026-08-24T21:02:00' }];


const seatTypeFor = (row: number, col: number): SeatType => {
  if (row === 1) return 'FRONT_ROW';
  if (row === 2 && col === 0) return 'DISABLED';
  if (row <= 4) return 'PREMIUM';
  return 'STANDARD';
};

const bookedSeats = new Set([
'01A', '01B', '02A', '03C', '03D', '04B', '05A', '05B', '06C', '07A', '07C',
'08D', '09A', '09B', '10C', '11A', '12A', '12B', '13D', '14A', '15B', '16B']
);

const seatHolders: Record<string, string> = {
  '12A': 'Amali Rodrigo',
  '04B': 'Dinesh Kumar',
  '16B': 'Chathuri Silva',
  '07C': 'Kavinda Bandara',
  '09A': 'Ravindu Silva'
};

export const seatMap: Seat[] = Array.from({ length: 14 }).flatMap((_, rowIdx) => {
  const row = rowIdx + 1;
  return ['A', 'B', 'C', 'D'].map((letter, col) => {
    const seatNo = `${String(row).padStart(2, '0')}${letter}`;
    const booked = bookedSeats.has(seatNo);
    return {
      seatNo,
      type: seatTypeFor(row, col),
      booked,
      passengerName: booked ? seatHolders[seatNo] : undefined
    };
  });
});

export const passengers: Passenger[] = [
{ id: 'P-2001', fullName: 'Amali Rodrigo', phone: '+94 71 220 8891', email: 'amali.r@mail.lk', tier: 'PLATINUM', totalTrips: 412, totalSpentLkr: 84_620, loyaltyPoints: 8_940, joinedAt: '2022-04-18' },
{ id: 'P-2002', fullName: 'Dinesh Kumar', phone: '+94 76 118 3320', email: 'dinesh.k@mail.lk', tier: 'GOLD', totalTrips: 268, totalSpentLkr: 61_440, loyaltyPoints: 5_120, joinedAt: '2023-01-09' },
{ id: 'P-2003', fullName: 'Shanika Perera', phone: '+94 70 445 2201', email: 'shanika.p@mail.lk', tier: 'GOLD', totalTrips: 96, totalSpentLkr: 128_900, loyaltyPoints: 4_780, joinedAt: '2023-08-22' },
{ id: 'P-2004', fullName: 'Ravindu Silva', phone: '+94 77 990 4412', email: 'ravindu.s@mail.lk', tier: 'SILVER', totalTrips: 74, totalSpentLkr: 18_220, loyaltyPoints: 1_640, joinedAt: '2024-11-02' },
{ id: 'P-2005', fullName: 'Nadeesha Fernando', phone: '+94 71 883 0021', email: 'nadeesha.f@mail.lk', tier: 'BRONZE', totalTrips: 21, totalSpentLkr: 4_180, loyaltyPoints: 310, joinedAt: '2026-02-14' },
{ id: 'P-2006', fullName: 'Tharindu Jayawardena', phone: '+94 76 334 1180', email: 'tharindu.j@mail.lk', tier: 'PLATINUM', totalTrips: 356, totalSpentLkr: 216_500, loyaltyPoints: 11_240, joinedAt: '2021-09-30' },
{ id: 'P-2007', fullName: 'Hiruni Wijesinghe', phone: '+94 70 220 5567', email: 'hiruni.w@mail.lk', tier: 'SILVER', totalTrips: 118, totalSpentLkr: 26_740, loyaltyPoints: 2_180, joinedAt: '2024-03-17' },
{ id: 'P-2008', fullName: 'Kavinda Bandara', phone: '+94 77 445 9908', email: 'kavinda.b@mail.lk', tier: 'BRONZE', totalTrips: 34, totalSpentLkr: 6_910, loyaltyPoints: 540, joinedAt: '2025-12-05' },
{ id: 'P-2009', fullName: 'Sachini Herath', phone: '+94 71 662 7734', email: 'sachini.h@mail.lk', tier: 'GOLD', totalTrips: 204, totalSpentLkr: 58_330, loyaltyPoints: 4_460, joinedAt: '2023-05-11' },
{ id: 'P-2010', fullName: 'Mohamed Rizwan', phone: '+94 76 771 4402', email: 'm.rizwan@mail.lk', tier: 'SILVER', totalTrips: 88, totalSpentLkr: 71_150, loyaltyPoints: 2_990, joinedAt: '2024-07-28' }];