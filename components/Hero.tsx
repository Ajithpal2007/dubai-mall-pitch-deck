"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MEDIA } from '@/lib/data';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mediaContainerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFirstLoad = !sessionStorage.getItem('hero_intro_sync');
    if (isFirstLoad) {
      sessionStorage.setItem('hero_intro_sync', 'true');
    }
    const initialDelay = isFirstLoad ? 6 : 0.5;

    let ctx = gsap.context(() => {
      // Intro animation for text
      gsap.from(contentRef.current!.children, {
        opacity: 0,
        y: 40,
        duration: 1.5,
        stagger: 0.2,
        ease: "power3.out",
        delay: initialDelay
      });

      // Slow cinematic zoom on the entire media container (video + poster)
      gsap.fromTo(mediaContainerRef.current, 
        { scale: 1.0 },
        { 
          scale: 1.15,
          duration: 15,
          ease: "none",
          repeat: -1,
          yoyo: true
        }
      );

      // Parallax effect on scroll for the content
      gsap.to(contentRef.current, {
        y: 150, 
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=70%",
          scrub: true,
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Media */}
      <div className="absolute inset-0 w-full h-full" ref={mediaContainerRef}>
        <Image
          src={MEDIA.hero.poster}
          alt="Dubai Mall Hero"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        {MEDIA.hero.video && (
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="absolute inset-0 w-full h-full object-cover mix-blend-screen opacity-90"
          >
            <source src={MEDIA.hero.video} type="video/mp4" />
          </video>
        )}
      </div>
      
      {/* Dark Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/90 pointer-events-none" />

      {/* Content */}
      <div 
        ref={contentRef}
        className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center gap-6 mt-16"
      >
        <p className="uppercase tracking-[0.4em] text-sm md:text-base text-gold font-medium">
          The Center of Now
        </p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-playfair font-bold text-white leading-tight">
          A Destination <br className="hidden md:block"/> Beyond Retail
        </h1>
        <p className="text-lg md:text-xl text-white/80 md:max-w-2xl mt-4 font-light leading-relaxed text-balance">
          More than a mall. A global platform for brands, entertainment, and endless discovery in the heart of Downtown Dubai.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-6">
          <a 
            href="#retail" 
            className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-medium uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-all duration-500"
          >
            Explore the Space
          </a>
          <a 
            href="#cta" 
            className="px-8 py-4 border border-transparent text-white font-medium uppercase tracking-widest text-sm hover:text-gold transition-colors duration-500 relative group"
          >
            <span>Partner With Us</span>
            <span className="absolute bottom-3 left-8 right-8 h-[1px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
          </a>
        </div>
      </div>
    </section>
  );
}
