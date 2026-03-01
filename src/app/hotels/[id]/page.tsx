'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  MapPin,
  Star,
  Utensils,
  Loader2,
  Tv,
  Wind,
  Beer,
  Lock,
  Waves,
  Sun,
  Dumbbell,
  Wifi,
  Coffee,
  Car,
} from 'lucide-react';

import { getHotelById } from '@/src/services/hotels.api';
import RoomCard from '@/components/client/room-card';
import BookingModal from '@/components/client/booking-modal';
import Header from '@/components/client/header';
import Footer from '@/components/client/footer';
import GsapBackground from '@/components/client/gsap-background';

const amenityIcons: Record<string, any> = {
  wifi: Wifi,
  tv: Tv,
  'aire acondicionado': Wind,
  minibar: Beer,
  cafetera: Coffee,
  'caja fuerte': Lock,
  piscina: Waves,
  balcón: Sun,
  'room service': Utensils,
  estacionamiento: Car,
  parking: Car,
  gimnasio: Dumbbell,
  breakfast: Coffee,
  restaurant: Utensils,
};

export default function HotelDetailsPage() {
  const { id } = useParams();
  const [hotel, setHotel] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<any | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const handleBookRoom = (room: any) => {
    setSelectedRoom(room);
    setIsBookingModalOpen(true);
  };

  useEffect(() => {
    async function fetchHotel() {
      try {
        const data = await getHotelById(id as string);
        setHotel(data);
      } catch (err) {
        console.error('Error fetching hotel:', err);
        setError('No se pudo cargar la información del hotel.');
      } finally {
        setLoading(false);
      }
    }
    fetchHotel();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <Loader2 className="w-12 h-12 text-pink-500 animate-spin" />
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white px-4 text-center">
        <div>
          <h1 className="text-2xl font-bold mb-4">
            {error || 'Hotel no encontrado'}
          </h1>
          <Link href="/" className="text-pink-500 hover:underline">
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white relative">
      <GsapBackground />
      <Header />

      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2">
              <Badge className="bg-pink-500/20 text-pink-500 border-pink-500/30">
                Hotel de Lujo
              </Badge>
              <div className="flex items-center gap-1 text-yellow-400">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-sm font-bold">{hotel.rating || 4.8}</span>
              </div>
            </div>

            <h1 className="text-5xl font-black tracking-tight">{hotel.name}</h1>

            <div className="flex items-center gap-2 text-gray-400">
              <MapPin className="w-5 h-5 text-pink-500" />
              <span className="text-lg">
                {hotel.address}, {hotel.city}, {hotel.country}
              </span>
            </div>

            <p className="text-xl text-gray-300 leading-relaxed">
              {hotel.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
              {hotel.amenities?.map((amenity: string) => {
                const Icon = amenityIcons[amenity.toLowerCase()] || Wifi;
                return (
                  <div
                    key={amenity}
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                  >
                    <Icon className="w-6 h-6 text-pink-500" />
                    <span className="text-xs font-medium capitalize">
                      {amenity}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
          >
            <Image
              src={
                hotel.images?.[0] ||
                'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg'
              }
              alt={hotel.name}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </motion.div>
        </div>

        {/* Rooms Section */}
        <div className="space-y-12">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">
                Habitaciones Disponibles
              </h2>
              <p className="text-gray-400">
                Elige la mejor opción para tu estancia
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hotel.rooms?.length > 0 ? (
              hotel.rooms.map((room: any) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  onBook={() => handleBookRoom(room)}
                />
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500 py-12 bg-white/5 rounded-3xl border border-dashed border-white/10">
                No hay habitaciones disponibles en este momento.
              </p>
            )}
          </div>
        </div>

        {selectedRoom && (
          <BookingModal
            room={selectedRoom}
            isOpen={isBookingModalOpen}
            onClose={() => setIsBookingModalOpen(false)}
          />
        )}
      </div>

      <Footer />
    </main>
  );
}

function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${className}`}
    >
      {children}
    </span>
  );
}
