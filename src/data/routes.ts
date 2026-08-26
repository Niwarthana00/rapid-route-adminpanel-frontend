import { Halt, TransitRoute } from '../types/core';

export const halts: Halt[] = [
{ id: 'H-001', name: 'Pettah Central Terminal', district: 'Colombo', province: 'Western', address: 'Bastian Mawatha, Pettah, Colombo 11', lat: 6.9355, lng: 79.8503, isTerminal: true },
{ id: 'H-002', name: 'Maradana Junction', district: 'Colombo', province: 'Western', address: 'Maradana Rd, Colombo 10', lat: 6.9283, lng: 79.8656, isTerminal: false },
{ id: 'H-003', name: 'Borella Cemetery', district: 'Colombo', province: 'Western', address: 'Baseline Rd, Borella', lat: 6.9155, lng: 79.8778, isTerminal: false },
{ id: 'H-004', name: 'Rajagiriya Bridge', district: 'Colombo', province: 'Western', address: 'Sri Jayawardenepura Rd', lat: 6.9095, lng: 79.8944, isTerminal: false },
{ id: 'H-005', name: 'Nugegoda Super Market', district: 'Colombo', province: 'Western', address: 'High Level Rd, Nugegoda', lat: 6.8649, lng: 79.8997, isTerminal: false },
{ id: 'H-006', name: 'Maharagama Clock Tower', district: 'Colombo', province: 'Western', address: 'High Level Rd, Maharagama', lat: 6.8465, lng: 79.9265, isTerminal: false },
{ id: 'H-007', name: 'Kottawa Terminal', district: 'Colombo', province: 'Western', address: 'Horana Rd, Kottawa', lat: 6.8412, lng: 79.9653, isTerminal: true },
{ id: 'H-008', name: 'Kadawatha Interchange', district: 'Gampaha', province: 'Western', address: 'Kandy Rd, Kadawatha', lat: 7.0009, lng: 79.9503, isTerminal: true },
{ id: 'H-009', name: 'Kiribathgoda Bus Stand', district: 'Gampaha', province: 'Western', address: 'Kandy Rd, Kiribathgoda', lat: 6.9784, lng: 79.9296, isTerminal: false },
{ id: 'H-010', name: 'Peliyagoda Flyover', district: 'Gampaha', province: 'Western', address: 'New Kandy Rd, Peliyagoda', lat: 6.9605, lng: 79.8907, isTerminal: false },
{ id: 'H-011', name: 'Moratuwa University', district: 'Colombo', province: 'Western', address: 'Galle Rd, Katubedda', lat: 6.7959, lng: 79.9008, isTerminal: false },
{ id: 'H-012', name: 'Panadura Junction', district: 'Kalutara', province: 'Western', address: 'Galle Rd, Panadura', lat: 6.7132, lng: 79.9073, isTerminal: true },
{ id: 'H-013', name: 'Kandy Goods Shed', district: 'Kandy', province: 'Central', address: 'Station Rd, Kandy', lat: 7.2906, lng: 80.6337, isTerminal: true },
{ id: 'H-014', name: 'Kegalle Town', district: 'Kegalle', province: 'Sabaragamuwa', address: 'Colombo Rd, Kegalle', lat: 7.2513, lng: 80.3464, isTerminal: false },
{ id: 'H-015', name: 'Galle Fort Terminal', district: 'Galle', province: 'Southern', address: 'Main St, Galle', lat: 6.0329, lng: 80.217, isTerminal: true }];


