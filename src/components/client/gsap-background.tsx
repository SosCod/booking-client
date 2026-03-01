'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GSAPBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create some subtle floating orbs
    const orbs = containerRef.current.querySelectorAll('.orb');

    orbs.forEach((orb) => {
      gsap.set(orb, {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
      });

      gsap.to(orb, {
        x: `+=${Math.random() * 200 - 100}`,
        y: `+=${Math.random() * 200 - 100}`,
        duration: 10 + Math.random() * 10,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });

    // Suble mouse parallax
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 20;
      const yPos = (clientY / window.innerHeight - 0.5) * 20;

      gsap.to(containerRef.current, {
        x: xPos,
        y: yPos,
        duration: 2,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-white pointer-events-none">
      <div ref={containerRef} className="absolute inset-0">
        {/* Subtle decorative orbs with very low opacity */}
        <div className="orb absolute w-[500px] h-[500px] rounded-full bg-pink-100/30 blur-[100px]" />
        <div className="orb absolute w-[600px] h-[600px] rounded-full bg-blue-50/40 blur-[120px]" />
        <div className="orb absolute w-[400px] h-[400px] rounded-full bg-orange-50/30 blur-[80px]" />

        {/* Fine grid pattern for premium feel */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>
    </div>
  );
}
