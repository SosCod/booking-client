'use client';

import Header from '@/components/client/header';
import VideoHero from '@/components/client/video-hero';
import SearchForm from '@/components/client/search-form';
import HotelsSection from '@/components/client/hotels-section';
import Footer from '@/components/client/footer';
import { useState } from 'react';

export default function HomePage() {
  const [searchFilters, setSearchFilters] = useState<{
    location?: string;
    guests?: number;
  }>();

  return (
    <div className="min-h-screen   ">
      <Header />
      <VideoHero />
      <div
        id="search-section"
        className="max-w-7xl mx-auto px-4 -mt-24 relative z-20"
      >
        <SearchForm onSearch={setSearchFilters} />
      </div>
      <HotelsSection searchFilters={searchFilters} />

      <Footer />
    </div>
  );
}
