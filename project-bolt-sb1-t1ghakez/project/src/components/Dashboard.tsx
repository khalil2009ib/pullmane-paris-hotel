import { useEffect, useState, useRef } from 'react';
import { CalendarDays, LogOut, KeyRound, Send, Bot, User, ConciergeBell, BedDouble, Wifi, MapPin, Clock, Sparkles } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { HOTEL_INFO } from '@/data';
import type { Booking, RoomServiceOrder, Room } from '@/types';

type DashTab = 'bookings' | 'service' | 'key';

interface DashboardProps {
  rooms: Room[];
}

export function Dashboard({ rooms }: DashboardProps) {
  const [tab, setTab] = useState<DashTab>('bookings');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [orders, setOrders] = useState<RoomServiceOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [{ data: bk }, { data: rs }] = await Promise.all([
        supabase.from('bookings').select('*').order('created_at', { ascending: false }),
        supabase.from('room_service_orders').select('*').order('created_at', { ascending: false }),
      ]);
      setBookings((bk as Booking[]) ?? []);
      setOrders((rs as RoomServiceOrder[]) ?? []);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="pt-20">
      <div className="relative h-[260px] overflow-hidden sm:h-[320px]">
        <img
          src="https://images.pexels.com/photos/14011664/pexels-photo-14011664.jpeg?auto=compress&cs=tinysrgb&h=650&w=1920"
          alt="Hotel lobby"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-navy-950/55" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div className="animate-fade-up">
            <p className="section-eyebrow text-gold-400">Guest Portal</p>
            <h1 className="mt-3 font-display text-4xl font-light text-cream-50 sm:text-5xl">My Stay</h1>
            <p className="mt-3 text-cream-100/80">Your bookings, orders, and digital room key</p>
          </div>
        </div>
      </div>

      <div className="container-luxe py-12">
        <div className="mb-8 flex justify-center">
          <div className="inline-flex rounded-full border border-navy-900/10 bg-cream-50 p-1.5 shadow-sm">
            {[
              { key: 'bookings' as DashTab, label: 'Bookings', icon: BedDouble },
              { key: 'service' as DashTab, label: 'Room Service', icon: ConciergeBell },
              { key: 'key' as DashTab, label: 'Room Key', icon: KeyRound },
            ].map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium uppercase tracking-wider transition-all sm:px-6 ${
                  tab === t.key ? 'bg-navy-900 text-gold-400' : 'text-navy-600 hover:text-navy-900'
                }`}
              >
                <t.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        {tab === 'bookings' && <BookingsTab bookings={bookings} rooms={rooms} loading={loading} />}
        {tab === 'service' && <ServiceTab orders={orders} loading={loading} />}
        {tab === 'key' && <KeyTab bookings={bookings} rooms={rooms} />}
      </div>

      <ConciergeChat />
    </div>
  );
}

function BookingsTab({ bookings, rooms, loading }: { bookings: Booking[]; rooms: Room[]; loading: boolean }) {
  if (loading) return <div className="py-20 text-center text-navy-400">Loading your bookings...</div>;

  if (bookings.length === 0) {
    return (
      <div className="py-16 text-center">
        <CalendarDays className="mx-auto h-12 w-12 text-navy-300" />
        <h3 className="mt-4 heading-display text-xl">No bookings yet</h3>
        <p className="mt-2 text-sm text-navy-500">Browse our rooms and book your Parisian stay.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-5">
      {bookings.map((b) => {
        const room = rooms.find((r) => r.slug === b.room_slug);
        return (
          <div key={b.id} className="card-luxe overflow-hidden">
            <div className="flex flex-col sm:flex-row">
              {room && (
                <div className="sm:w-56 shrink-0">
                  <img src={room.image} alt={room.name} className="h-40 w-full object-cover sm:h-full" />
                </div>
              )}
              <div className="flex-1 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="heading-display text-lg">{room?.name ?? b.room_slug}</h3>
                    <p className="mt-1 text-sm text-navy-500">{room?.view_label}</p>
                  </div>
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium uppercase tracking-wider text-green-700">
                    {b.status}
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-navy-400">Check-in</p>
                    <p className="mt-0.5 font-medium text-navy-900">{b.check_in}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-navy-400">Check-out</p>
                    <p className="mt-0.5 font-medium text-navy-900">{b.check_out}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-navy-400">Guests</p>
                    <p className="mt-0.5 font-medium text-navy-900">{b.guests}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-navy-400">Total</p>
                    <p className="mt-0.5 font-medium text-gold-600">€{Number(b.total_price).toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ServiceTab({ orders, loading }: { orders: RoomServiceOrder[]; loading: boolean }) {
  if (loading) return <div className="py-20 text-center text-navy-400">Loading your orders...</div>;

  if (orders.length === 0) {
    return (
      <div className="py-16 text-center">
        <ConciergeBell className="mx-auto h-12 w-12 text-navy-300" />
        <h3 className="mt-4 heading-display text-xl">No room service orders</h3>
        <p className="mt-2 text-sm text-navy-500">Order from our in-room dining menu and track your order here.</p>
      </div>
    );
  }

  const statusColor: Record<string, string> = {
    received: 'bg-blue-100 text-blue-700',
    preparing: 'bg-amber-100 text-amber-700',
    delivered: 'bg-green-100 text-green-700',
  };

  return (
    <div className="grid gap-4">
      {orders.map((o) => (
        <div key={o.id} className="card-luxe p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-medium text-navy-900">Room {o.room_number} — {o.guest_name}</p>
              <p className="mt-0.5 text-xs text-navy-400">
                {new Date(o.created_at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-medium uppercase tracking-wider ${statusColor[o.status] ?? 'bg-gray-100 text-gray-700'}`}>
              {o.status}
            </span>
          </div>
          <div className="mt-3 space-y-1">
            {o.items.map((it, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="text-navy-500">{it.name} × {it.qty}</span>
                <span className="text-navy-700">€{(it.price * it.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 border-t border-navy-900/10 pt-3 flex justify-between">
            <span className="font-medium text-navy-900">Total</span>
            <span className="font-display text-lg text-gold-600">€{Number(o.total).toFixed(2)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function KeyTab({ bookings, rooms }: { bookings: Booking[]; rooms: Room[] }) {
  const [unlocked, setUnlocked] = useState(false);
  const activeBooking = bookings[0];

  const roomNumber = activeBooking ? `${100 + (activeBooking.guests * 17) % 400}` : '412';

  return (
    <div className="mx-auto max-w-md">
      <div className={`relative overflow-hidden rounded-3xl p-8 text-center transition-all duration-700 ${
        unlocked
          ? 'bg-gradient-to-br from-navy-800 to-navy-900 ring-2 ring-gold-500'
          : 'bg-gradient-to-br from-navy-900 to-navy-950 ring-1 ring-navy-900/20'
      }`}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-gold-500 blur-3xl" />
        </div>

        <div className="relative">
          <div className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full transition-all duration-500 ${
            unlocked ? 'bg-gold-500 text-navy-900 scale-110' : 'border-2 border-gold-500/40 text-gold-400'
          }`}>
            <KeyRound className="h-9 w-9" />
          </div>

          <h3 className="mt-5 font-display text-2xl font-light text-cream-50">
            {unlocked ? 'Door Unlocked' : 'Digital Room Key'}
          </h3>
          <p className="mt-1 text-sm text-cream-100/60">
            {unlocked ? 'Welcome to your room' : 'Tap to unlock your door'}
          </p>

          <div className="mt-6 rounded-xl bg-navy-950/40 p-4">
            <p className="text-xs uppercase tracking-luxe text-gold-400">Room {roomNumber}</p>
            {activeBooking && (
              <p className="mt-1 text-sm text-cream-100/70">
                {rooms.find((r) => r.slug === activeBooking.room_slug)?.name ?? activeBooking.room_slug}
              </p>
            )}
          </div>

          <button
            onClick={() => setUnlocked((v) => !v)}
            className={`mt-6 w-full rounded-full py-4 text-sm font-medium uppercase tracking-luxe transition-all duration-300 ${
              unlocked
                ? 'bg-navy-950/40 text-cream-100 hover:bg-navy-950/60'
                : 'bg-gold-500 text-navy-900 hover:bg-gold-400 hover:shadow-lg hover:shadow-gold-500/30'
            }`}
          >
            {unlocked ? 'Lock Door' : 'Unlock Door'}
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <div className="rounded-xl bg-cream-50 p-4 text-center ring-1 ring-navy-900/5">
          <Wifi className="mx-auto h-5 w-5 text-gold-500" />
          <p className="mt-2 text-xs font-medium text-navy-900">{HOTEL_INFO.wifiNetwork}</p>
          <p className="text-[11px] text-navy-400">{HOTEL_INFO.wifiPassword}</p>
        </div>
        <div className="rounded-xl bg-cream-50 p-4 text-center ring-1 ring-navy-900/5">
          <Clock className="mx-auto h-5 w-5 text-gold-500" />
          <p className="mt-2 text-xs font-medium text-navy-900">Check-out</p>
          <p className="text-[11px] text-navy-400">{HOTEL_INFO.checkOutTime}</p>
        </div>
        <div className="rounded-xl bg-cream-50 p-4 text-center ring-1 ring-navy-900/5">
          <MapPin className="mx-auto h-5 w-5 text-gold-500" />
          <p className="mt-2 text-xs font-medium text-navy-900">Eiffel Tower</p>
          <p className="text-[11px] text-navy-400">10 min walk</p>
        </div>
      </div>
    </div>
  );
}

interface ChatMessage {
  role: 'user' | 'bot';
  content: string;
}

function ConciergeChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'bot', content: 'Bonjour! I am your AI concierge. Ask me about check-out times, Wi-Fi, the Eiffel Tower, or anything else.' },
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const getReply = (q: string): string => {
    const lower = q.toLowerCase();
    if (lower.includes('check-out') || lower.includes('checkout') || lower.includes('check out'))
      return `Check-out is at ${HOTEL_INFO.checkOutTime}. Late check-out may be available on request — just ask reception.`;
    if (lower.includes('check-in') || lower.includes('checkin') || lower.includes('check in'))
      return `Check-in is from ${HOTEL_INFO.checkInTime}. Early check-in is subject to room availability.`;
    if (lower.includes('wifi') || lower.includes('wi-fi') || lower.includes('internet'))
      return `Wi-Fi network: ${HOTEL_INFO.wifiNetwork} — Password: ${HOTEL_INFO.wifiPassword}. It is free and available throughout the hotel.`;
    if (lower.includes('eiffel') || lower.includes('tower') || lower.includes('direction'))
      return `The Eiffel Tower is a 10-minute walk from the hotel. Exit onto Avenue de Suffren, turn left, and continue to the Champ de Mars. The tower sparkles for 5 minutes at the top of every hour after sunset.`;
    if (lower.includes('breakfast'))
      return `Breakfast is served at FRAME Brasserie from 6:30 to 10:30 on weekdays and until 11:00 on weekends. You can also order in-room dining from the Services tab.`;
    if (lower.includes('gym') || lower.includes('fitness'))
      return `Our fitness center is open 24/7 with cardio machines, free weights, and a stretching area. It is complimentary for all guests.`;
    if (lower.includes('restaurant') || lower.includes('dinner') || lower.includes('dine') || lower.includes('brasserie'))
      return `FRAME Brasserie is open daily from 12:00 to 22:30. You can reserve a table from the Services tab. We also offer in-room dining 24 hours a day.`;
    if (lower.includes('meeting') || lower.includes('event') || lower.includes('conference'))
      return `We have ${HOTEL_INFO.meetingRooms} meeting rooms and over 1,000 m² of event space. You can submit a reservation request from the Services tab.`;
    if (lower.includes('phone') || lower.includes('contact') || lower.includes('reception'))
      return `Reception is open 24/7 at ${HOTEL_INFO.phone}. You can also email us at ${HOTEL_INFO.email}.`;
    if (lower.includes('address') || lower.includes('location') || lower.includes('where'))
      return `We are located at ${HOTEL_INFO.address}, in the 15th arrondissement — steps from the Eiffel Tower.`;
    if (lower.includes('thank'))
      return `You are very welcome! Is there anything else I can help you with?`;
    return `I would be happy to help with that. For more specific requests, you can reach our reception at ${HOTEL_INFO.phone} or visit the Services tab for dining, meetings, and more.`;
  };

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'bot', content: getReply(userMsg) }]);
    }, 500);
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold-500 text-navy-900 shadow-xl shadow-gold-500/30 transition-all hover:scale-105 hover:bg-gold-400"
        aria-label="Concierge chat"
      >
        {open ? <LogOut className="h-5 w-5" /> : <Sparkles className="h-6 w-6" />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-40 flex h-[460px] w-[calc(100vw-3rem)] max-w-sm flex-col overflow-hidden rounded-2xl bg-cream-50 shadow-2xl ring-1 ring-navy-900/10 animate-scale-in">
          <div className="flex items-center gap-3 bg-navy-900 px-5 py-4 text-cream-50">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-500/20 text-gold-400">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-sm font-medium">AI Concierge</p>
              <p className="text-xs text-cream-100/60">Always here to help</p>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                  m.role === 'user' ? 'bg-navy-900 text-cream-50' : 'bg-gold-500/20 text-gold-600'
                }`}>
                  {m.role === 'user' ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
                </div>
                <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  m.role === 'user' ? 'bg-navy-900 text-cream-50' : 'bg-cream-100 text-navy-700'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-navy-900/10 p-3">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder="Ask me anything..."
                className="flex-1 rounded-full border border-navy-900/15 bg-cream-50 px-4 py-2.5 text-sm text-navy-900 placeholder:text-navy-400 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
              />
              <button
                onClick={send}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500 text-navy-900 transition-colors hover:bg-gold-400"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
