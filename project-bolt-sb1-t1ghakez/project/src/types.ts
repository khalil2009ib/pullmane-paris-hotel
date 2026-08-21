export type RoomView = 'eiffel' | 'city' | 'garden';
export type BedType = 'King' | 'Queen' | 'Twin' | 'Double';

export interface Room {
  id: string;
  slug: string;
  name: string;
  short_name: string;
  description: string;
  price: number;
  capacity: number;
  size: number;
  bed: string;
  view: string;
  view_label: string;
  image: string;
  amenities: string[];
  featured: boolean;
  sort_order: number;
  created_at: string;
}

export interface Booking {
  id: string;
  room_slug: string;
  guest_name: string;
  guest_email: string;
  check_in: string;
  check_out: string;
  guests: number;
  total_price: number;
  status: string;
  created_at: string;
}

export interface RoomServiceItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
}

export interface CartItem {
  item: RoomServiceItem;
  qty: number;
}

export interface OrderItem {
  name: string;
  price: number;
  qty: number;
}

export interface RoomServiceOrder {
  id: string;
  room_number: string;
  guest_name: string;
  items: OrderItem[];
  total: number;
  status: string;
  created_at: string;
}

export interface RestaurantReservation {
  id: string;
  name: string;
  email: string;
  reservation_date: string;
  reservation_time: string;
  party_size: number;
  special_requests: string | null;
  status: string;
  created_at: string;
}

export interface MeetingReservation {
  id: string;
  name: string;
  company: string;
  email: string;
  event_date: string;
  start_time: string;
  attendees: number;
  room_preference: string | null;
  status: string;
  created_at: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Starters' | 'Mains' | 'Desserts' | 'Drinks';
  image?: string;
}