export const routes: TransitRoute[] = [
{
  id: 'R-138',
  routeNumber: '138',
  name: 'Pettah - Maharagama / Kottawa',
  originHaltId: 'H-001',
  destinationHaltId: 'H-007',
  distanceKm: 22.4,
  durationMinutes: 75,
  isActive: true,
  halts: [
  { haltId: 'H-001', haltName: 'Pettah Central Terminal', sequence: 1, distanceFromOriginKm: 0, etaMinutes: 0 },
  { haltId: 'H-002', haltName: 'Maradana Junction', sequence: 2, distanceFromOriginKm: 2.1, etaMinutes: 9 },
  { haltId: 'H-003', haltName: 'Borella Cemetery', sequence: 3, distanceFromOriginKm: 4.8, etaMinutes: 19 },
  { haltId: 'H-005', haltName: 'Nugegoda Super Market', sequence: 4, distanceFromOriginKm: 11.2, etaMinutes: 38 },
  { haltId: 'H-006', haltName: 'Maharagama Clock Tower', sequence: 5, distanceFromOriginKm: 17.6, etaMinutes: 58 },
  { haltId: 'H-007', haltName: 'Kottawa Terminal', sequence: 6, distanceFromOriginKm: 22.4, etaMinutes: 75 }]

},
{
  id: 'R-154',
  routeNumber: '154',
  name: 'Kadawatha - Pettah Express',
  originHaltId: 'H-008',
  destinationHaltId: 'H-001',
  distanceKm: 18.9,
  durationMinutes: 62,
  isActive: true,
  halts: [
  { haltId: 'H-008', haltName: 'Kadawatha Interchange', sequence: 1, distanceFromOriginKm: 0, etaMinutes: 0 },
  { haltId: 'H-009', haltName: 'Kiribathgoda Bus Stand', sequence: 2, distanceFromOriginKm: 4.3, etaMinutes: 15 },
  { haltId: 'H-010', haltName: 'Peliyagoda Flyover', sequence: 3, distanceFromOriginKm: 12.6, etaMinutes: 41 },
  { haltId: 'H-001', haltName: 'Pettah Central Terminal', sequence: 4, distanceFromOriginKm: 18.9, etaMinutes: 62 }]

},
{
  id: 'R-100',
  routeNumber: '100',
  name: 'Panadura - Pettah Coastal',
  originHaltId: 'H-012',
  destinationHaltId: 'H-001',
  distanceKm: 27.6,
  durationMinutes: 88,
  isActive: true,
  halts: [
  { haltId: 'H-012', haltName: 'Panadura Junction', sequence: 1, distanceFromOriginKm: 0, etaMinutes: 0 },
  { haltId: 'H-011', haltName: 'Moratuwa University', sequence: 2, distanceFromOriginKm: 9.8, etaMinutes: 31 },
  { haltId: 'H-001', haltName: 'Pettah Central Terminal', sequence: 3, distanceFromOriginKm: 27.6, etaMinutes: 88 }]

},
{
  id: 'R-001',
  routeNumber: '001',
  name: 'Colombo - Kandy Intercity',
  originHaltId: 'H-001',
  destinationHaltId: 'H-013',
  distanceKm: 116.2,
  durationMinutes: 210,
  isActive: true,
  halts: [
  { haltId: 'H-001', haltName: 'Pettah Central Terminal', sequence: 1, distanceFromOriginKm: 0, etaMinutes: 0 },
  { haltId: 'H-010', haltName: 'Peliyagoda Flyover', sequence: 2, distanceFromOriginKm: 6.4, etaMinutes: 18 },
  { haltId: 'H-014', haltName: 'Kegalle Town', sequence: 3, distanceFromOriginKm: 78.5, etaMinutes: 142 },
  { haltId: 'H-013', haltName: 'Kandy Goods Shed', sequence: 4, distanceFromOriginKm: 116.2, etaMinutes: 210 }]

},
{
  id: 'R-002',
  routeNumber: '002',
  name: 'Colombo - Galle Southern',
  originHaltId: 'H-001',
  destinationHaltId: 'H-015',
  distanceKm: 124.8,
  durationMinutes: 195,
  isActive: false,
  halts: [
  { haltId: 'H-001', haltName: 'Pettah Central Terminal', sequence: 1, distanceFromOriginKm: 0, etaMinutes: 0 },
  { haltId: 'H-011', haltName: 'Moratuwa University', sequence: 2, distanceFromOriginKm: 17.9, etaMinutes: 34 },
  { haltId: 'H-012', haltName: 'Panadura Junction', sequence: 3, distanceFromOriginKm: 27.6, etaMinutes: 52 },
  { haltId: 'H-015', haltName: 'Galle Fort Terminal', sequence: 4, distanceFromOriginKm: 124.8, etaMinutes: 195 }]

}];