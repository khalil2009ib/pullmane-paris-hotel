import { useState, useCallback } from 'react';
import { Navbar, type Page } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Home } from '@/components/Home';
import { Rooms } from '@/components/Rooms';
import { Services } from '@/components/Services';
import { Dashboard } from '@/components/Dashboard';
import { BookingModal } from '@/components/BookingModal';
import { ToastContainer } from '@/components/Toast';
import { useRooms } from '@/hooks/useRooms';
import type { Room } from '@/types';

function App() {
  const [page, setPage] = useState<Page>('home');
  const [bookingRoom, setBookingRoom] = useState<Room | null>(null);
  const { rooms, loading, error } = useRooms();

  const navigate = useCallback((p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const openBooking = useCallback((room: Room) => {
    setBookingRoom(room);
  }, []);

  return (
    <div className="min-h-screen bg-cream-100">
      <Navbar page={page} onNavigate={navigate} />

      <main>
        {page === 'home' && (
          <Home
            onNavigate={navigate}
            onBookRoom={openBooking}
            rooms={rooms}
            roomsLoading={loading}
            roomsError={error}
          />
        )}
        {page === 'rooms' && (
          <Rooms
            onBookRoom={openBooking}
            rooms={rooms}
            roomsLoading={loading}
            roomsError={error}
          />
        )}
        {page === 'services' && <Services />}
        {page === 'dashboard' && <Dashboard rooms={rooms} />}
      </main>

      <Footer onNavigate={navigate} />

      <BookingModal
        room={bookingRoom}
        onClose={() => setBookingRoom(null)}
        onConfirmed={() => navigate('dashboard')}
      />
      <ToastContainer />
    </div>
  );
}

export default App;
