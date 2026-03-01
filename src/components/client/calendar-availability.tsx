'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Calendar } from '@/src/components/ui/calendar';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { CalendarDays, CheckCircle, XCircle, Clock } from 'lucide-react';
import { getRoomOccupancy } from '@/src/services/bookings.api';
import { getRoomById } from '@/src/services/rooms.api';

interface AvailabilityCalendarProps {
  roomId?: string | number;
}

const CalendarAvailability = ({ roomId }: AvailabilityCalendarProps) => {
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [room, setRoom] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [occupancyData, roomData] = await Promise.all([
        roomId ? getRoomOccupancy(Number(roomId)) : Promise.resolve([]),
        roomId ? getRoomById(roomId) : Promise.resolve(null),
      ]);
      setBookings(occupancyData);
      setRoom(roomData);
    } catch (err) {
      console.error('Error loading calendar data:', err);
      setError('Error al cargar disponibilidad.');
    } finally {
      setLoading(false);
    }
  }, [roomId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const getAvailabilityStatus = (date: Date) => {
    const isOccupied = bookings.some((occ) => {
      const checkIn = new Date(occ.checkIn);
      const checkOut = new Date(occ.checkOut);
      // Normalizar fechas para comparación (solo día, mes, año)
      const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
      const start = new Date(
        checkIn.getFullYear(),
        checkIn.getMonth(),
        checkIn.getDate(),
      );
      const end = new Date(
        checkOut.getFullYear(),
        checkOut.getMonth(),
        checkOut.getDate(),
      );

      return d >= start && d <= end;
    });

    if (isOccupied) return 'unavailable';
    return 'available';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'text-green-600 bg-green-50';
      case 'limited':
        return 'text-yellow-600 bg-yellow-50';
      case 'unavailable':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'available':
        return <CheckCircle className="w-4 h-4" />;
      case 'limited':
        return <Clock className="w-4 h-4" />;
      case 'unavailable':
        return <XCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getPriceForDate = (date: Date) => {
    const basePrice = room?.price ? Number(room.price) : 120;
    const day = date.getDay();
    // Fin de semana (Sábado o Domingo)
    if (day === 0 || day === 6) {
      return basePrice * 1.3;
    }
    return basePrice;
  };

  if (loading) {
    return (
      <section className="py-20 text-center">
        <div className="animate-pulse text-gray-400 text-xl">
          Consultando disponibilidad...
        </div>
      </section>
    );
  }

  const basePrice = room?.price ? Number(room.price) : 120;
  const weekendPrice = Math.round(basePrice * 1.3);

  return (
    <section id="checkin" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {room ? `Disponibilidad: ${room.name}` : 'Consultar Disponibilidad'}
          </h2>
          <p className="text-xl text-gray-900 max-w-3xl mx-auto">
            Selecciona tus fechas y consulta la disponibilidad en tiempo real.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <Card className="shadow-lg border-0 bg-white/10 backdrop-blur-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarDays className="w-6 h-6 text-pink-500" />
                  Elige tus fechas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="multiple"
                  selected={selectedDates}
                  onSelect={(dates) => setSelectedDates(dates || [])}
                  className="rounded-md border-0"
                  classNames={{
                    day_selected: 'bg-pink-500 text-white hover:bg-pink-600',
                    day_today: 'bg-pink-100 text-pink-900',
                  }}
                  modifiers={{
                    available: (date) =>
                      getAvailabilityStatus(date) === 'available',
                    unavailable: (date) =>
                      getAvailabilityStatus(date) === 'unavailable',
                  }}
                  modifiersClassNames={{
                    available: 'bg-green-50/50 hover:bg-green-100',
                    unavailable: 'bg-red-100/50 text-red-500 line-through',
                  }}
                />
              </CardContent>
            </Card>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Legend */}
            <Card className="shadow-lg border-0 bg-white/10 backdrop-blur-md">
              <CardHeader>
                <CardTitle>Leyenda</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm">Disponible</span>
                  </div>
                  <Badge className="bg-green-50 text-green-600 hover:bg-green-50">
                    Desde ${basePrice}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-red-600" />
                    <span className="text-sm">Ocupado</span>
                  </div>
                  <Badge className="bg-red-50 text-red-600 hover:bg-red-50">
                    Reservado
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Pricing Info */}
            <Card className="shadow-lg border-0 bg-white/10 backdrop-blur-md">
              <CardHeader>
                <CardTitle>Precios Informativos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-4 bg-gradient-to-r from-pink-500/20 to-red-500/20 rounded-lg">
                  <div className="text-2xl font-bold text-white">
                    ${basePrice} - ${weekendPrice}
                  </div>
                  <div className="text-sm text-gray-200">por noche</div>
                </div>

                <div className="space-y-2 text-sm text-gray-300">
                  <div className="flex justify-between">
                    <span>Tarifa Diario:</span>
                    <span className="font-medium">${basePrice}/noche</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tarifa Fin de Sem:</span>
                    <span className="font-medium">${weekendPrice}/noche</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-lg border-0 bg-white/10 backdrop-blur-md">
              <CardContent className="p-4">
                <button className="w-full bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-semibold py-3 rounded-lg transition-all duration-200 transform hover:scale-105 mb-3">
                  Reservar Ahora
                </button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CalendarAvailability;
