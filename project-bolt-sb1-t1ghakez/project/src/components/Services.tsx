import { useState } from 'react';
import { UtensilsCrossed, ConciergeBell, Dumbbell, Plus, Minus, ShoppingCart, Check, CalendarClock, Users, Building2 } from 'lucide-react';
import { Modal } from './Modal';
import { showToast } from './Toast';
import { supabase } from '@/lib/supabase';
import { BRASSERIE_MENU, ROOM_SERVICE_MENU, HOTEL_INFO } from '@/data';
import type { MenuItem, RoomServiceItem, CartItem } from '@/types';

type Tab = 'restaurant' | 'roomservice' | 'fitness';

export function Services() {
  const [tab, setTab] = useState<Tab>('restaurant');

  return (
    <div className="pt-20">
      <div className="relative h-[280px] overflow-hidden sm:h-[340px]">
        <img
          src="https://images.pexels.com/photos/17057034/pexels-photo-17057034.jpeg?auto=compress&cs=tinysrgb&h=650&w=1920"
          alt="Fine dining"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-navy-950/55" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div className="animate-fade-up">
            <p className="section-eyebrow text-gold-400">Hotel Experiences</p>
            <h1 className="mt-3 font-display text-4xl font-light text-cream-50 sm:text-5xl">Services & Amenities</h1>
          </div>
        </div>
      </div>

      <div className="container-luxe py-12">
        {/* Tabs */}
        <div className="mb-10 flex justify-center">
          <div className="inline-flex rounded-full border border-navy-900/10 bg-cream-50 p-1.5 shadow-sm">
            {[
              { key: 'restaurant' as Tab, label: 'FRAME Brasserie', icon: UtensilsCrossed },
              { key: 'roomservice' as Tab, label: 'In-Room Dining', icon: ConciergeBell },
              { key: 'fitness' as Tab, label: 'Fitness & Meetings', icon: Dumbbell },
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

        {tab === 'restaurant' && <RestaurantTab />}
        {tab === 'roomservice' && <RoomServiceTab />}
        {tab === 'fitness' && <FitnessTab />}
      </div>
    </div>
  );
}

function RestaurantTab() {
  const [category, setCategory] = useState<MenuItem['category'] | 'All'>('All');
  const [resOpen, setResOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', date: '', time: '19:00', party: 2, requests: '' });

  const categories: (MenuItem['category'] | 'All')[] = ['All', 'Starters', 'Mains', 'Desserts', 'Drinks'];
  const items = category === 'All' ? BRASSERIE_MENU : BRASSERIE_MENU.filter((m) => m.category === category);

  const submit = async () => {
    if (!form.name || !form.email || !form.date) {
      showToast('Please fill in name, email, and date', 'error');
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from('restaurant_reservations').insert({
      name: form.name,
      email: form.email,
      reservation_date: form.date,
      reservation_time: form.time,
      party_size: form.party,
      special_requests: form.requests || null,
      status: 'pending',
    });
    setSubmitting(false);
    if (error) {
      showToast('Reservation failed — please try again', 'error');
      return;
    }
    showToast('Table reserved! We will confirm by email.', 'success');
    setResOpen(false);
    setForm({ name: '', email: '', date: '', time: '19:00', party: 2, requests: '' });
  };

  return (
    <div>
      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="mb-6 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors ${
                  category === c ? 'bg-navy-900 text-gold-400' : 'border border-navy-900/15 text-navy-600 hover:border-navy-900/30'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {items.map((item) => (
              <div key={item.id} className="card-luxe flex items-start gap-4 p-4">
                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="font-display text-base font-medium text-navy-900">{item.name}</h4>
                    <span className="text-sm font-medium text-gold-600">€{item.price}</span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-navy-500">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside>
          <div className="card-luxe overflow-hidden">
            <img
              src="https://images.pexels.com/photos/12181763/pexels-photo-12181763.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="FRAME Brasserie"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="p-6">
              <h3 className="heading-display text-xl">FRAME Brasserie</h3>
              <p className="mt-2 text-sm text-navy-500">
                A vibrant Parisian brasserie led by our chef, celebrating seasonal French cuisine with global influences.
              </p>
              <div className="mt-4 space-y-1.5 text-sm text-navy-500">
                <p className="flex items-center gap-2"><CalendarClock className="h-4 w-4 text-gold-500" /> Open daily: 12:00 – 22:30</p>
                <p className="flex items-center gap-2"><Users className="h-4 w-4 text-gold-500" /> Parties of up to 8</p>
              </div>
              <button onClick={() => setResOpen(true)} className="btn-gold mt-5 w-full">
                Reserve a Table
              </button>
            </div>
          </div>
        </aside>
      </div>

      <Modal open={resOpen} onClose={() => setResOpen(false)} title="Reserve a Table" subtitle="FRAME Brasserie" maxWidth="max-w-md">
        <div className="space-y-4">
          <div>
            <label className="label-luxe">Full Name</label>
            <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-luxe" placeholder="Jean Dupont" />
          </div>
          <div>
            <label className="label-luxe">Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-luxe" placeholder="jean@email.com" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label-luxe">Date</label>
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="input-luxe" />
            </div>
            <div>
              <label className="label-luxe">Time</label>
              <select value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="input-luxe">
                {['12:00', '12:30', '13:00', '13:30', '19:00', '19:30', '20:00', '20:30', '21:00'].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="label-luxe">Party Size</label>
            <select value={form.party} onChange={(e) => setForm({ ...form, party: Number(e.target.value) })} className="input-luxe">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label-luxe">Special Requests (optional)</label>
            <textarea value={form.requests} onChange={(e) => setForm({ ...form, requests: e.target.value })} rows={2} className="input-luxe resize-none" placeholder="Window table, dietary needs..." />
          </div>
          <button onClick={submit} disabled={submitting} className="btn-gold w-full">
            {submitting ? 'Reserving...' : 'Confirm Reservation'}
          </button>
        </div>
      </Modal>
    </div>
  );
}

function RoomServiceTab() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderOpen, setOrderOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [roomNumber, setRoomNumber] = useState('');
  const [guestName, setGuestName] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const categories = [...new Set(ROOM_SERVICE_MENU.map((m) => m.category))];
  const [category, setCategory] = useState(categories[0]);

  const items = ROOM_SERVICE_MENU.filter((m) => m.category === category);

  const addToCart = (item: RoomServiceItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) return prev.map((c) => (c.item.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      return [...prev, { item, qty: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.item.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const total = cart.reduce((sum, c) => sum + c.item.price * c.qty, 0);
  const totalItems = cart.reduce((sum, c) => sum + c.qty, 0);

  const submit = async () => {
    if (!roomNumber || !guestName) {
      showToast('Please enter your room number and name', 'error');
      return;
    }
    if (cart.length === 0) {
      showToast('Your cart is empty', 'error');
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from('room_service_orders').insert({
      room_number: roomNumber,
      guest_name: guestName,
      items: cart.map((c) => ({ name: c.item.name, price: c.item.price, qty: c.qty })),
      total,
      status: 'received',
    });
    setSubmitting(false);
    if (error) {
      showToast('Order failed — please try again', 'error');
      return;
    }
    setConfirmed(true);
    showToast('Order placed! It will arrive shortly.', 'success');
  };

  const close = () => {
    setOrderOpen(false);
    if (confirmed) {
      setCart([]);
      setRoomNumber('');
      setGuestName('');
      setConfirmed(false);
    }
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
      <div>
        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors ${
                category === c ? 'bg-navy-900 text-gold-400' : 'border border-navy-900/15 text-navy-600 hover:border-navy-900/30'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((item) => {
            const inCart = cart.find((c) => c.item.id === item.id);
            return (
              <div key={item.id} className="card-luxe p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="font-display text-base font-medium text-navy-900">{item.name}</h4>
                  <span className="text-sm font-medium text-gold-600">€{item.price}</span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-navy-500">{item.description}</p>
                <div className="mt-3 flex items-center justify-between">
                  {inCart ? (
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQty(item.id, -1)} className="flex h-7 w-7 items-center justify-center rounded-full border border-navy-900/15 text-navy-700 hover:bg-navy-900/5">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-medium">{inCart.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} className="flex h-7 w-7 items-center justify-center rounded-full border border-navy-900/15 text-navy-700 hover:bg-navy-900/5">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button onClick={() => addToCart(item)} className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 hover:text-gold-600">
                      <Plus className="h-4 w-4" /> Add
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <aside>
        <div className="card-luxe sticky top-24 p-6">
          <h3 className="heading-display text-xl">Your Order</h3>
          {cart.length === 0 ? (
            <p className="mt-4 text-sm text-navy-400">No items yet. Browse the menu and add dishes to your tray.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {cart.map((c) => (
                <div key={c.item.id} className="flex items-center justify-between gap-3 text-sm">
                  <div className="flex-1">
                    <p className="font-medium text-navy-900">{c.item.name}</p>
                    <p className="text-xs text-navy-400">€{c.item.price} × {c.qty}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQty(c.item.id, -1)} className="flex h-6 w-6 items-center justify-center rounded-full border border-navy-900/15 text-navy-700 hover:bg-navy-900/5">
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-5 text-center text-xs">{c.qty}</span>
                    <button onClick={() => updateQty(c.item.id, 1)} className="flex h-6 w-6 items-center justify-center rounded-full border border-navy-900/15 text-navy-700 hover:bg-navy-900/5">
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                  <span className="w-14 text-right font-medium text-navy-900">€{(c.item.price * c.qty).toFixed(2)}</span>
                </div>
              ))}
              <div className="border-t border-navy-900/10 pt-3 flex justify-between">
                <span className="font-medium text-navy-900">Total ({totalItems} items)</span>
                <span className="font-display text-xl text-gold-600">€{total.toFixed(2)}</span>
              </div>
            </div>
          )}
          <button onClick={() => setOrderOpen(true)} disabled={cart.length === 0} className="btn-gold mt-5 w-full">
            <ShoppingCart className="h-4 w-4" /> Checkout
          </button>
        </div>
      </aside>

      <Modal open={orderOpen} onClose={close} title={confirmed ? 'Order Confirmed' : 'Complete Your Order'} subtitle={confirmed ? 'Your food is on the way' : 'In-Room Dining'} maxWidth="max-w-md">
        {confirmed ? (
          <div className="text-center py-6">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-500/15">
              <Check className="h-8 w-8 text-gold-600" />
            </div>
            <h3 className="mt-5 heading-display text-2xl">Order received!</h3>
            <p className="mt-2 text-sm text-navy-500">
              Your order for room {roomNumber} has been received and will be delivered shortly. Total: <strong>€{total.toFixed(2)}</strong>.
            </p>
            <button onClick={close} className="btn-gold mt-6 w-full">Done</button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl bg-cream-100 p-4">
              {cart.map((c) => (
                <div key={c.item.id} className="flex justify-between text-sm py-0.5">
                  <span className="text-navy-500">{c.item.name} × {c.qty}</span>
                  <span className="font-medium">€{(c.item.price * c.qty).toFixed(2)}</span>
                </div>
              ))}
              <div className="mt-2 border-t border-navy-900/10 pt-2 flex justify-between">
                <span className="font-medium">Total</span>
                <span className="font-display text-lg text-gold-600">€{total.toFixed(2)}</span>
              </div>
            </div>
            <div>
              <label className="label-luxe">Room Number</label>
              <input type="text" value={roomNumber} onChange={(e) => setRoomNumber(e.target.value)} className="input-luxe" placeholder="e.g. 412" />
            </div>
            <div>
              <label className="label-luxe">Guest Name</label>
              <input type="text" value={guestName} onChange={(e) => setGuestName(e.target.value)} className="input-luxe" placeholder="Jean Dupont" />
            </div>
            <button onClick={submit} disabled={submitting} className="btn-gold w-full">
              {submitting ? 'Placing Order...' : 'Place Order'}
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}

function FitnessTab() {
  const [resOpen, setResOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: '', company: '', email: '', date: '', time: '09:00', attendees: 10, room: '' });
  const [confirmed, setConfirmed] = useState(false);

  const submit = async () => {
    if (!form.name || !form.company || !form.email || !form.date) {
      showToast('Please fill in all required fields', 'error');
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from('meeting_reservations').insert({
      name: form.name,
      company: form.company,
      email: form.email,
      event_date: form.date,
      start_time: form.time,
      attendees: form.attendees,
      room_preference: form.room || null,
      status: 'pending',
    });
    setSubmitting(false);
    if (error) {
      showToast('Request failed — please try again', 'error');
      return;
    }
    setConfirmed(true);
    showToast('Meeting request sent!', 'success');
  };

  const close = () => {
    setResOpen(false);
    if (confirmed) {
      setForm({ name: '', company: '', email: '', date: '', time: '09:00', attendees: 10, room: '' });
      setConfirmed(false);
    }
  };

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      {/* Fitness */}
      <div>
        <div className="overflow-hidden rounded-2xl">
          <img
            src="https://images.pexels.com/photos/4716814/pexels-photo-4716814.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt="Fitness center"
            className="aspect-[16/10] w-full object-cover"
          />
        </div>
        <h3 className="mt-5 heading-display text-2xl">Fitness Center</h3>
        <p className="mt-3 text-sm leading-relaxed text-navy-500">
          Stay on top of your routine in our fully equipped fitness center, open 24 hours a day, 7 days a week. Cardio machines, free weights, and stretching areas with natural light and city views.
        </p>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { label: 'Open', value: '24/7' },
            { label: 'Equipment', value: 'Premium' },
            { label: 'Access', value: 'Free' },
          ].map((s) => (
            <div key={s.label} className="rounded-xl bg-cream-50 p-4 text-center ring-1 ring-navy-900/5">
              <p className="font-display text-lg text-navy-900">{s.value}</p>
              <p className="mt-0.5 text-xs uppercase tracking-wider text-navy-400">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Meetings */}
      <div>
        <div className="overflow-hidden rounded-2xl">
          <img
            src="https://images.pexels.com/photos/14036253/pexels-photo-14036253.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt="Meeting space"
            className="aspect-[16/10] w-full object-cover"
          />
        </div>
        <h3 className="mt-5 heading-display text-2xl">Meetings & Events</h3>
        <p className="mt-3 text-sm leading-relaxed text-navy-500">
          With {HOTEL_INFO.meetingRooms} meeting rooms and over 1,000 m² of event space, Pullman Paris Tour Eiffel is the ideal venue for board meetings, conferences, and celebrations. Our events team handles every detail.
        </p>
        <div className="mt-5 flex items-center gap-4 text-sm text-navy-500">
          <span className="flex items-center gap-1.5"><Building2 className="h-4 w-4 text-gold-500" /> {HOTEL_INFO.meetingRooms} rooms</span>
          <span>•</span>
          <span>1,000 m² space</span>
          <span>•</span>
          <span>Up to 300 guests</span>
        </div>
        <button onClick={() => setResOpen(true)} className="btn-gold mt-6">
          Reserve a Meeting Room
        </button>
      </div>

      <Modal open={resOpen} onClose={close} title={confirmed ? 'Request Sent' : 'Reserve a Meeting Room'} subtitle={confirmed ? 'Our events team will contact you' : 'Meetings & Events'} maxWidth="max-w-md">
        {confirmed ? (
          <div className="text-center py-6">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-500/15">
              <Check className="h-8 w-8 text-gold-600" />
            </div>
            <h3 className="mt-5 heading-display text-2xl">Thank you, {form.name.split(' ')[0]}!</h3>
            <p className="mt-2 text-sm text-navy-500">
              Your meeting request for {form.attendees} attendees on {form.date} has been received. Our events team will contact you at {form.email} shortly.
            </p>
            <button onClick={close} className="btn-gold mt-6 w-full">Done</button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label-luxe">Full Name</label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-luxe" placeholder="Jean Dupont" />
              </div>
              <div>
                <label className="label-luxe">Company</label>
                <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="input-luxe" placeholder="Acme Inc." />
              </div>
            </div>
            <div>
              <label className="label-luxe">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-luxe" placeholder="jean@acme.com" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label-luxe">Event Date</label>
                <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="input-luxe" />
              </div>
              <div>
                <label className="label-luxe">Start Time</label>
                <select value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="input-luxe">
                  {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00'].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="label-luxe">Attendees</label>
              <input type="number" min={2} max={300} value={form.attendees} onChange={(e) => setForm({ ...form, attendees: Number(e.target.value) })} className="input-luxe" />
            </div>
            <div>
              <label className="label-luxe">Room Preference (optional)</label>
              <input type="text" value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })} className="input-luxe" placeholder="Boardroom, theater, etc." />
            </div>
            <button onClick={submit} disabled={submitting} className="btn-gold w-full">
              {submitting ? 'Sending...' : 'Send Request'}
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
