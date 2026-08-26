export interface LiveBus {
  id: string;
  registrationNo: string;
  driverName: string;
  routeNumber: string;
  speedKmh: number;
  currentHaltIndex: number;
  totalHalts: number;
  currentHaltName: string;
  occupancy: number;
  capacity: number;
  lat: number;
  lng: number;
  status: 'IN_PROGRESS' | 'DELAYED' | 'BOARDING' | 'DEPARTED';
}

export const liveBuses: LiveBus[] = [
{ id: 'LB-1', registrationNo: 'WP ND-4829', driverName: 'Nuwan Perera', routeNumber: '138', speedKmh: 34, currentHaltIndex: 4, totalHalts: 6, currentHaltName: 'Nugegoda Super Market', occupancy: 41, capacity: 54, lat: 6.8649, lng: 79.8997, status: 'IN_PROGRESS' },
{ id: 'LB-2', registrationNo: 'WP NE-5512', driverName: 'Sunil Wickramasinghe', routeNumber: '154', speedKmh: 8, currentHaltIndex: 2, totalHalts: 4, currentHaltName: 'Kiribathgoda Bus Stand', occupancy: 46, capacity: 46, lat: 6.9784, lng: 79.9296, status: 'DELAYED' },
{ id: 'LB-3', registrationNo: 'WP NG-7734', driverName: 'Thilina Abeywardena', routeNumber: '100', speedKmh: 46, currentHaltIndex: 2, totalHalts: 3, currentHaltName: 'Moratuwa University', occupancy: 37, capacity: 49, lat: 6.7959, lng: 79.9008, status: 'IN_PROGRESS' },
{ id: 'LB-4', registrationNo: 'WP NK-9908', driverName: 'Lakshman Dissanayake', routeNumber: '001', speedKmh: 62, currentHaltIndex: 2, totalHalts: 4, currentHaltName: 'Peliyagoda Flyover', occupancy: 34, capacity: 40, lat: 6.9605, lng: 79.8907, status: 'DEPARTED' },
{ id: 'LB-5', registrationNo: 'WP NC-1043', driverName: 'Ruwan Jayasinghe', routeNumber: '138', speedKmh: 0, currentHaltIndex: 1, totalHalts: 6, currentHaltName: 'Pettah Central Terminal', occupancy: 18, capacity: 52, lat: 6.9355, lng: 79.8503, status: 'BOARDING' },
{ id: 'LB-6', registrationNo: 'WP NJ-4402', driverName: 'Anusha Weerasinghe', routeNumber: '138', speedKmh: 28, currentHaltIndex: 3, totalHalts: 6, currentHaltName: 'Borella Cemetery', occupancy: 44, capacity: 55, lat: 6.9155, lng: 79.8778, status: 'IN_PROGRESS' },
{ id: 'LB-7', registrationNo: 'WP NF-3390', driverName: 'Chamara Gunasekara', routeNumber: '154', speedKmh: 41, currentHaltIndex: 3, totalHalts: 4, currentHaltName: 'Peliyagoda Flyover', occupancy: 31, capacity: 50, lat: 6.9502, lng: 79.8952, status: 'IN_PROGRESS' }];


export const routePath: [number, number][] = [
[6.9355, 79.8503],
[6.9283, 79.8656],
[6.9155, 79.8778],
[6.8649, 79.8997],
[6.8465, 79.9265],
[6.8412, 79.9653]];