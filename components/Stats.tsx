"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STATS } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Fade in cards
      gsap.from(statsRef.current, {
        opacity: 0,
        y: 30,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
        }
      });

      // Animate numbers
      statsRef.current.forEach((stat) => {
        if (!stat) return;
        const numberElement = stat.querySelector('.stat-number');
        if (!numberElement) return;

        const targetValue = parseFloat(numberElement.getAttribute('data-value') || '0');
        
        gsap.to(numberElement, {
          innerHTML: targetValue,
          duration: 2,
          ease: "power2.out",
          snap: { innerHTML: targetValue % 1 !== 0 ? 0.1 : 1 },
          scrollTrigger: {
            trigger: stat,
            start: "top 95%",
          },
          onUpdate: function() {
            numberElement.innerHTML = parseFloat(this.targets()[0].innerHTML).toLocaleString('en-US', {
              minimumFractionDigits: targetValue % 1 !== 0 ? 1 : 0,
              maximumFractionDigits: targetValue % 1 !== 0 ? 1 : 0,
            });
          }
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="stats" className="py-16 bg-black text-white relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-12 text-center md:text-left">
          <h2 className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4">The Scale</h2>
          <h3 className="text-4xl md:text-5xl font-playfair mb-6">A City Within A City</h3>
          <p className="text-white/70 max-w-2xl md:text-lg leading-relaxed">
            Unmatched footfall. Global reach. A captive audience of millions seeking the extraordinary. 
            This isn&apos;t just retail; it&apos;s a cultural epicenter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <div 
              key={stat.id} 
              ref={el => { statsRef.current[i] = el; }}
              className="border border-white/10 p-8 rounded-sm bg-white/[0.02] hover:bg-white/[0.04] transition-colors relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
              
              <div className="flex items-baseline gap-1 mb-4">
                <span 
                  className="stat-number text-5xl md:text-6xl font-light font-playfair tracking-tight"
                  data-value={stat.value}
                >
                  0
                </span>
                <span className="text-2xl text-white/60 font-light">{stat.suffix}</span>
              </div>
              <p className="text-sm uppercase tracking-[0.15em] text-white/50">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
