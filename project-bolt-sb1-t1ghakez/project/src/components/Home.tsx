import { useEffect, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, UtensilsCrossed, Dumbbell, ConciergeBell, MapPin, Star } from 'lucide-react';
import { HERO_SLIDES, HOTEL_INFO } from '@/data';
import type { Room } from '@/types';
import type { Page } from '@/components/Navbar';

interface HomeProps {
  onNavigate: (page: Page) => void;
  onBookRoom: (room: Room) => void;
  rooms: Room[];
  roomsLoading: boolean;
  roomsError: string | null;
}

export function Home({ onNavigate, onBookRoom, rooms, roomsLoading, roomsError }: HomeProps) {
  const [slide, setSlide] = useState(0);

  const next = useCallback(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), []);
  const prev = useCallback(() => setSlide((s) => (s - 1 + HERO_SLIDES.length) % HERO_SLIDES.length), []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const featured = rooms.filter((r) => r.featured);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
        {HERO_SLIDES.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === slide ? 'opacity-100' : 'opacity-0'}`}
          >
            <img src={s.image} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-navy-950/50 via-navy-950/30 to-navy-950/70" />
          </div>
        ))}

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
          <div className="animate-fade-up">
            <p className="section-eyebrow text-gold-400">Pullman Paris Tour Eiffel</p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-light leading-[1.1] text-cream-50 sm:text-5xl md:text-6xl lg:text-7xl">
              {HERO_SLIDES[slide].title}
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-cream-100/80 sm:text-lg">
              {HERO_SLIDES[slide].subtitle}
            </p>
          </div>

          <div className="mt-10 flex items-center gap-4 animate-fade-up animate-delay-200">
            <button onClick={() => onNavigate('rooms')} className="btn-gold">
              Book Your Stay
            </button>
            <button onClick={() => onNavigate('services')} className="btn-ghost-light">
              Explore Dining
            </button>
          </div>

          <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-3">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === slide ? 'w-8 bg-gold-400' : 'w-1.5 bg-cream-100/40'
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={prev}
            className="absolute left-4 top-1/2 hidden -translate-y-1/2 rounded-full border border-cream-100/30 p-2 text-cream-100 transition-colors hover:bg-cream-100/10 sm:block"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-full border border-cream-100/30 p-2 text-cream-100 transition-colors hover:bg-cream-100/10 sm:block"
            aria-label="Next slide"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Search & Booking Bar */}
      <section className="relative z-20 -mt-16 px-4">
        <div className="container-luxe">
          <div className="card-luxe p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-end">
              <div>
                <label className="label-luxe">Check-in</label>
                <input type="date" className="input-luxe" />
              </div>
              <div>
                <label className="label-luxe">Check-out</label>
                <input type="date" className="input-luxe" />
              </div>
              <div>
                <label className="label-luxe">Guests</label>
                <select className="input-luxe">
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4 Guests</option>
                </select>
              </div>
              <div>
                <label className="label-luxe">Room Type</label>
                <select className="input-luxe">
                  <option value="">Any Room</option>
                  {rooms.map((r) => (
                    <option key={r.slug} value={r.slug}>{r.short_name}</option>
                  ))}
                </select>
              </div>
              <button onClick={() => onNavigate('rooms')} className="btn-gold w-full">
                Search Rooms
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-20 sm:py-28">
        <div className="container-luxe">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="section-eyebrow">Accommodations</p>
              <h2 className="mt-3 heading-display text-3xl sm:text-4xl">Featured Rooms & Suites</h2>
            </div>
            <button
              onClick={() => onNavigate('rooms')}
              className="group inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-navy-700 transition-colors hover:text-gold-600"
            >
              View All Rooms
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {roomsLoading ? (
              <div className="col-span-full py-12 text-center text-navy-400">Loading rooms...</div>
            ) : roomsError ? (
              <div className="col-span-full py-12 text-center text-red-500">Unable to load rooms. Please try again later.</div>
            ) : featured.length === 0 ? (
              <div className="col-span-full py-12 text-center text-navy-400">No featured rooms available.</div>
            ) : (
              featured.map((room, i) => (
              <article
                key={room.slug}
                className={`group cursor-pointer animate-fade-up animate-delay-${(i + 1) * 100}`}
                onClick={() => onBookRoom(room)}
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute left-4 top-4 rounded-full bg-cream-50/95 px-3 py-1 text-xs font-medium uppercase tracking-wider text-navy-800">
                    {room.view_label}
                  </span>
                </div>
                <div className="mt-5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="heading-display text-xl">{room.name}</h3>
                    <p className="text-lg font-medium text-navy-900">
                      €{room.price}
                      <span className="text-sm font-normal text-navy-400"> /night</span>
                    </p>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-navy-500">{room.description}</p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-navy-400">
                    <span>{room.capacity} guests</span>
                    <span>•</span>
                    <span>{room.size} m²</span>
                    <span>•</span>
                    <span>{room.bed} bed</span>
                  </div>
                </div>
              </article>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Service Shortcuts */}
      <section className="bg-navy-900 py-20 sm:py-28">
        <div className="container-luxe">
          <div className="text-center">
            <p className="section-eyebrow text-gold-400">Hotel Experiences</p>
            <h2 className="mt-3 heading-display text-3xl text-cream-50 sm:text-4xl">Everything at your fingertips</h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: UtensilsCrossed,
                title: 'FRAME Brasserie',
                desc: 'Seasonal French cuisine in an elegant setting. Reserve your table or order to your room.',
                action: 'Dining & Menus',
                page: 'services' as Page,
              },
              {
                icon: Dumbbell,
                title: 'Fitness & Meetings',
                desc: '24/7 fitness center and 23 meeting rooms for events of every scale.',
                action: 'Plan an Event',
                page: 'services' as Page,
              },
              {
                icon: ConciergeBell,
                title: 'Concierge & My Stay',
                desc: 'Chat with our AI concierge, check your bookings, and unlock your room digitally.',
                action: 'Open My Stay',
                page: 'dashboard' as Page,
              },
            ].map((card, i) => (
              <div
                key={card.title}
                className={`group rounded-2xl border border-cream-100/10 bg-navy-800/50 p-8 transition-all duration-500 hover:border-gold-500/40 hover:bg-navy-800 animate-fade-up animate-delay-${(i + 1) * 100}`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/30 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-navy-900">
                  <card.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-light text-cream-50">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream-100/60">{card.desc}</p>
                <button
                  onClick={() => onNavigate(card.page)}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-gold-400 transition-colors hover:text-gold-300"
                >
                  {card.action}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location highlight */}
      <section className="py-20 sm:py-28">
        <div className="container-luxe">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="section-eyebrow">The Location</p>
              <h2 className="mt-3 heading-display text-3xl sm:text-4xl">
                A stone's throw from the Eiffel Tower
              </h2>
              <p className="mt-5 text-base leading-relaxed text-navy-500">
                Located on Avenue de Suffren in the 15th arrondissement, Pullman Paris Tour Eiffel places you minutes from the Champ de Mars, Trocadéro, and the Seine. Stroll to the Iron Lady at sunrise, or watch her sparkle from your window at night.
              </p>
              <div className="mt-8 flex items-center gap-3 text-sm text-navy-700">
                <MapPin className="h-5 w-5 text-gold-500" />
                <span>{HOTEL_INFO.address}</span>
              </div>
              <div className="mt-8 flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="h-5 w-5 fill-gold-500 text-gold-500" />
                ))}
                <span className="ml-2 text-sm text-navy-500">4-star luxury hotel</span>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.pexels.com/photos/2736136/pexels-photo-2736136.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Paris rooftops with Eiffel Tower"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
