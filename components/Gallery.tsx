"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

const GALLERY_IMAGES = [
  { src: "https://picsum.photos/seed/dubaimall1/800/1200", title: "Haute Couture", width: "w-[80vw] md:w-[35vw]", aspect: "aspect-[3/4]" },
  { src: "https://picsum.photos/seed/dubaimall2/1200/800", title: "Immersive Art", width: "w-[90vw] md:w-[50vw]", aspect: "aspect-[16/9]" },
  { src: "https://picsum.photos/seed/dubaimall3/1000/1000", title: "Culinary Excellence", width: "w-[70vw] md:w-[30vw]", aspect: "aspect-square" },
  { src: "https://picsum.photos/seed/dubaimall4/800/1000", title: "Exclusive Pop-ups", width: "w-[80vw] md:w-[40vw]", aspect: "aspect-[4/5]" },
  { src: "https://picsum.photos/seed/dubaimall5/1200/600", title: "Grand Promotions", width: "w-[95vw] md:w-[60vw]", aspect: "aspect-[2/1]" },
];

export default function Gallery() {
  const containerRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    let ctx = gsap.context(() => {
      const scrollContainer = scrollContainerRef.current;
      if (!scrollContainer) return;

      const totalScrollWidth = scrollContainer.scrollWidth;
      const viewportWidth = window.innerWidth;
      const xDistance = totalScrollWidth - viewportWidth + 300; 

      // Create horizontal scroll timeline
      const scrollTween = gsap.to(scrollContainer, {
        x: -xDistance,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${xDistance}`,
        }
      });

      // Add parallax to images inside
      const items = gsap.utils.toArray('.gallery-item');
      items.forEach((item: any) => {
        const img = item.querySelector('.parallax-img');
        const title = item.querySelector('.gallery-title');

        if (img) {
          gsap.fromTo(img, 
            { scale: 1.25, xPercent: -15 },
            { 
              scale: 1, 
              xPercent: 10,
              ease: "none",
              scrollTrigger: {
                trigger: item,
                containerAnimation: scrollTween,
                start: "left right",
                end: "right left",
                scrub: true,
              }
            }
          );
        }

        if (title) {
          gsap.from(title, {
            y: 40,
            opacity: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              containerAnimation: scrollTween,
              start: "left 80%",
              end: "left 40%",
              scrub: true,
            }
          });
        }
      });
      
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="gallery" className="h-screen bg-[#080808] text-white overflow-hidden flex flex-col justify-center relative z-10">
      <div className="absolute top-12 left-6 md:left-12 z-20">
        <h2 className="text-sm uppercase tracking-[0.3em] text-white/50 mb-3">Visual Discovery</h2>
        <div className="w-12 h-[1px] bg-white/30"></div>
      </div>
      
      <div ref={scrollContainerRef} className="flex flex-nowrap items-center gap-16 md:gap-32 px-6 md:px-12 w-max h-full">
        
        {/* Initial spacer */}
        <div className="w-[5vw] flex-shrink-0"></div>

        {GALLERY_IMAGES.map((item, idx) => (
          <div key={idx} className={`gallery-item relative flex-shrink-0 group ${item.width}`}>
            <div className={`gallery-image-wrapper relative overflow-hidden w-full ${item.aspect}`}>
              <Image 
                src={item.src}
                alt={item.title}
                fill
                sizes="100vw"
                className="parallax-img object-cover origin-center"
                referrerPolicy="no-referrer"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-700" />
            </div>
            
            <div className="mt-8 flex items-end justify-between overflow-hidden">
              <h3 className="gallery-title text-3xl md:text-5xl font-playfair tracking-tight">
                {item.title}
              </h3>
              <span className="text-white/30 text-sm md:text-base font-mono mb-2">
                / 0{idx + 1}
              </span>
            </div>
          </div>
        ))}
        
        {/* End spacer */}
        <div className="w-[40vw] flex-shrink-0 flex items-center justify-center">
            <h3 className="text-5xl md:text-7xl font-playfair text-white/30 italic">Step Inside.</h3>
        </div>

      </div>
    </section>
  );
}
