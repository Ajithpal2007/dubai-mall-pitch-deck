"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EVENT_DATA } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

export default function EventsPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Intro animation for text
      gsap.from(contentRef.current!.children, {
        opacity: 0,
        y: 40,
        duration: 1.5,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.5
      });

      // Parallax effect
      gsap.to(contentRef.current, {
        y: 100, 
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=50%",
          scrub: true,
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="bg-black mix-blend-normal min-h-screen">
      {/* Event Hero */}
      <section ref={heroRef} className="relative h-[80vh] w-full overflow-hidden flex items-center justify-center pt-20">
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=2560&q=80"
            alt="Events at Dubai Mall"
            fill
            priority
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black" />
        </div>

        <div 
          ref={contentRef}
          className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center gap-6"
        >
          <p className="uppercase tracking-[0.4em] text-sm md:text-base text-gold font-medium">
            The Global Stage
          </p>
          <h1 className="text-5xl md:text-7xl font-playfair font-bold text-white leading-tight">
            Curated Experiences
          </h1>
          <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed text-balance">
            From intimate brand activations to massive international concerts, our venues provide the ultimate canvas for extraordinary events.
          </p>
        </div>
      </section>

      {/* Venues Grid */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-sm uppercase tracking-[0.4em] text-white/50 mb-4 font-medium">Venues</h2>
          <h3 className="text-3xl md:text-5xl font-playfair tracking-tight text-white">
            Spaces That <br className="hidden md:block"/> Defy Limits
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {EVENT_DATA.venues.map((venue, idx) => (
            <div key={venue.id} className="group cursor-pointer">
              <div className="relative aspect-[4/3] overflow-hidden mb-6 bg-white/5 border border-white/10">
                <Image
                  src={venue.image}
                  alt={venue.name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 text-xs uppercase tracking-widest text-white border border-white/10">
                  {venue.type}
                </div>
              </div>
              <h4 className="text-2xl md:text-3xl font-playfair text-white mb-2 group-hover:text-gold transition-colors">
                {venue.name}
              </h4>
              <p className="text-white/60 font-light text-sm md:text-base leading-relaxed mb-4">
                {venue.description}
              </p>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/40">
                <span>Capacity:</span>
                <span className="text-white">{venue.capacity}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/10 via-black to-black text-center border-t border-white/10">
        <h2 className="text-4xl md:text-6xl font-playfair text-white mb-6">Host Your Next Event</h2>
        <p className="text-white/60 font-light max-w-xl mx-auto mb-10 text-lg">
          Partner with our events team to create an unforgettable experience at the center of now.
        </p>
        <Link 
          href="mailto:events@thedubaimall.com"
          className="inline-block px-10 py-5 bg-white text-black font-medium uppercase tracking-widest text-sm hover:bg-gold hover:text-white transition-all duration-500"
        >
          Inquire Now
        </Link>
      </section>
    </main>
  );
}
