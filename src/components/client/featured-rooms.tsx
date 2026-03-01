'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RoomCard from '@/components/client/room-card';
import { getAllRooms } from '@/src/services/rooms.api';

import BookingModal from '@/components/client/booking-modal';

export default function FeaturedRooms() {
  const [rooms, setRooms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<any | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchRooms() {
      try {
        const data = await getAllRooms();
        setRooms(data);
      } catch (err) {
        console.error('Error fetching rooms:', err);
        setError('No se pudieron cargar las habitaciones.');
      } finally {
        setLoading(false);
      }
    }
    fetchRooms();
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!sectionRef.current || rooms.length === 0) return;

    // Staggered entrance for rooms
    const staggerItems = sectionRef.current.querySelectorAll('.room-stagger');

    if (staggerItems.length > 0) {
      gsap.fromTo(
        staggerItems,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        },
      );
    }
  }, [rooms]);

  const handleBookRoom = (room: any) => {
    setSelectedRoom(room);
    setIsBookingModalOpen(true);
  };

  if (loading) {
    return (
      <section className="py-20 text-center">
        <div className="animate-pulse text-gray-400 text-xl">
          Cargando habitaciones...
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-20 text-center text-red-500">{error}</section>
    );
  }

  if (rooms.length === 0) return null;

  return (
    <section id="room" className="py-20" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 room-stagger">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured Rooms
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our most popular accommodations with stunning views and
            premium amenities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.slice(0, 6).map((room) => (
            <div key={room.id} className="room-stagger">
              <RoomCard room={room} onBook={() => handleBookRoom(room)} />
            </div>
          ))}
        </div>

        {selectedRoom && (
          <BookingModal
            room={selectedRoom}
            isOpen={isBookingModalOpen}
            onClose={() => setIsBookingModalOpen(false)}
          />
        )}
      </div>
    </section>
  );
}
