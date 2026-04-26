"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DATA = [
  {
    id: 'location',
    title: 'The Center of Now',
    sub: 'Location',
    desc: 'Situated adjacent to the Burj Khalifa, commanding the most prestigious real estate in Downtown Dubai. An address synonymous with global luxury.',
    colSpan: 'lg:col-span-2',
    metric: 'Downtown',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1920&q=80'
  },
  {
    id: 'demographics',
    title: 'An Elite Audience',
    sub: 'Demographics',
    desc: 'A powerful mix of HNWI residents, discerning tourists, and fashion consumers.',
    colSpan: 'lg:col-span-1',
    metric: '120M+',
    metricSub: 'Annual Visitors'
  },
  {
    id: 'reach',
    title: 'Global Crossroad',
    sub: 'Regional Reach',
    desc: 'Perfectly positioned between East and West. Serving emerging wealth markets across MENA, Asia, and Europe.',
    colSpan: 'lg:col-span-1',
    metric: '3B',
    metricSub: 'People within 4hr flight'
  },
  {
    id: 'access',
    title: 'Unrivaled Connectivity',
    sub: 'Access',
    desc: 'Direct Metro access, premium valet ecosystems, and a dedicated road network designed for frictionless arrival.',
    colSpan: 'lg:col-span-2',
    metric: '14,000+',
    metricSub: 'Parking Bays',
    image: 'https://images.unsplash.com/photo-1546412414-8035e1776c9a?auto=format&fit=crop&w=1920&q=80'
  }
];

export default function PropertyHighlights() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Reveal cards
      gsap.from(cardsRef.current, {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="pt-24 pb-12 md:pt-32 md:pb-10 px-6 md:px-12 bg-black text-white relative">
      <div className="absolute top-0 right-0 w-1/2 h-[50vh] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/5 via-black to-black opacity-50" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16 md:mb-24">
          <h2 className="text-sm uppercase tracking-[0.4em] text-white/50 mb-6 font-medium">Why This Property</h2>
          <h3 className="text-4xl md:text-6xl font-playfair tracking-tight">
            The Strategic <br className="hidden md:block"/> Imperative
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {DATA.map((item, idx) => (
            <div 
              key={item.id}
              ref={el => { cardsRef.current[idx] = el; }}
              className={`group relative overflow-hidden bg-white/[0.02] border border-white/10 p-8 md:p-10 flex flex-col justify-between hover:bg-white/[0.04] transition-colors duration-500 ${item.colSpan}`}
            >
              {item.image && (
                <>
                  <div className="absolute inset-0 z-0">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
                  </div>
                </>
              )}
              {/* Card top */}
              <div className="relative z-10">
                <span className="text-xs uppercase tracking-widest text-white/30 font-mono mb-4 block">
                  {item.sub}
                </span>
                <h4 className="text-2xl md:text-3xl font-playfair mb-4 text-white/90 group-hover:text-white transition-colors">
                  {item.title}
                </h4>
                <p className="text-white/50 font-light leading-relaxed max-w-sm">
                  {item.desc}
                </p>
              </div>

              {/* Card bottom / Metric */}
              <div className="mt-12 md:mt-16 relative z-10">
                <div className="text-4xl md:text-6xl font-light tracking-tighter text-white/80">
                  {item.metric}
                </div>
                {item.metricSub && (
                  <div className="text-sm font-mono text-white/40 mt-2 uppercase tracking-wide">
                    {item.metricSub}
                  </div>
                )}
              </div>
              
              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
