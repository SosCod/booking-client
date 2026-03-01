'use client';

import { motion } from 'framer-motion';
import SearchForm from '@/components/client/search-form';
import { useRef, useEffect } from 'react';

const VideoHero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.error('Autoplay was prevented:', error);
      });
    }
  }, []);

  return (
    <section className="relative w-full h-[60vh] sm:h-[80vh] bg-slate-900">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          preload="auto"
        >
          <source src="/images/v.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50 z-10" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-wider"
          >
            <span className="text-rose-500 px-1 transition-all duration-300 ">
              CUZCO, TRAVEL
            </span>
            <span className="text-white px-1 transition-all duration-300 ">
              OF THE WORLD
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-white/90 mb-8"
          >
            OMBLIGO DEL MUNDO
          </motion.p>
        </motion.div>

        {/* Search Form removed from here to be placed in HomePage with -mt-24 for better layout */}
      </div>
    </section>
  );
};

export default VideoHero;
