'use client';

import { useState } from 'react';
import { useUser, SignInButton, useAuth } from '@clerk/nextjs';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import {
  Calendar as CalendarIcon,
  Users,
  CreditCard,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog';
import { Calendar } from '@/src/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/src/components/ui/popover';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import { toast } from 'sonner';
import { DateRange } from 'react-day-picker';
import { createBooking } from '@/src/services/bookings.api';

interface BookingModalProps {
  room: any;
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({
  room,
  isOpen,
  onClose,
}: BookingModalProps) {
  const { user } = useUser();
  const { getToken } = useAuth();
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(),
    to: new Date(new Date().getTime() + 24 * 60 * 60 * 1000), // Mañana
  });
  const [guests, setGuests] = useState(1);
  const [specialRequests, setSpecialRequests] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Calcular precio total (aproximado en el cliente)
  const calculateTotal = () => {
    if (!date?.from || !date?.to) return 0;
    const nights = Math.ceil(
      (date.to.getTime() - date.from.getTime()) / (1000 * 60 * 60 * 24),
    );
    return nights * room.price;
  };

  const handleBooking = async () => {
    if (!user) return;
    if (!date?.from || !date?.to) {
      toast.error('Por favor selecciona un rango de fechas');
      return;
    }

    setIsSubmitting(true);
    try {
      const token = await getToken();
      await createBooking(
        {
          roomId: Number(room.id),
          checkIn: date.from.toISOString(),
          checkOut: date.to.toISOString(),
          guests,
          specialRequests,
        },
        token || undefined,
      );

      setIsSuccess(true);
      toast.success('¡Reserva creada con éxito!');
      setTimeout(() => {
        onClose();
        setIsSuccess(false);
      }, 3000);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[425px] text-center py-10">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
          </div>
          <DialogTitle className="text-2xl font-bold text-gray-900 mb-2">
            ¡Reserva Confirmada!
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            Hemos enviado los detalles de tu estancia a{' '}
            {user?.emailAddresses[0].emailAddress}. ¡Te esperamos en {room.name}
            !
          </DialogDescription>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[550px] overflow-hidden p-0 rounded-2xl border-none shadow-2xl">
        <div className="bg-gradient-to-r from-pink-500 to-red-500 p-6 text-white">
          <DialogTitle className="text-2xl font-bold">
            Reserva tu Estancia
          </DialogTitle>
          <DialogDescription className="text-pink-100 mt-1">
            {room.name} • {room.hotel?.name || 'Hotel Exclusivo'}
          </DialogDescription>
        </div>

        <div className="p-8 space-y-6">
          {!user ? (
            <div className="text-center py-4">
              <p className="text-gray-600 mb-4">
                Debes iniciar sesión para realizar una reserva.
              </p>
              <SignInButton mode="modal">
                <Button className="bg-gray-900 text-white hover:bg-black px-8">
                  Iniciar Sesión
                </Button>
              </SignInButton>
            </div>
          ) : (
            <>
              {/* Fechas */}
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4 text-pink-500" />
                  Fechas de Estancia
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal h-12 border-gray-200 hover:border-pink-300 hover:bg-pink-50/30 transition-all"
                    >
                      {date?.from ? (
                        date.to ? (
                          <>
                            {format(date.from, 'LLL dd, y', { locale: es })} -{' '}
                            {format(date.to, 'LLL dd, y', { locale: es })}
                          </>
                        ) : (
                          format(date.from, 'LLL dd, y', { locale: es })
                        )
                      ) : (
                        <span>Selecciona las fechas</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      initialFocus
                      mode="range"
                      defaultMonth={date?.from}
                      selected={date}
                      onSelect={setDate}
                      numberOfMonths={2}
                      disabled={(date) => date < new Date()}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Huéspedes */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <Users className="w-4 h-4 text-pink-500" />
                    Huéspedes
                  </Label>
                  <Input
                    type="number"
                    min={1}
                    max={room.maxGuests}
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                    className="h-12 border-gray-200"
                  />
                </div>
                <div className="bg-pink-50 p-4 rounded-xl flex flex-col justify-center">
                  <span className="text-xs text-pink-600 font-bold uppercase tracking-wider">
                    Total Estimado
                  </span>
                  <span className="text-2xl font-black text-gray-900">
                    ${calculateTotal()}
                  </span>
                </div>
              </div>

              {/* Peticiones Especiales */}
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-gray-700">
                  Peticiones Especiales (Opcional)
                </Label>
                <Input
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Ej: Cuna para bebé, check-in temprano..."
                  className="h-12 border-gray-100"
                />
              </div>

              <Button
                onClick={handleBooking}
                disabled={isSubmitting || !date?.to}
                className="w-full h-14 bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white text-lg font-bold shadow-xl shadow-pink-200 transition-all rounded-xl"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Procesando...
                  </>
                ) : (
                  <>
                    <CreditCard className="mr-2 h-5 w-5" />
                    Confirmar Reserva
                  </>
                )}
              </Button>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
