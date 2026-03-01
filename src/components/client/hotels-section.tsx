'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HotelCard from './hotel-card';
import HotelFilters from './hotel-filters';
import { getAllHotels } from '@/src/services/hotels.api';

interface SearchFilters {
  location?: string;
  guests?: number;
  minRating?: number;
  amenities?: string[];
}

export default function HotelsSection({
  searchFilters,
}: {
  searchFilters?: SearchFilters;
}) {
  const [hotels, setHotels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [sidebarFilters, setSidebarFilters] = useState<SearchFilters>({});
  const [visibleCount, setVisibleCount] = useState(4);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchHotels() {
      setLoading(true);
      try {
        const mergedFilters = {
          ...searchFilters,
          ...sidebarFilters,
        };
        const data = await getAllHotels(mergedFilters);
        setHotels(data);
      } catch (error) {
        console.error('Error fetching hotels:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchHotels();
  }, [searchFilters, sidebarFilters]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!sectionRef.current || hotels.length === 0) return;

    gsap.fromTo(
      sectionRef.current.querySelectorAll('.hotel-stagger'),
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      },
    );
  }, [hotels]);

  if (loading && hotels.length === 0) {
    return (
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="animate-pulse text-gray-400 text-xl font-medium">
            Cargando hoteles...
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="hotels"
      className="py-12 md:py-20 bg-gray-50/50"
      ref={sectionRef}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 hotel-stagger">
          <span className="text-pink-600 font-bold tracking-widest text-sm uppercase mb-2 block">
            Destinos de Ensueño
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Nuestros Hoteles Exclusivos
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-red-500 mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="w-full lg:w-1/4 hotel-stagger">
            <HotelFilters
              onFilterChange={setSidebarFilters}
              isLoading={loading}
            />
          </div>

          {/* Hotels List */}
          <div className="w-full lg:w-3/4">
            <div className="grid grid-cols-1 gap-6">
              {hotels.length > 0 ? (
                hotels.slice(0, visibleCount).map((hotel) => (
                  <div key={hotel.id} className="hotel-stagger">
                    <HotelCard hotel={hotel} />
                  </div>
                ))
              ) : (
                <div className="bg-white rounded-xl p-12 text-center border-2 border-dashed border-gray-200">
                  <p className="text-gray-500 text-lg">
                    No encontramos hoteles que coincidan con tus filtros.
                  </p>
                  <button
                    onClick={() => setSidebarFilters({})}
                    className="mt-4 text-pink-600 font-semibold hover:underline"
                  >
                    Limpiar todos los filtros
                  </button>
                </div>
              )}
            </div>

            {visibleCount < hotels.length && (
              <div className="mt-12 text-center hotel-stagger">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 4)}
                  className="bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-bold py-3 px-10 rounded-full shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 active:scale-95"
                >
                  Cargar más hoteles
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
