import { HOTEL_INFO } from '@/data';
import { Hotel, MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import type { Page } from './Navbar';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-navy-900 text-cream-100">
      <div className="container-luxe py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/60">
                <Hotel className="h-4 w-4 text-gold-500" />
              </span>
              <span className="font-display text-lg font-medium">
                Pullman <span className="text-gold-500">Paris</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-cream-100/70">
              A 4-star luxury hotel near the Eiffel Tower, blending contemporary design with the timeless elegance of Paris.
            </p>
            <div className="mt-5 flex gap-3">
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-100/20 transition-colors hover:border-gold-400 hover:text-gold-400" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-100/20 transition-colors hover:border-gold-400 hover:text-gold-400" aria-label="Facebook">
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-medium uppercase tracking-luxe text-gold-400">Explore</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Home', page: 'home' as Page },
                { label: 'Rooms & Suites', page: 'rooms' as Page },
                { label: 'Services & Dining', page: 'services' as Page },
                { label: 'My Stay', page: 'dashboard' as Page },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => onNavigate(item.page)}
                    className="text-cream-100/70 transition-colors hover:text-gold-400"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium uppercase tracking-luxe text-gold-400">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-cream-100/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                <span>{HOTEL_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold-500" />
                <span>{HOTEL_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold-500" />
                <span>{HOTEL_INFO.email}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium uppercase tracking-luxe text-gold-400">Hotel Hours</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-cream-100/70">
              <li>Check-in: from {HOTEL_INFO.checkInTime}</li>
              <li>Check-out: until {HOTEL_INFO.checkOutTime}</li>
              <li>Reception: Open 24/7</li>
              <li>FRAME Brasserie: 12:00 – 22:30</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-cream-100/10 pt-6 text-xs text-cream-100/50">
          <p>© {new Date().getFullYear()} Pullman Paris Tour Eiffel. All rights reserved. A demo project.</p>
        </div>
      </div>
    </footer>
  );
}
