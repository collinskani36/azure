// Mock data for the apartment management app
// TODO: connect to backend (Supabase)

import listing1 from "@/assets/listing-1.jpg";
import listing2 from "@/assets/listing-2.jpg";
import listing3 from "@/assets/listing-3.jpg";
import listing4 from "@/assets/listing-4.jpg";
import amenityPool from "@/assets/amenity-pool.jpg";
import amenityHall from "@/assets/amenity-hall.jpg";
import amenityRooftop from "@/assets/amenity-rooftop.jpg";

export interface Unit {
  id: string;
  name: string;
  floor: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  ownerId?: string;
  tenantId?: string;
  status: "occupied" | "vacant" | "maintenance";
}

export interface Listing {
  id: string;
  unitId: string;
  title: string;
  description: string;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  image: string;
  images: string[];
  guests: number;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
}

export interface Amenity {
  id: string;
  name: string;
  description: string;
  pricePerHour: number;
  image: string;
  capacity: number;
  available: boolean;
}

export interface Booking {
  id: string;
  listingId?: string;
  amenityId?: string;
  guestName: string;
  checkIn: string;
  checkOut: string;
  status: "confirmed" | "pending" | "cancelled";
  total: number;
}

export interface Bill {
  id: string;
  unitId: string;
  description: string;
  amount: number;
  dueDate: string;
  status: "paid" | "pending" | "overdue";
}

export const units: Unit[] = [
  { id: "u1", name: "Unit 101", floor: 1, bedrooms: 2, bathrooms: 1, area: 850, ownerId: "o1", tenantId: "t1", status: "occupied" },
  { id: "u2", name: "Unit 201", floor: 2, bedrooms: 3, bathrooms: 2, area: 1200, ownerId: "o1", status: "vacant" },
  { id: "u3", name: "Unit 301", floor: 3, bedrooms: 1, bathrooms: 1, area: 600, ownerId: "o2", tenantId: "t2", status: "occupied" },
  { id: "u4", name: "Unit 401", floor: 4, bedrooms: 4, bathrooms: 3, area: 2000, ownerId: "o2", status: "maintenance" },
];

export const listings: Listing[] = [
  {
    id: "l1", unitId: "u2", title: "Skyline Luxury Suite", description: "Breathtaking city views from this spacious 3-bedroom suite. Floor-to-ceiling windows, modern furnishings, and premium amenities for an unforgettable stay.",
    pricePerNight: 28000, rating: 4.9, reviewCount: 124, image: listing1, images: [listing1, listing2],
    guests: 6, bedrooms: 3, bathrooms: 2, amenities: ["WiFi", "Kitchen", "Parking", "Pool Access", "Gym"],
  },
  {
    id: "l2", unitId: "u3", title: "Urban Retreat Studio", description: "A cozy yet elegant studio apartment perfect for solo travelers or couples. Thoughtfully designed with modern amenities and city charm.",
    pricePerNight: 9500, rating: 4.7, reviewCount: 89, image: listing2, images: [listing2, listing3],
    guests: 2, bedrooms: 1, bathrooms: 1, amenities: ["WiFi", "Kitchen", "Gym"],
  },
  {
    id: "l3", unitId: "u1", title: "Azure Comfort Apartment", description: "Stylish two-bedroom apartment with vibrant design and natural light. Perfect blend of comfort and contemporary living.",
    pricePerNight: 20000, rating: 4.8, reviewCount: 67, image: listing3, images: [listing3, listing4],
    guests: 4, bedrooms: 2, bathrooms: 1, amenities: ["WiFi", "Kitchen", "Parking", "Pool Access"],
  },
  {
    id: "l4", unitId: "u4", title: "Panorama Penthouse", description: "The crown jewel — a stunning penthouse with 360° panoramic views, gourmet kitchen, and world-class finishes throughout.",
    pricePerNight: 5200, rating: 5.0, reviewCount: 42, image: listing4, images: [listing4, listing1],
    guests: 8, bedrooms: 4, bathrooms: 3, amenities: ["WiFi", "Kitchen", "Parking", "Pool Access", "Gym", "Concierge"],
  },
];

export const amenities: Amenity[] = [
  { id: "a1", name: "Infinity Pool", description: "Rooftop infinity pool with stunning sunset views. Heated year-round with lounge seating.", pricePerHour: 2000, image: amenityPool, capacity: 20, available: true },
  { id: "a2", name: "Grand Hall", description: "Elegant event space with crystal chandeliers, premium sound system, and catering kitchen.", pricePerHour: 4000, image: amenityHall, capacity: 150, available: true },
  { id: "a3", name: "Sky Lounge", description: "Exclusive rooftop terrace with panoramic city views. Perfect for intimate gatherings.", pricePerHour: 10000, image: amenityRooftop, capacity: 40, available: true },
];

