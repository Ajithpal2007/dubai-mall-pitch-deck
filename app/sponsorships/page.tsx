"use client";

import Link from 'next/link';
import { motion } from 'motion/react';
import Image from 'next/image';
import { ArrowLeft, Target, BarChart2, Globe, ArrowRight } from 'lucide-react';

const ACTIVATION_EXAMPLES = [
  {
    id: 1,
    title: 'Automotive Takeover',
    image: 'https://images.unsplash.com/photo-1503376713292-12349079415c?auto=format&fit=crop&w=1920&q=80',
    stats: 'Premier Atrium Display | 3M+ Impressions/Week',
    desc: 'High-visibility podiums for flagship vehicle launches in central concourses.'
  },
  {
    id: 2,
    title: 'Digital Domination',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1920&q=80',
    stats: '100+ Screens | 360° Synchronized Takeover',
    desc: 'Synchronized brand messaging across our vast network of high-definition digital totems.'
  },
  {
    id: 3,
    title: 'Experiential Lounges',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80',
    stats: 'Bespoke Build | Direct Consumer Engagement',
    desc: 'Curated branded lounges offering exclusive services and product trials.'
  }
];

export default function SponsorshipsModule() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md py-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors uppercase tracking-[0.1em] text-sm font-medium">
            <ArrowLeft size={16} />
            Back to Deck
          </Link>
          <span className="text-xl font-bold font-playfair tracking-wider uppercase">
            Sponsorships Platform
          </span>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-40 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
        >
          <h1 className="text-5xl md:text-7xl font-playfair mb-6 leading-tight">
            Amplify Your Brand globally
          </h1>
          <p className="text-xl text-white/50 font-light font-Inter leading-relaxed mb-12">
            Leverage our unmatched footfall and global prestige. We go beyond traditional advertising to create cultural moments and immersive partnerships that resonate worldwide.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
            <div className="p-6 border border-white/10 bg-white/[0.02]">
              <Target className="text-white mb-4" size={24} />
              <h3 className="text-2xl font-playfair mb-2">High Intent</h3>
              <p className="text-sm text-white/50 uppercase tracking-wider">Captive Audience</p>
            </div>
            <div className="p-6 border border-white/10 bg-white/[0.02]">
              <BarChart2 className="text-white mb-4" size={24} />
              <h3 className="text-2xl font-playfair mb-2">Data Driven</h3>
              <p className="text-sm text-white/50 uppercase tracking-wider">Metrics & Insights</p>
            </div>
            <div className="p-6 border border-white/10 bg-white/[0.02]">
              <Globe className="text-white mb-4" size={24} />
              <h3 className="text-2xl font-playfair mb-2">200+</h3>
              <p className="text-sm text-white/50 uppercase tracking-wider">Nationalities</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Tiers */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10">
        <div className="text-center mb-16">
          <h2 className="text-sm uppercase tracking-[0.3em] text-[#a89065] mb-4">Engagement Levels</h2>
          <h3 className="text-4xl md:text-5xl font-playfair">Partnership Tiers</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/5 p-8 border border-white/10 hover:border-white/30 transition-colors">
            <h4 className="text-2xl font-playfair mb-2 text-[#a89065]">Title Partner</h4>
            <div className="w-12 h-[1px] bg-white/20 mb-6" />
            <p className="text-white/60 leading-relaxed font-light">Exclusive naming rights to major precincts (e.g., The Promenade), deep integration across all digital touchpoints, and first refusal on mega-events.</p>
          </div>
          <div className="bg-white/5 p-8 border border-white/10 hover:border-white/30 transition-colors">
            <h4 className="text-2xl font-playfair mb-2 text-white/90">Category Sponsor</h4>
            <div className="w-12 h-[1px] bg-white/20 mb-6" />
            <p className="text-white/60 leading-relaxed font-light">Owning your industry vertical (Automotive, Tech, Finance) with dedicated experiential zones and targeted media allocations.</p>
          </div>
          <div className="bg-white/5 p-8 border border-white/10 hover:border-white/30 transition-colors">
            <h4 className="text-2xl font-playfair mb-2 text-white/90">Event Partner</h4>
            <div className="w-12 h-[1px] bg-white/20 mb-6" />
            <p className="text-white/60 leading-relaxed font-light">High-impact, short-term alignments with our calendar of global festivals, fashion weeks, and seasonal celebrations.</p>
          </div>
        </div>
      </section>

      {/* Audience Data */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10">
        <h2 className="text-3xl md:text-5xl font-playfair mb-12 text-center">Audience Data</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/5 p-8 border border-white/10">
            <p className="text-sm uppercase tracking-widest text-[#a89065] mb-6">Demographic Split</p>
            <div className="flex w-full h-3 rounded-full overflow-hidden bg-white/10 mb-4 cursor-pointer">
              <div 
                className="bg-white h-full relative group/tourist" 
                style={{ width: '65%' }}
              >
                <div className="absolute opacity-0 group-hover/tourist:opacity-100 transition-opacity duration-300 bottom-full left-1/2 -translate-x-1/2 mb-2 bg-[#a89065] text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10 pointer-events-none">
                  Tourists: 68.25M
                </div>
              </div>
              <div 
                className="bg-[#a89065] h-full relative group/resident" 
                style={{ width: '35%' }}
              >
                <div className="absolute opacity-0 group-hover/resident:opacity-100 transition-opacity duration-300 bottom-full left-1/2 -translate-x-1/2 mb-2 bg-white text-black text-xs px-2 py-1 rounded whitespace-nowrap z-10 pointer-events-none">
                  Residents: 36.75M
                </div>
              </div>
            </div>
            <div className="flex justify-between text-xs text-white/50">
              <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-white block"></span>Tourists (65%)</span>
              <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#a89065] block"></span>Residents (35%)</span>
            </div>
          </div>
          
          <div className="bg-white/5 p-8 border border-white/10 relative group cursor-help">
            <p className="text-sm uppercase tracking-widest text-[#a89065] mb-4">Average Dwell Time</p>
            <h3 className="text-4xl md:text-5xl font-playfair mb-2">4.5 Hrs</h3>
            <p className="text-sm text-white/50">Leading to unparalleled brand engagement depth.</p>
            
            <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-300 top-4 right-4 bg-white text-black p-4 text-xs w-48 shadow-xl z-20 pointer-events-none hidden md:block">
              <p className="font-bold mb-1">Dwell Time Breakdown:</p>
              <ul className="space-y-1 text-black/70">
                <li>• Retail: 2.0 Hrs</li>
                <li>• F&B: 1.5 Hrs</li>
                <li>• Entertainment: 1.0 Hr</li>
              </ul>
            </div>
          </div>

          <div className="bg-white/5 p-8 border border-white/10 relative group cursor-help">
            <p className="text-sm uppercase tracking-widest text-[#a89065] mb-4">Spending Power</p>
            <p className="text-white/70 font-light leading-relaxed">Our visitors represent a heavily skewed affluent demographic, with over 40% categorized as HNWIs arriving specifically for premium retail.</p>

            <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-300 top-4 right-4 bg-[#a89065] text-white p-4 text-xs w-48 shadow-xl z-20 pointer-events-none hidden md:block">
              <p className="font-bold mb-1 font-sans">Key Insight:</p>
              <p className="text-white/90">Average transaction value in luxury precincts is 3x higher than regional benchmarks.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Activation Examples */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10">
        <h2 className="text-3xl md:text-5xl font-playfair mb-12">Activation Examples</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ACTIVATION_EXAMPLES.map((event, i) => (
            <motion.div 
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative h-64 mb-6 overflow-hidden bg-white/5">
                <Image 
                  src={event.image} 
                  alt={event.title} 
                  fill 
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="text-2xl font-playfair mb-2">{event.title}</h3>
              <p className="text-xs uppercase tracking-[0.2em] text-[#a89065] mb-3">
                {event.stats}
              </p>
              <p className="text-white/60 font-light leading-relaxed">
                {event.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto flex justify-center">
        <div className="bg-white/5 border border-white/10 p-12 text-center max-w-2xl w-full">
           <h3 className="text-3xl font-playfair mb-6">Partner With Us</h3>
           <p className="text-white/60 mb-8 max-w-sm mx-auto">
              Unlock a bespoke sponsorship package designed for your brand's unique objectives.
           </p>
           <button className="bg-white text-black px-8 py-4 uppercase tracking-[0.2em] text-sm font-medium hover:bg-white/90 transition-colors inline-flex items-center gap-2 group">
              Request Media Kit
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
           </button>
        </div>
      </section>

    </main>
  );
}
