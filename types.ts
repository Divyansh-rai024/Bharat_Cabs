
export type UserRole = 'CUSTOMER' | 'DRIVER' | 'ADMIN';

export enum VehicleType {
  HATCHBACK = 'HATCHBACK',
  SEDAN = 'SEDAN',
  SUV = 'SUV'
}

export enum RideStatus {
  CREATED = 'CREATED',
  ACCEPTED = 'ACCEPTED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export enum BookingType {
  SEAT = 'SEAT',
  FULL = 'FULL'
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  role: UserRole;
  avatar?: string;
  rating?: number;
}

export interface DriverProfile extends User {
  licenseNumber: string;
  vehicleRegNo: string;
  vehicleType: VehicleType;
  availableSeats: number;
  isVerified: boolean;
  totalRides: number;
}

export interface Ride {
  id: string;
  driverId?: string;
  customerId?: string;
  origin: string;
  destination: string;
  fare: number;
  status: RideStatus;
  bookingType: BookingType;
  seatsBooked: number;
  timestamp: string;
  otp?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING';
  read: boolean;
  time: string;
}
