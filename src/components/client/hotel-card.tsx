'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/src/components/ui/button';
import { Badge } from '@/src/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/src/components/ui/card';
import { Star, MapPin, Heart } from 'lucide-react';
import { use3DTilt } from '@/src/hooks/use-3d-tilt';
import Link from 'next/link';
import { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface HotelCardProps {
  hotel: {
    id: number;
    name: string;
    city: string;
    country: string;
    location: string;
    description: string;
    images: string[];
    rating?: number;
    reviews?: number;
  };
}

const HotelCard = ({ hotel }: HotelCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Calcular etiquetas de rating basadas en el puntaje
  const getRatingLabel = (rating: number) => {
    if (rating >= 9) return 'Excepcional';
    if (rating >= 8.5) return 'Fabuloso';
    if (rating >= 8) return 'Muy bien';
    return 'Bueno';
  };

  const handleMouseEnter = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      y: -8,
      boxShadow:
        '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      y: 0,
      boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full h-full"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Card
        ref={cardRef}
        className="overflow-hidden shadow-sm transition-all duration-300 border border-gray-200 bg-white group flex flex-col md:flex-row h-full md:h-[240px]"
      >
        {/* Image Section */}
        <div className="relative w-full md:w-[280px] h-48 md:h-full overflow-hidden flex-shrink-0">
          <Image
            src={
              hotel.images[0] ||
              'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800'
            }
            alt={hotel.name}
            fill
            className="object-cover transition-transform duration-700"
          />

          {/* Like Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              setIsLiked(!isLiked);
            }}
            className="absolute top-3 right-3 p-2 rounded-full bg-white shadow-md hover:bg-gray-50 transition-colors z-10"
          >
            <Heart
              className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
            />
          </button>
        </div>

        <div className="flex flex-1 flex-col md:flex-row">
          <CardContent className="p-4 flex-1 flex flex-col justify-between">
            <div>
              {/* Hotel Name & Stars */}
              <div className="flex flex-wrap items-center gap-1 mb-1">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-pink-600 transition-colors cursor-pointer">
                  {hotel.name}
                </h3>
                <div className="flex gap-0.5 ml-1">
                  {[
                    ...Array(Math.floor(hotel.rating ? hotel.rating / 2 : 4)),
                  ].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                  <Badge className="bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-[10px] h-4 px-1 ml-1 text-white border-0 rounded-sm">
                    <span className="flex items-center gap-0.5">
                      <Heart className="w-2.5 h-2.5 fill-white" /> +
                    </span>
                  </Badge>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-1 text-pink-600 text-xs mb-2 font-semibold">
                <span className=" decoration-dotted">{hotel.city}</span>
                <span className="text-gray-400 font-normal no-underline">
                  {' '}
                  •{' '}
                </span>
                <span className="text-gray-600 font-normal no-underline">
                  {hotel.country}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-gray-700 line-clamp-3 leading-relaxed max-w-xl">
                {hotel.description}
              </p>
            </div>
          </CardContent>

          {/* Right Section: Rating & Button */}
          <div className="p-4 flex flex-col items-end justify-between border-t md:border-t-0 md:border-l border-gray-100 min-w-[150px]">
            <div className="flex items-start gap-2 text-right">
              <div>
                <p className="font-bold text-gray-900 text-sm">
                  {getRatingLabel(hotel.rating || 8.5)}
                </p>
                <p className="text-[11px] text-gray-500">
                  {hotel.reviews || '3.247'} comentarios
                </p>
                <div className="mt-1">
                  <p className="text-pink-500 font-bold text-xs uppercase tracking-tighter italic">
                    Ubicación 9,3
                  </p>
                </div>
              </div>
              <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-pink-500 to-red-600 rounded-sm flex items-center justify-center text-white font-bold text-sm md:text-base shrink-0 shadow-sm transition-transform group-hover:scale-110">
                {(hotel.rating || 8.8).toString().replace('.', ',')}
              </div>
            </div>

            <Link href={`/hotels/${hotel.id}`} className="w-full">
              <Button className="w-full bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-bold py-2 h-10 rounded-md text-sm shadow-md hover:shadow-lg transition-all">
                View Rooms
              </Button>
            </Link>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default HotelCard;
