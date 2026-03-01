'use client';

import { Checkbox } from '@/src/components/ui/checkbox';
import { Label } from '@/src/components/ui/label';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { MapPin, Star } from 'lucide-react';
import { useState, useEffect } from 'react';
import Image from 'next/image';

interface HotelFiltersProps {
  onFilterChange: (filters: {
    minRating?: number;
    amenities?: string[];
  }) => void;
  isLoading?: boolean;
}

export default function HotelFilters({
  onFilterChange,
  isLoading,
}: HotelFiltersProps) {
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const handleRatingChange = (rating: number) => {
    const newRating = selectedRating === rating ? null : rating;
    setSelectedRating(newRating);
  };

  const handleAmenityChange = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((a) => a !== amenity)
        : [...prev, amenity],
    );
  };

  const handleApply = () => {
    onFilterChange({
      minRating: selectedRating || undefined,
      amenities: selectedAmenities.length > 0 ? selectedAmenities : undefined,
    });
  };

  return (
    <aside className="space-y-6">
      {/* Map Placeholder */}
      <Card className="overflow-hidden border-gray-200">
        <div className="relative h-32 bg-slate-100 flex items-center justify-center group cursor-pointer">
          <Image
            src="https://maps.googleapis.com/maps/api/staticmap?center=-13.5319,-71.9675&zoom=13&size=400x200&sensor=false&key="
            alt="Localización en el mapa"
            width={400}
            height={200}
            className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Button
              variant="secondary"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg"
            >
              <MapPin className="w-4 h-4 mr-2" />
              Ver en el mapa
            </Button>
          </div>
        </div>
      </Card>

      <Card className="border-gray-200">
        <CardHeader className="pb-3 border-b bg-gray-50/50">
          <CardTitle className="text-lg font-bold">Filtrar por:</CardTitle>
        </CardHeader>
        <CardContent className="pt-6 space-y-8">
          {/* Populares / Rating */}
          <div className="space-y-4">
            <h4 className="font-bold text-sm text-gray-900 italic underline decoration-pink-500/30">
              Filtros populares
            </h4>
            <div className="space-y-3">
              {[5, 4, 3].map((stars) => (
                <div
                  key={stars}
                  className="flex items-center justify-between group cursor-pointer"
                  onClick={() => handleRatingChange(stars)}
                >
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id={`rating-${stars}`}
                      checked={selectedRating === stars}
                      onCheckedChange={() => handleRatingChange(stars)}
                    />
                    <Label
                      htmlFor={`rating-${stars}`}
                      className="text-sm font-medium leading-none cursor-pointer flex items-center"
                    >
                      {stars} estrellas
                    </Label>
                  </div>
                  <span className="text-xs text-gray-400 group-hover:text-gray-900 transition-colors">
                    {Math.floor(Math.random() * 100) + 10}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="h-px bg-gray-100" />

          {/* Amenities */}
          <div className="space-y-4">
            <h4 className="font-bold text-sm text-gray-900 italic underline decoration-pink-500/30">
              Instalaciones
            </h4>
            <div className="space-y-3">
              {[
                { id: 'wifi', label: 'WiFi gratis' },
                { id: 'pool', label: 'Piscina' },
                { id: 'parking', label: 'Parkíng' },
                { id: 'spa', label: 'Spa' },
                { id: 'gym', label: 'Gimnasio' },
                { id: 'restaurant', label: 'Restaurante' },
              ].map((amenity) => (
                <div
                  key={amenity.id}
                  className="flex items-center justify-between group cursor-pointer"
                  onClick={() => handleAmenityChange(amenity.label)}
                >
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id={`amenity-${amenity.id}`}
                      checked={selectedAmenities.includes(amenity.label)}
                      onCheckedChange={() => handleAmenityChange(amenity.label)}
                    />
                    <Label
                      htmlFor={`amenity-${amenity.id}`}
                      className="text-sm font-medium leading-none cursor-pointer"
                    >
                      {amenity.label}
                    </Label>
                  </div>
                  <span className="text-xs text-gray-400 group-hover:text-gray-900 transition-colors">
                    {Math.floor(Math.random() * 500) + 20}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="h-px bg-gray-100" />

          {/* Score */}
          <div className="space-y-4">
            <h4 className="font-bold text-sm text-gray-900 italic underline decoration-pink-500/30">
              Puntuación
            </h4>
            <div className="space-y-3">
              <div
                className="flex items-center justify-between group cursor-pointer"
                onClick={() => handleRatingChange(4)}
              >
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="score-9"
                    checked={selectedRating === 4}
                    onCheckedChange={() => handleRatingChange(4)}
                  />
                  <Label
                    htmlFor="score-9"
                    className="text-sm font-medium leading-none cursor-pointer"
                  >
                    Fantástico: 9 o más
                  </Label>
                </div>
                <span className="text-xs text-gray-400 group-hover:text-gray-900">
                  124
                </span>
              </div>
              <div
                className="flex items-center justify-between group cursor-pointer"
                onClick={() => handleRatingChange(3)}
              >
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="score-8"
                    checked={selectedRating === 3}
                    onCheckedChange={() => handleRatingChange(3)}
                  />
                  <Label
                    htmlFor="score-8"
                    className="text-sm font-medium leading-none cursor-pointer"
                  >
                    Muy bien: 8 o más
                  </Label>
                </div>
                <span className="text-xs text-gray-400 group-hover:text-gray-900">
                  356
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <Button
              onClick={handleApply}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-bold h-11 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-95"
            >
              {isLoading ? 'Aplicando...' : 'Aplicar filtros'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </aside>
  );
}
