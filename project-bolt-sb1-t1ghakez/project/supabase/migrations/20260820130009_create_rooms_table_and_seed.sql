/*
# Create rooms table and seed room catalog

1. Overview
   This migration creates a `rooms` table to store the hotel's room catalog
   dynamically in the database instead of as a hardcoded frontend array.
   The single-tenant no-auth app reads rooms publicly.

2. New Tables
   - `rooms`
     - id (uuid pk)
     - slug (text, unique) — identifies the room type (e.g. 'deluxe-eiffel-view')
     - name (text) — full display name
     - short_name (text) — abbreviated name for dropdowns
     - description (text) — room description
     - price (numeric) — price per night in EUR
     - capacity (int) — max guests
     - size (int) — room size in sqm
     - bed (text) — bed type (King, Queen, Twin, Double)
     - view (text) — view type (eiffel, city, garden)
     - view_label (text) — human-readable view label
     - image (text) — image URL
     - amenities (text[]) — array of amenity strings
     - featured (boolean) — whether to show on the home page
     - sort_order (int) — display ordering
     - created_at (timestamptz)

3. Security
   - Enable RLS on `rooms`.
   - anon + authenticated SELECT (public catalog, read-only from the app).
   - No INSERT/UPDATE/DELETE policies for anon — rooms are managed via the
     database, not from the frontend.

4. Seed Data
   - Inserts 6 room types matching the previous hardcoded catalog.
*/

CREATE TABLE IF NOT EXISTS rooms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  short_name text NOT NULL,
  description text NOT NULL,
  price numeric(10,2) NOT NULL,
  capacity integer NOT NULL DEFAULT 2,
  size integer NOT NULL,
  bed text NOT NULL,
  view text NOT NULL,
  view_label text NOT NULL,
  image text NOT NULL,
  amenities text[] NOT NULL DEFAULT '{}',
  featured boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;

-- Only SELECT is needed from the frontend; rooms are admin-managed.
DROP POLICY IF EXISTS "anon_select_rooms" ON rooms;
CREATE POLICY "anon_select_rooms" ON rooms FOR SELECT
  TO anon, authenticated USING (true);

-- Seed the room catalog (idempotent via ON CONFLICT on slug)
INSERT INTO rooms (slug, name, short_name, description, price, capacity, size, bed, view, view_label, image, amenities, featured, sort_order)
VALUES
  (
    'deluxe-eiffel-view',
    'Deluxe Eiffel View Room',
    'Deluxe Eiffel',
    'A refined retreat with floor-to-ceiling windows framing the Eiffel Tower. Wake to Parisian sunlight and the silhouette of the Iron Lady, with a plush king bed and curated French furnishings.',
    320, 2, 28, 'King', 'eiffel', 'Eiffel Tower View',
    'https://images.pexels.com/photos/6434592/pexels-photo-6434592.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ARRAY['Eiffel Tower view', 'King bed', 'Rain shower', 'Nespresso machine', 'Free Wi-Fi', '55" TV'],
    true, 1
  ),
  (
    'executive-suite',
    'Executive Suite',
    'Executive Suite',
    'An expansive suite with a separate living area, panoramic city views, and elegant lounge seating. Designed for both work and relaxation, with premium linens and a marble bathroom.',
    540, 3, 52, 'King', 'city', 'City View',
    'https://images.pexels.com/photos/18651505/pexels-photo-18651505.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ARRAY['Separate living room', 'City view', 'King bed', 'Marble bathroom', 'Lounge area', 'Work desk', 'Nespresso machine'],
    true, 2
  ),
  (
    'family-room',
    'Family Room',
    'Family Room',
    'A spacious, welcoming room for families, with a double bed and bunk beds, playful design accents, and all the comforts to make little ones feel at home in Paris.',
    280, 4, 34, 'Double', 'garden', 'Garden View',
    'https://images.pexels.com/photos/24461266/pexels-photo-24461266.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ARRAY['Garden view', 'Double bed + bunk beds', 'Family amenities', 'Kids welcome kit', 'Connecting room option', 'Free Wi-Fi'],
    true, 3
  ),
  (
    'classic-queen',
    'Classic Queen Room',
    'Classic Queen',
    'A cozy, elegantly appointed room with a comfortable queen bed and a calm, neutral palette. Perfect for short stays and city explorers.',
    210, 2, 22, 'Queen', 'city', 'City View',
    'https://images.pexels.com/photos/7507131/pexels-photo-7507131.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ARRAY['City view', 'Queen bed', 'Rain shower', 'Nespresso machine', 'Free Wi-Fi'],
    false, 4
  ),
  (
    'superior-twin',
    'Superior Twin Room',
    'Superior Twin',
    'Two comfortable twin beds with a bright, contemporary design. Ideal for friends or colleagues traveling together.',
    240, 2, 25, 'Twin', 'city', 'City View',
    'https://images.pexels.com/photos/18801080/pexels-photo-18801080.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ARRAY['City view', 'Two twin beds', 'Rain shower', 'Work desk', 'Free Wi-Fi'],
    false, 5
  ),
  (
    'eiffel-view-suite',
    'Eiffel View Suite',
    'Eiffel Suite',
    'Our signature suite offers an unobstructed, postcard view of the Eiffel Tower from a private terrace, a spacious living area, and bespoke furnishings for an unforgettable Parisian stay.',
    780, 3, 64, 'King', 'eiffel', 'Eiffel Tower View',
    'https://images.pexels.com/photos/14547139/pexels-photo-14547139.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ARRAY['Private terrace', 'Eiffel Tower view', 'King bed', 'Living area', 'Marble bathroom', 'Nespresso machine', 'Bathrobes & slippers'],
    false, 6
  )
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  short_name = EXCLUDED.short_name,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  capacity = EXCLUDED.capacity,
  size = EXCLUDED.size,
  bed = EXCLUDED.bed,
  view = EXCLUDED.view,
  view_label = EXCLUDED.view_label,
  image = EXCLUDED.image,
  amenities = EXCLUDED.amenities,
  featured = EXCLUDED.featured,
  sort_order = EXCLUDED.sort_order;
