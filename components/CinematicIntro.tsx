"use client";

import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

export default function CinematicIntro() {
  const [isPlaying, setIsPlaying] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const word1Ref = useRef<HTMLSpanElement>(null);
  const word2Ref = useRef<HTMLSpanElement>(null);
  const word3Ref = useRef<HTMLSpanElement>(null);
  const logoRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Check if played in this session so it doesn't annoy on reloads during dev,
    // but we can force it or keep it for the presentation.
    // For the sake of the pitch deck experience, let's play it once per session limit.
    const hasPlayed = sessionStorage.getItem('cinematic_intro_played');
    if (hasPlayed) {
      const timer = setTimeout(() => setIsPlaying(false), 0);
      return () => clearTimeout(timer);
    }

    document.body.style.overflow = 'hidden';

    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setIsPlaying(false);
          document.body.style.overflow = '';
          sessionStorage.setItem('cinematic_intro_played', 'true');
          setTimeout(() => {
            if (typeof window !== 'undefined') {
              const { ScrollTrigger } = require('gsap/ScrollTrigger');
              ScrollTrigger.refresh();
            }
          }, 100);
        }
      });

      tl.to(word1Ref.current, { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" })
        .to(word1Ref.current, { opacity: 0, scale: 1.1, duration: 0.4, ease: "power2.in" }, "+=0.2")
        
        .to(word2Ref.current, { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" })
        .to(word2Ref.current, { opacity: 0, scale: 1.1, duration: 0.4, ease: "power2.in" }, "+=0.2")
        
        .to(word3Ref.current, { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" })
        .to(word3Ref.current, { opacity: 0, scale: 1.1, duration: 0.4, ease: "power2.in" }, "+=0.2")
        
        .to(logoRef.current, { opacity: 1, scale: 1, duration: 1, ease: "expo.out" })
        .to(logoRef.current, { opacity: 0, scale: 1.5, duration: 0.8, ease: "power2.in" }, "+=0.5")
        
        .to(containerRef.current, { opacity: 0, duration: 0.8, ease: "power2.inOut" });

    }, containerRef);

    return () => {
      ctx.revert();
      document.body.style.overflow = '';
    };
  }, []);

  if (!isPlaying) return null;

  return (
    <div ref={containerRef} className="fixed inset-0 z-[100] flex items-center justify-center bg-black">
      <div className="relative flex items-center justify-center w-full h-full uppercase tracking-widest text-white">
        <span ref={word1Ref} className="absolute text-3xl md:text-5xl font-light opacity-0 scale-90 tracking-[0.2em]">Scale.</span>
        <span ref={word2Ref} className="absolute text-3xl md:text-5xl font-light opacity-0 scale-90 tracking-[0.2em]">Energy.</span>
        <span ref={word3Ref} className="absolute text-3xl md:text-5xl font-light opacity-0 scale-90 tracking-[0.2em]">Ambition.</span>
        <span ref={logoRef} className="absolute text-5xl md:text-7xl lg:text-8xl font-playfair font-bold tracking-tight opacity-0 scale-90 text-gradient-gold drop-shadow-2xl">
          The Dubai Mall
        </span>
      </div>
    </div>
  );
}
