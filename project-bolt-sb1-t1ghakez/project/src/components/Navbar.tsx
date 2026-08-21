import { useEffect, useState } from 'react';
import { Menu, X, Hotel } from 'lucide-react';

export type Page = 'home' | 'rooms' | 'services' | 'dashboard';

interface NavbarProps {
  page: Page;
  onNavigate: (page: Page) => void;
}

const NAV_ITEMS: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Rooms', page: 'rooms' },
  { label: 'Services', page: 'services' },
  { label: 'My Stay', page: 'dashboard' },
];

export function Navbar({ page, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isHome = page === 'home';
  const dark = isHome && !scrolled;

  const go = (p: Page) => {
    onNavigate(p);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-cream-50/95 backdrop-blur-md shadow-[0_1px_0_rgba(15,23,42,0.06)]'
          : isHome
            ? 'bg-transparent'
            : 'bg-cream-50/95 backdrop-blur-md'
      }`}
    >
      <nav className="container-luxe flex h-20 items-center justify-between">
        <button
          onClick={() => go('home')}
          className={`flex items-center gap-2.5 transition-colors ${dark ? 'text-cream-100' : 'text-navy-900'}`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/60">
            <Hotel className="h-4 w-4 text-gold-500" />
          </span>
          <span className="font-display text-lg font-medium tracking-wide">
            Pullman <span className="text-gold-500">Paris</span>
          </span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.page}
              onClick={() => go(item.page)}
              className={`relative px-4 py-2 text-sm font-medium uppercase tracking-wider transition-colors ${
                page === item.page
                  ? dark
                    ? 'text-gold-400'
                    : 'text-gold-600'
                  : dark
                    ? 'text-cream-100/80 hover:text-cream-100'
                    : 'text-navy-600 hover:text-navy-900'
              }`}
            >
              {item.label}
              {page === item.page && (
                <span className="absolute bottom-0 left-1/2 h-px w-6 -translate-x-1/2 bg-gold-500" />
              )}
            </button>
          ))}
        </div>

        <button
          onClick={() => go('rooms')}
          className="hidden btn-gold md:inline-flex"
        >
          Book Now
        </button>

        <button
          onClick={() => setMobileOpen((v) => !v)}
          className={`rounded-full p-2 transition-colors md:hidden ${dark ? 'text-cream-100' : 'text-navy-900'}`}
          aria-label="Menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="md:hidden">
          <div className="mx-4 mb-4 rounded-2xl bg-cream-50 p-4 shadow-xl ring-1 ring-navy-900/10 animate-scale-in">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.page}
                onClick={() => go(item.page)}
                className={`block w-full rounded-xl px-4 py-3 text-left text-sm font-medium uppercase tracking-wider transition-colors ${
                  page === item.page ? 'bg-navy-900 text-gold-400' : 'text-navy-700 hover:bg-navy-900/5'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button onClick={() => go('rooms')} className="btn-gold mt-3 w-full">
              Book Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
