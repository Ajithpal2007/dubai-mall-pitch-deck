"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

const DINING_IMAGES = [
  'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1920&q=80', // elegant dining
  'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1920&q=80', // lifestyle food/cocktail
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80', // premium restaurant interior
];

export default function Dining() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Parallax effect on images
      const images = imagesRef.current?.querySelectorAll('.dining-img-container');
      
      images?.forEach((img, i) => {
        gsap.fromTo(img, 
          { y: i % 2 === 0 ? 50 : 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 70%",
            }
          }
        );

        // Inner image zoom
        const innerImg = img.querySelector('img');
        if (innerImg) {
          gsap.to(innerImg, {
            scale: 1.1,
            ease: "none",
            scrollTrigger: {
              trigger: img,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            }
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="dining" className="py-32 bg-[#050505] text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm uppercase tracking-[0.3em] text-white/50 mb-6 font-Inter">Dining & Lifestyle</h2>
          <h3 className="text-4xl md:text-6xl font-playfair mb-6 leading-tight">
            Food as a Lifestyle Draw
          </h3>
          <p className="text-xl text-white/70 font-light font-Inter leading-relaxed">
            Not an afterthought, but a destination in itself. Our culinary offerings are carefully curated to provide world-class gastronomic experiences.
          </p>
        </div>

        <div ref={imagesRef} className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          
          <div className="md:col-span-5 dining-img-container rounded-sm overflow-hidden h-[60vh] relative group">
            <Image 
              src={DINING_IMAGES[0]} 
              alt="Premium Dining" 
              fill 
              className="absolute inset-0 w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
            />
          </div>

          <div className="md:col-span-7 grid grid-rows-2 gap-8 h-[80vh]">
            <div className="dining-img-container rounded-sm overflow-hidden h-full relative group">
              <Image 
                src={DINING_IMAGES[1]} 
                alt="Culinary Experience" 
                fill 
                className="absolute inset-0 w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
              />
            </div>
            <div className="dining-img-container rounded-sm overflow-hidden h-full relative group">
              <Image 
                src={DINING_IMAGES[2]} 
                alt="Restaurant Interior" 
                fill 
                className="absolute inset-0 w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
