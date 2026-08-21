import { useState, useMemo } from 'react';
import { Calendar, Users, Euro, Check, CreditCard } from 'lucide-react';
import { Modal } from './Modal';
import { showToast } from './Toast';
import { supabase } from '@/lib/supabase';
import type { Room } from '@/types';

interface BookingModalProps {
  room: Room | null;
  onClose: () => void;
  onConfirmed: () => void;
}

function todayStr() {
  return new Date().toISOString().split('T')[0];
}
function tomorrowStr() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export function BookingModal({ room, onClose, onConfirmed }: BookingModalProps) {
  const [checkIn, setCheckIn] = useState(todayStr());
  const [checkOut, setCheckOut] = useState(tomorrowStr());
  const [guests, setGuests] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const nights = useMemo(() => {
    const a = new Date(checkIn);
    const b = new Date(checkOut);
    const diff = Math.round((b.getTime() - a.getTime()) / 86400000);
    return diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  const total = room ? room.price * nights : 0;

  if (!room) return null;

  const handleSubmit = async () => {
    if (!name.trim()) {
      showToast('Please enter your name', 'error');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    if (!checkIn || !checkOut) {
      showToast('Please select your check-in and check-out dates', 'error');
      return;
    }
    if (nights <= 0) {
      showToast('Check-out must be after check-in', 'error');
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from('bookings').insert({
      room_slug: room.slug,
      guest_name: name.trim(),
      guest_email: email.trim(),
      check_in: checkIn,
      check_out: checkOut,
      guests,
      total_price: total,
      status: 'confirmed',
    });
    setSubmitting(false);
    if (error) {
      showToast('Booking failed — please try again', 'error');
      return;
    }
    setConfirmed(true);
    showToast('Booking confirmed!', 'success');
  };

  const handleClose = () => {
    if (confirmed) onConfirmed();
    onClose();
    setConfirmed(false);
    setName('');
    setEmail('');
    setGuests(1);
    setCheckIn(todayStr());
    setCheckOut(tomorrowStr());
  };

  return (
    <Modal open={!!room} onClose={handleClose} title={confirmed ? 'Booking Confirmed' : `Book ${room.short_name}`} subtitle={confirmed ? 'We look forward to welcoming you' : room.view_label} maxWidth="max-w-xl">
      {confirmed ? (
        <div className="text-center py-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-500/15">
            <Check className="h-8 w-8 text-gold-600" />
          </div>
          <h3 className="mt-5 heading-display text-2xl">Thank you, {name.split(' ')[0]}!</h3>
          <p className="mt-2 text-sm text-navy-500">
            Your reservation for <strong>{room.name}</strong> is confirmed for {nights} {nights === 1 ? 'night' : 'nights'}.
            A confirmation has been sent to {email}.
          </p>
          <div className="mt-6 rounded-xl bg-cream-100 p-5 text-left">
            <div className="flex justify-between text-sm">
              <span className="text-navy-500">Check-in</span>
              <span className="font-medium text-navy-900">{checkIn}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm">
              <span className="text-navy-500">Check-out</span>
              <span className="font-medium text-navy-900">{checkOut}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm">
              <span className="text-navy-500">Guests</span>
              <span className="font-medium text-navy-900">{guests}</span>
            </div>
            <div className="mt-3 border-t border-navy-900/10 pt-3 flex justify-between">
              <span className="font-medium text-navy-900">Total</span>
              <span className="font-display text-xl text-gold-600">€{total.toFixed(2)}</span>
            </div>
          </div>
          <button onClick={handleClose} className="btn-gold mt-6 w-full">
            View My Stay
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="overflow-hidden rounded-xl">
            <img src={room.image} alt={room.name} className="aspect-[16/9] w-full object-cover" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label-luxe flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> Check-in</label>
              <input type="date" value={checkIn} min={todayStr()} onChange={(e) => setCheckIn(e.target.value)} className="input-luxe" />
            </div>
            <div>
              <label className="label-luxe flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> Check-out</label>
              <input type="date" value={checkOut} min={checkIn} onChange={(e) => setCheckOut(e.target.value)} className="input-luxe" />
            </div>
          </div>

          <div>
            <label className="label-luxe flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> Guests</label>
            <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="input-luxe">
              {Array.from({ length: room.capacity }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="label-luxe">Full Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jean Dupont" className="input-luxe" />
            </div>
            <div>
              <label className="label-luxe">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jean@email.com" className="input-luxe" />
            </div>
          </div>

          <div className="rounded-xl bg-cream-100 p-5">
            <div className="flex justify-between text-sm">
              <span className="text-navy-500">€{room.price} × {nights} {nights === 1 ? 'night' : 'nights'}</span>
              <span className="font-medium text-navy-900">€{total.toFixed(2)}</span>
            </div>
            <div className="mt-3 border-t border-navy-900/10 pt-3 flex justify-between items-center">
              <span className="font-medium text-navy-900 flex items-center gap-1.5"><Euro className="h-4 w-4" /> Total</span>
              <span className="font-display text-2xl text-gold-600">€{total.toFixed(2)}</span>
            </div>
          </div>

          <button onClick={handleSubmit} disabled={submitting} className="btn-gold w-full">
            <CreditCard className="h-4 w-4" />
            {submitting ? 'Confirming...' : 'Confirm Booking'}
          </button>
        </div>
      )}
    </Modal>
  );
}
