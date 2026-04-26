"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MEDIA } from '@/lib/data';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function Retail() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Pin video on desktop while text scrolls
      ScrollTrigger.matchMedia({
        "(min-width: 1024px)": () => {
          gsap.to(videoContainerRef.current, {
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom bottom",
              pin: videoContainerRef.current,
              pinSpacing: false,
            }
          });
        }
      });

      // Show elements on scroll
      gsap.from(videoContainerRef.current, {
        opacity: 0,
        x: -50,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        }
      });

      // Slow zoom for the fallback image within the pinned container
      gsap.fromTo(imageRef.current, 
        { scale: 1.0 },
        { 
          scale: 1.15,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        }
      );

      gsap.from(textRef.current!.children, {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="retail" className="relative min-h-[150vh] lg:h-[150vh] bg-[#0a0a0a] text-white">
      <div className="flex flex-col lg:flex-row h-full">
        {/* Left Side - Video */}
        <div 
          ref={videoContainerRef}
          className="w-full lg:w-1/2 h-[60vh] lg:h-screen flex items-center overflow-hidden relative"
        >
          <Image
            ref={imageRef}
            src={MEDIA.retail.poster}
            alt="Retail Environment"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {MEDIA.retail.video && (
            <video 
              autoPlay 
              muted 
              loop 
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src={MEDIA.retail.video} type="video/mp4" />
            </video>
          )}
          <div className="absolute inset-0 bg-black/30" />
        </div>

        {/* Right Side - Scrolling Text */}
        <div className="w-full lg:w-1/2 lg:pl-20 px-6 py-20 lg:py-0 flex items-center justify-center min-h-screen">
          <div ref={textRef} className="max-w-xl">
            <h2 className="text-sm uppercase tracking-[0.3em] text-white/50 mb-6">Flagship Retail</h2>
            <h3 className="text-5xl md:text-6xl font-playfair mb-8 leading-tight">
              The Epicenter of <br className="hidden md:block"/> Global Luxury
            </h3>
            
            <div className="space-y-8 text-white/70 text-lg leading-relaxed font-light">
              <p>
                From the world&apos;s most prestigious fashion houses to boundary-pushing experiential flagships, 
                our retail environment is curated for visibility, prestige, and impact.
              </p>
              
              <div className="border-l-2 border-white/20 pl-6 py-2">
                <h4 className="text-white font-medium text-xl font-playfair mb-2">The Retail Environment</h4>
                <p className="text-base text-white/60">
                  A dynamic mix of flagship stores, showcasing a strong growth trajectory with sales volume consistently outperforming global benchmarks. Key tenants include Apple, Bloomingdale&apos;s, and Galeries Lafayette.
                </p>
              </div>

              <div className="border-l-2 border-white/20 pl-6 py-2">
                <h4 className="text-white font-medium text-xl font-playfair mb-2">Luxury Positioning</h4>
                <p className="text-base text-white/60">
                  Fashion Avenue offers an elevated, distinct experience. Home to over 150 elite luxury brands—including Chanel, Dior, and Louis Vuitton—in a bespoke environment designed for discerning high-net-worth individuals.
                </p>
              </div>
              
              <div className="pt-8 flex flex-col items-start gap-4">
                <a 
                  href="/leasing" 
                  className="inline-flex items-center gap-2 border border-white/30 px-6 py-3 text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-colors"
                >
                  Explore Leasing Paths
                  <span className="text-lg">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
