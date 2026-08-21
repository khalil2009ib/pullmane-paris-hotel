/*
# Create hotel transactional tables (single-tenant, no auth)

1. Overview
   This is a no-sign-in public hotel app. All data is intentionally shared/public
   (bookings, room-service orders, restaurant and meeting reservations submitted
   by site visitors). Policies therefore allow anon + authenticated CRUD.

2. New Tables
   - `bookings`: room reservations submitted by guests.
     - id (uuid pk), room_slug (text, identifies which room type), guest_name,
       guest_email, check_in (date), check_out (date), guests (int), total_price
       (numeric), status (text, default 'confirmed'), created_at.
   - `room_service_orders`: in-room dining orders.
     - id (uuid pk), room_number (text), guest_name (text), items (jsonb array of
       {name, price, qty}), total (numeric), status (text default 'received'),
       created_at.
   - `restaurant_reservations`: FRAME Brasserie table reservations.
     - id (uuid pk), name, email, reservation_date (date), reservation_time (text),
       party_size (int), special_requests (text), status (text default 'pending'),
       created_at.
   - `meeting_reservations`: meeting-room reservation requests.
     - id (uuid pk), name, company, email, event_date (date), start_time (text),
       attendees (int), room_preference (text), status (text default 'pending'),
       created_at.

3. Security
   - Enable RLS on every table.
   - anon + authenticated CRUD on all four tables (intentionally public submission
     data for this demo hotel app).
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_slug text NOT NULL,
  guest_name text NOT NULL,
  guest_email text NOT NULL,
  check_in date NOT NULL,
  check_out date NOT NULL,
  guests integer NOT NULL DEFAULT 1,
  total_price numeric(10,2) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'confirmed',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS room_service_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_number text NOT NULL,
  guest_name text NOT NULL,
  items jsonb NOT NULL DEFAULT '[]'::jsonb,
  total numeric(10,2) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'received',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS restaurant_reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  reservation_date date NOT NULL,
  reservation_time text NOT NULL,
  party_size integer NOT NULL DEFAULT 2,
  special_requests text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS meeting_reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  company text NOT NULL,
  email text NOT NULL,
  event_date date NOT NULL,
  start_time text NOT NULL,
  attendees integer NOT NULL DEFAULT 10,
  room_preference text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE room_service_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE restaurant_reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE meeting_reservations ENABLE ROW LEVEL SECURITY;

-- bookings policies
DROP POLICY IF EXISTS "anon_select_bookings" ON bookings;
CREATE POLICY "anon_select_bookings" ON bookings FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_bookings" ON bookings;
CREATE POLICY "anon_insert_bookings" ON bookings FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_bookings" ON bookings;
CREATE POLICY "anon_update_bookings" ON bookings FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_bookings" ON bookings;
CREATE POLICY "anon_delete_bookings" ON bookings FOR DELETE
  TO anon, authenticated USING (true);

-- room_service_orders policies
DROP POLICY IF EXISTS "anon_select_room_service" ON room_service_orders;
CREATE POLICY "anon_select_room_service" ON room_service_orders FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_room_service" ON room_service_orders;
CREATE POLICY "anon_insert_room_service" ON room_service_orders FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_room_service" ON room_service_orders;
CREATE POLICY "anon_update_room_service" ON room_service_orders FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_room_service" ON room_service_orders;
CREATE POLICY "anon_delete_room_service" ON room_service_orders FOR DELETE
  TO anon, authenticated USING (true);

-- restaurant_reservations policies
DROP POLICY IF EXISTS "anon_select_restaurant" ON restaurant_reservations;
CREATE POLICY "anon_select_restaurant" ON restaurant_reservations FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_restaurant" ON restaurant_reservations;
CREATE POLICY "anon_insert_restaurant" ON restaurant_reservations FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_restaurant" ON restaurant_reservations;
CREATE POLICY "anon_update_restaurant" ON restaurant_reservations FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_restaurant" ON restaurant_reservations;
CREATE POLICY "anon_delete_restaurant" ON restaurant_reservations FOR DELETE
  TO anon, authenticated USING (true);

-- meeting_reservations policies
DROP POLICY IF EXISTS "anon_select_meetings" ON meeting_reservations;
CREATE POLICY "anon_select_meetings" ON meeting_reservations FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_meetings" ON meeting_reservations;
CREATE POLICY "anon_insert_meetings" ON meeting_reservations FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_meetings" ON meeting_reservations;
CREATE POLICY "anon_update_meetings" ON meeting_reservations FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_meetings" ON meeting_reservations;
CREATE POLICY "anon_delete_meetings" ON meeting_reservations FOR DELETE
  TO anon, authenticated USING (true);
