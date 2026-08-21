import { useState, useMemo } from 'react';
import { SlidersHorizontal, Users, Euro, Eye, X } from 'lucide-react';
import type { Room, RoomView } from '@/types';

interface RoomsProps {
  onBookRoom: (room: Room) => void;
  rooms: Room[];
  roomsLoading: boolean;
  roomsError: string | null;
}

type SortKey = 'price-asc' | 'price-desc' | 'capacity';

export function Rooms({ onBookRoom, rooms, roomsLoading, roomsError }: RoomsProps) {
  const [maxPrice, setMaxPrice] = useState(800);
  const [minCapacity, setMinCapacity] = useState(1);
  const [viewFilter, setViewFilter] = useState<RoomView | 'all'>('all');
  const [sort, setSort] = useState<SortKey>('price-asc');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = rooms.filter((r) => r.price <= maxPrice && r.capacity >= minCapacity);
    if (viewFilter !== 'all') list = list.filter((r) => r.view === viewFilter);
    list = [...list].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      return b.capacity - a.capacity;
    });
    return list;
  }, [rooms, maxPrice, minCapacity, viewFilter, sort]);

  const hasActiveFilters = maxPrice < 800 || minCapacity > 1 || viewFilter !== 'all';

  const reset = () => {
    setMaxPrice(800);
    setMinCapacity(1);
    setViewFilter('all');
  };

  return (
    <div className="pt-20">
      <div className="relative h-[280px] overflow-hidden sm:h-[340px]">
        <img
          src="https://images.pexels.com/photos/31482953/pexels-photo-31482953.jpeg?auto=compress&cs=tinysrgb&h=650&w=1920"
          alt="Paris skyline"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-navy-950/50" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div className="animate-fade-up">
            <p className="section-eyebrow text-gold-400">Accommodations</p>
            <h1 className="mt-3 font-display text-4xl font-light text-cream-50 sm:text-5xl">Rooms & Suites</h1>
            <p className="mt-3 text-cream-100/80">Find your perfect Parisian retreat</p>
          </div>
        </div>
      </div>

      <div className="container-luxe py-12">
        {/* Filter bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => setShowFilters((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-navy-900/15 px-5 py-2.5 text-sm font-medium text-navy-700 transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-cream-100"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </button>

          <div className="flex items-center gap-3">
            {hasActiveFilters && (
              <button onClick={reset} className="inline-flex items-center gap-1.5 text-sm text-navy-500 hover:text-navy-900">
                <X className="h-3.5 w-3.5" /> Clear
              </button>
            )}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-full border border-navy-900/15 bg-cream-50 px-4 py-2.5 text-sm text-navy-700 focus:border-gold-400 focus:outline-none"
            >
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="capacity">Capacity: High to Low</option>
            </select>
          </div>
        </div>

        {showFilters && (
          <div className="mb-8 grid gap-6 rounded-2xl bg-cream-50 p-6 shadow-sm ring-1 ring-navy-900/5 animate-scale-in sm:grid-cols-3">
            <div>
              <label className="label-luxe flex items-center gap-1.5"><Euro className="h-3.5 w-3.5" /> Max Price: €{maxPrice}/night</label>
              <input
                type="range"
                min={200}
                max={800}
                step={20}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-3 w-full accent-gold-500"
              />
            </div>
            <div>
              <label className="label-luxe flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> Min Capacity: {minCapacity}+</label>
              <input
                type="range"
                min={1}
                max={4}
                step={1}
                value={minCapacity}
                onChange={(e) => setMinCapacity(Number(e.target.value))}
                className="mt-3 w-full accent-gold-500"
              />
            </div>
            <div>
              <label className="label-luxe flex items-center gap-1.5"><Eye className="h-3.5 w-3.5" /> View</label>
              <div className="mt-3 flex flex-wrap gap-2">
                {(['all', 'eiffel', 'city', 'garden'] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setViewFilter(v)}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors ${
                      viewFilter === v
                        ? 'bg-navy-900 text-gold-400'
                        : 'border border-navy-900/15 text-navy-600 hover:border-navy-900/30'
                    }`}
                  >
                    {v === 'all' ? 'All Views' : v === 'eiffel' ? 'Eiffel Tower' : v === 'city' ? 'City' : 'Garden'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <p className="mb-6 text-sm text-navy-500">{roomsLoading ? 'Loading rooms...' : `${filtered.length} ${filtered.length === 1 ? 'room' : 'rooms'} available`}</p>

        {/* Room grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {roomsLoading ? (
            <div className="col-span-full py-20 text-center text-navy-400">Loading rooms...</div>
          ) : roomsError ? (
            <div className="col-span-full py-20 text-center text-red-500">Unable to load rooms. Please try again later.</div>
          ) : (
            filtered.map((room) => (
            <article key={room.slug} className="group card-luxe overflow-hidden">
              <div className="relative overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-cream-50/95 px-3 py-1 text-xs font-medium uppercase tracking-wider text-navy-800">
                  {room.view_label}
                </span>
                <div className="absolute right-3 top-3 rounded-full bg-navy-900/80 px-3 py-1 text-xs font-medium text-gold-400 backdrop-blur">
                  €{room.price}/night
                </div>
              </div>
              <div className="p-6">
                <h3 className="heading-display text-xl">{room.name}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-navy-500">{room.description}</p>
                <div className="mt-4 flex items-center gap-3 text-xs text-navy-400">
                  <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {room.capacity}</span>
                  <span>•</span>
                  <span>{room.size} m²</span>
                  <span>•</span>
                  <span>{room.bed}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {room.amenities.slice(0, 3).map((a) => (
                    <span key={a} className="rounded-full bg-cream-100 px-2.5 py-1 text-[11px] text-navy-500">{a}</span>
                  ))}
                  {room.amenities.length > 3 && (
                    <span className="rounded-full bg-cream-100 px-2.5 py-1 text-[11px] text-navy-400">+{room.amenities.length - 3} more</span>
                  )}
                </div>
                <button onClick={() => onBookRoom(room)} className="btn-gold mt-5 w-full">
                  Book This Room
                </button>
              </div>
            </article>
            ))
          )}
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-navy-500">No rooms match your filters. Try adjusting them.</p>
            <button onClick={reset} className="mt-4 btn-outline">Clear Filters</button>
          </div>
        )}
      </div>
    </div>
  );
}
