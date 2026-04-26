"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MEDIA } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

const SECTIONS = [
  {
    id: 'aquarium',
    title: 'The Aquarium',
    subtitle: 'Immersive Wonder',
    desc: 'A breathtaking 10-million liter tank, engaging families and tourists directly in your brand\'s orbit.',
    media: MEDIA.entertainmentFish,
  },
  {
    id: 'events',
    title: 'Events & Platform',
    subtitle: 'Global Stage',
    desc: 'Concerts, brand activations, and celebrity appearances. Our venues position the property as a global platform, not just a building.',
    media: MEDIA.entertainmentEvent,
  },
  {
    id: 'kinetic',
    title: 'Kinetic Experiences',
    subtitle: 'Always Alive',
    desc: 'The Ice Rink, VR Parks, and interactive zones ensure footfall remains consistently high, day and night.',
    media: MEDIA.entertainmentCrowd,
  }
];

export default function Entertainment() {
  const containerRef = useRef<HTMLElement>(null);
  const sectionsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Basic fade up for text in each section and slow pan for images
      sectionsRef.current.forEach((section) => {
        if (!section) return;
        const text = section.querySelector('.content-block');
        const bgImage = section.querySelector('.bg-image');
        
        gsap.from(text, {
          opacity: 0,
          y: 60,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 60%",
            end: "bottom bottom",
          }
        });

        if (bgImage) {
          gsap.fromTo(bgImage, 
            { scale: 1.0, yPercent: 0 },
            { 
              scale: 1.15,
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              }
            }
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="entertainment" className="bg-black text-white relative">
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/[0.03] via-black to-black" />
        
        {/* Decorative line */}
        <div className="w-[1px] h-24 bg-gradient-to-b from-transparent via-white/20 to-transparent mb-8" />
        
        <h2 className="text-sm uppercase tracking-[0.4em] text-white/50 mb-6 relative z-10 font-medium">Beyond Shopping</h2>
        <h3 className="text-5xl md:text-7xl lg:text-8xl font-playfair tracking-tight relative z-10 leading-tight">
          Attractions & <br className="hidden md:block"/> Entertainment
        </h3>
        
        <p className="mt-8 text-white/50 max-w-2xl font-light text-lg md:text-xl leading-relaxed relative z-10">
          A major differentiator. This is often what separates a mega-mall from a regular mall, transforming footfall into a global cultural phenomenon.
        </p>
        
        <div className="w-[1px] h-24 bg-gradient-to-t from-transparent via-white/20 to-transparent mt-12" />
      </div>

      {SECTIONS.map((sec, i) => (
        <div 
          key={sec.id}
          ref={el => { sectionsRef.current[i] = el; }}
          className="relative h-screen w-full flex items-center sticky top-0 overflow-hidden"
        >
          {/* Background Media */}
          <div className="absolute inset-0 w-full h-full">
            <Image
              src={sec.media.poster}
              alt={sec.title}
              fill
              sizes="100vw"
              className="bg-image absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {sec.media.video && (
              <video 
                autoPlay 
                muted 
                loop 
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              >
                <source src={sec.media.video} type="video/mp4" />
              </video>
            )}
            <div className="absolute inset-0 bg-black/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
            <div className="content-block max-w-xl md:pl-12 border-l border-white/20 pl-6">
              <span className="text-sm uppercase tracking-widest text-white/70 mb-4 block">
                {sec.subtitle}
              </span>
              <h4 className="text-5xl md:text-7xl font-playfair mb-6 tracking-tight">
                {sec.title}
              </h4>
              <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed mb-8">
                {sec.desc}
              </p>

              {sec.id === 'events' && (
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/events" className="inline-flex items-center justify-center gap-2 border border-white/30 px-8 py-4 uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-black transition-colors duration-300">
                    Explore Events
                    <span className="font-sans text-lg leading-none">→</span>
                  </Link>
                  <Link href="/sponsorships" className="inline-flex items-center justify-center gap-2 border border-white/30 px-8 py-4 uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-black transition-colors duration-300">
                    Sponsorships
                    <span className="font-sans text-lg leading-none">→</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
