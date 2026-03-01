'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/src/components/ui/button';
import { Badge } from '@/src/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/src/components/ui/card';
import {
  Star,
  Wifi,
  Car,
  Coffee,
  Utensils,
  Heart,
  Tv,
  Wind,
  Beer,
  Lock,
  Waves,
  Sun,
  Dumbbell,
} from 'lucide-react';

import { use3DTilt } from '@/src/hooks/use-3d-tilt';

interface RoomCardProps {
  room: {
    id: string | number;
    name: string;
    type: string;
    price: number | string;
    images: string[];
    maxGuests: number;
    amenities: string[];
    rating?: number;
    reviews?: number;
  };
  onBook: (room: any) => void;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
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

const RoomCard = ({ room, onBook }: RoomCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const tiltRef = use3DTilt();

  return (
    <motion.div
      ref={tiltRef}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="perspective-1000"
    >
      <Card className="overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border-0 bg-white">
        {/* Image Section */}
        <div className="relative group">
          <div className="aspect-[4/3] overflow-hidden">
            <Image
              src={
                room.images[currentImageIndex] ||
                'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800'
              }
              alt={room.name}
              width={400}
              height={300}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
          </div>

          {/* Image Navigation Dots */}
          {room.images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-1">
              {room.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Like Button */}
          <button
            onClick={() => setIsLiked(!isLiked)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
          >
            <Heart
              className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-white'}`}
            />
          </button>

          {/* Room Type Badge */}
          <Badge className="absolute top-4 left-4 bg-gradient-to-r from-pink-500 to-red-500 text-white">
            {room.type}
          </Badge>
        </div>

        <CardContent className="p-6">
          {/* Rating */}
          {room.rating && (
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium ml-1">{room.rating}</span>
              </div>
              {room.reviews && (
                <span className="text-sm text-gray-500">
                  ({room.reviews} reviews)
                </span>
              )}
            </div>
          )}

          {/* Room Name */}
          <h3 className="text-xl font-bold text-gray-900 mb-2">{room.name}</h3>

          {/* Guests */}
          <p className="text-gray-600 mb-4">Up to {room.maxGuests} guests</p>

          {/* Amenities */}
          <div className="flex flex-wrap gap-2 mb-4">
            {room.amenities.slice(0, 4).map((amenity) => {
              const IconComponent = amenityIcons[amenity.toLowerCase()] || Wifi;
              return (
                <div
                  key={amenity}
                  className="flex items-center gap-1 text-sm text-gray-600"
                >
                  <IconComponent className="w-4 h-4" />
                  <span className="capitalize">{amenity}</span>
                </div>
              );
            })}
            {room.amenities.length > 4 && (
              <span className="text-sm text-gray-500">
                +{room.amenities.length - 4} more
              </span>
            )}
          </div>
        </CardContent>

        <CardFooter className="p-6 pt-0 flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">
              ${room.price || '0'}
            </span>
            <span className="text-gray-600 ml-1">/ night</span>
          </div>
          <Button
            onClick={() => onBook(room.id)}
            className="bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white px-6 py-2 rounded-lg transition-all duration-200 transform hover:scale-105"
          >
            Book Now
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default RoomCard;