export const bookings: Booking[] = [
  { id: "b1", listingId: "l1", guestName: "Sarah Chen", checkIn: "2026-04-10", checkOut: "2026-04-14", status: "confirmed", total: 11200 },
  { id: "b2", amenityId: "a1", guestName: "James Wilson", checkIn: "2026-04-12", checkOut: "2026-04-12", status: "pending", total: 10000 },
];

export const bills: Bill[] = [
  { id: "bi1", unitId: "u1", description: "Monthly Service Charge", amount: 4500, dueDate: "2026-04-30", status: "pending" },
  { id: "bi2", unitId: "u1", description: "Water Bill - March", amount: 8500, dueDate: "2026-04-15", status: "paid" },
  { id: "bi3", unitId: "u3", description: "Monthly Service Charge", amount: 3500, dueDate: "2026-04-30", status: "overdue" },
];

// --- Owner Documents ---
// TODO: connect to Supabase storage
export interface OwnerDocument {
  id: string;
  ownerId: string;
  title: string;
  fileType: "pdf" | "image";
  uploadDate: string;
  fileUrl: string;
}

export const ownerDocuments: OwnerDocument[] = [
  { id: "d1", ownerId: "o1", title: "Title Deed - Unit 101", fileType: "pdf", uploadDate: "2025-06-15", fileUrl: "#" },
  { id: "d2", ownerId: "o1", title: "Sale Agreement - Unit 201", fileType: "pdf", uploadDate: "2025-08-22", fileUrl: "#" },
  { id: "d3", ownerId: "o1", title: "Floor Plan - Unit 101", fileType: "image", uploadDate: "2025-06-15", fileUrl: "#" },
  { id: "d4", ownerId: "o2", title: "Title Deed - Unit 301", fileType: "pdf", uploadDate: "2024-11-03", fileUrl: "#" },
];

// --- Voting / Governance ---
// TODO: connect to backend voting system
export interface Vote {
  id: string;
  title: string;
  description: string;
  deadline: string;
  status: "active" | "closed";
  options: string[];
  results?: Record<string, number>;
}

export const votes: Vote[] = [
  { id: "v1", title: "Approve Renovation Budget", description: "Vote to approve $50,000 renovation budget for lobby and common areas.", deadline: "2026-04-20", status: "active", options: ["Yes", "No", "Abstain"] },
  { id: "v2", title: "New Security Provider", description: "Switch to SecureGuard Ltd for building security services.", deadline: "2026-04-25", status: "active", options: ["Yes", "No", "Abstain"] },
  { id: "v3", title: "Pool Maintenance Contract", description: "Renew annual pool maintenance contract with AquaCare.", deadline: "2026-03-15", status: "closed", options: ["Yes", "No", "Abstain"], results: { Yes: 12, No: 3, Abstain: 2 } },
];

// --- Fines ---
// TODO: integrate Supabase payments
export interface Fine {
  id: string;
  userId: string;
  reason: string;
  amount: number;
  status: "paid" | "unpaid";
  date: string;
}

export const fines: Fine[] = [
  { id: "f1", userId: "t1", reason: "Late Service Charge Payment", amount: 50, status: "unpaid", date: "2026-03-15" },
  { id: "f2", userId: "t1", reason: "Noise Violation", amount: 1000, status: "paid", date: "2026-02-10" },
  { id: "f3", userId: "o1", reason: "Late HOA Payment", amount: 7500, status: "unpaid", date: "2026-03-20" },
];

// --- Payments ---
// TODO: integrate Supabase payments
export interface Payment {
  id: string;
  userId: string;
  type: "Service Charge" | "Fine" | "Booking" | "Amenity";
  amount: number;
  date: string;
  description: string;
}

export const payments: Payment[] = [
  { id: "p1", userId: "t1", type: "Service Charge", amount: 4500, date: "2026-03-01", description: "March Service Charge" },
  { id: "p2", userId: "t1", type: "Fine", amount: 1000, date: "2026-02-12", description: "Noise Violation Fine" },
  { id: "p3", userId: "o1", type: "Service Charge", amount: 9000, date: "2026-03-01", description: "March HOA Dues" },
  { id: "p4", userId: "o1", type: "Amenity", amount: 2000, date: "2026-03-10", description: "Grand Hall Booking" },
];

// TODO: connect to backend (Supabase) - replace with real auth
export type UserRole = "guest" | "tenant" | "owner" | "committee" | "admin";

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

// Management Committee: ~5 members (condo board / governance)
// Admin: ~2 members (platform oversight, hidden access)
export const mockUsers: MockUser[] = [
  { id: "t1", name: "Alex Rivera", email: "tenant@demo.com", role: "tenant" },
  { id: "o1", name: "Jordan Park", email: "owner@demo.com", role: "owner" },
  { id: "c1", name: "Maria Santos", email: "committee@demo.com", role: "committee" },
  { id: "c2", name: "David Chen", email: "committee2@demo.com", role: "committee" },
  { id: "a1", name: "System Admin", email: "admin@demo.com", role: "admin" },
];
