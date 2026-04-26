"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTA() {
  const ctaRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(textRef.current!.children, {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 70%",
        }
      });
    }, ctaRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ctaRef} id="cta" className="relative min-h-[90vh] flex flex-col items-center justify-center bg-black text-white px-6">
      
      {/* Subtle background glow/texture */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.03] rounded-full blur-[100px]" />
      </div>

      <div ref={textRef} className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center">
        <h2 className="text-6xl md:text-8xl lg:text-[7rem] font-playfair font-bold tracking-tighter mb-8 leading-none">
          Bring Your <br /> Brand Here.
        </h2>
        
        <p className="text-xl md:text-2xl text-white/60 font-light mb-12 max-w-2xl mx-auto">
          Secure your position in the world&apos;s most visited destination. 
          Let&apos;s discuss flagship leasing, sponsorships, and event placements.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 mb-20">
          <button className="px-10 py-5 bg-white text-black font-semibold uppercase tracking-[0.2em] text-sm hover:scale-105 transition-transform duration-300">
            Contact Commercial Team
          </button>
          <button className="px-10 py-5 border border-white/20 text-white font-semibold uppercase tracking-[0.2em] text-sm hover:bg-white border-transparent hover:text-black transition-all duration-300">
            Download Media Kit
          </button>
        </div>
      </div>
      
      <div className="relative z-10 w-full text-center text-xs uppercase tracking-widest text-white/30 pt-10">
        © {new Date().getFullYear()} The Dubai Mall Pitch Deck Concept
      </div>
    </section>
  );
}
