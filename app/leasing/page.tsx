"use client";

import Link from 'next/link';
import { motion } from 'motion/react';
import Image from 'next/image';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

const LEASING_CATEGORIES = [
  {
    id: 'luxury',
    title: 'Luxury Flagships',
    subtitle: 'Fashion Avenue & Beyond',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1920&q=80',
    pitch: 'Position your marquee brand among the world\'s most elite names. Fashion Avenue provides an elevated, bespoke environment for ultra-high-net-worth clientele.',
    benefits: ['Bespoke facades', 'VIP drop-off access', 'Dedicated concierge', 'Private client lounges']
  },
  {
    id: 'retail',
    title: 'Prime Retail',
    subtitle: 'High Footfall Zones',
    image: 'https://images.unsplash.com/photo-1555529771-835f59fc5efe?auto=format&fit=crop&w=1920&q=80',
    pitch: 'Capitalize on our 105M+ annual visitors. Ideal for global lifestyle brands looking to dominate category sales and mindshare.',
    benefits: ['High visibility corridors', 'Flexible floorplates', 'Proximity to major anchors', 'Integrated digital signage']
  },
  {
    id: 'fnb',
    title: 'F&B Destinations',
    subtitle: 'Culinary Experiences',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1920&q=80',
    pitch: 'From Michelin-starred concepts to viral quick-service hits. Become a cornerstone of our expansive dining ecosystem.',
    benefits: ['Fountain views', 'Late-night licenses', 'Terrace seating', 'Dedicated exhaust ecosystems']
  },
  {
    id: 'popup',
    title: 'Pop-Up & Experiential',
    subtitle: 'Short-Term Impact',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1920&q=80',
    pitch: 'Test markets, launch products, or create temporary buzz in our grand atriums and high-traffic nodes.',
    benefits: ['Turnkey modular builds', '3-to-6 month terms', 'Maximum brand exposure', 'Social media amplification']
  }
];

export default function LeasingModule() {
  const [activeTab, setActiveTab] = useState(LEASING_CATEGORIES[0].id);

  const activeContent = LEASING_CATEGORIES.find(c => c.id === activeTab) || LEASING_CATEGORIES[0];

  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-[#a89065] selection:text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md py-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors uppercase tracking-[0.1em] text-sm font-medium">
            <ArrowLeft size={16} />
            Back to Deck
          </Link>
          <span className="text-xl font-bold font-playfair tracking-wider uppercase">
            Leasing Paths
          </span>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-40 pb-12 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
        >
          <h1 className="text-5xl md:text-7xl font-playfair mb-6 leading-tight">
            Find Your Place in the Ecosystem
          </h1>
          <p className="text-xl text-white/50 font-light font-Inter leading-relaxed mb-12">
            Our leasing strategy is meticulously segmented. We don't just rent space; we curate neighborhoods to ensure adjacencies drive maximum value for your brand.
          </p>
        </motion.div>
      </section>

      {/* Interactive Tabs */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto pb-32">
        <div className="flex border-b border-white/10 mb-12 overflow-x-auto no-scrollbar">
          {LEASING_CATEGORIES.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`px-8 py-4 whitespace-nowrap uppercase tracking-widest text-sm font-medium transition-all duration-300 relative ${
                activeTab === category.id ? 'text-white' : 'text-white/40 hover:text-white/70'
              }`}
            >
              {category.title}
              {activeTab === category.id && (
                <motion.div 
                  layoutId="activeTabIndicator"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-[#a89065]" 
                />
              )}
            </button>
          ))}
        </div>

        {/* Content Display */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            key={activeContent.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-sm uppercase tracking-[0.3em] text-[#a89065] mb-4">
              {activeContent.subtitle}
            </h3>
            <h2 className="text-4xl md:text-5xl font-playfair mb-6">
              {activeContent.title}
            </h2>
            <p className="text-lg text-white/70 font-light leading-relaxed mb-10">
              {activeContent.pitch}
            </p>
            
            <h4 className="text-lg font-medium mb-4">Key Benefits</h4>
            <ul className="space-y-4 mb-10">
              {activeContent.benefits.map((benefit, i) => (
                <li key={i} className="flex items-center gap-3 text-white/80">
                  <CheckCircle2 className="text-[#a89065]" size={18} />
                  {benefit}
                </li>
              ))}
            </ul>

            <button className="bg-white text-black px-8 py-4 uppercase tracking-[0.2em] text-sm font-medium hover:bg-white/90 transition-colors">
              Request Leasing Pack
            </button>
          </motion.div>

          {/* Image visualizer */}
          <motion.div 
            key={`${activeContent.id}-image`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-full relative h-[60vh] lg:h-[70vh] bg-white/5 overflow-hidden"
          >
            <Image 
              src={activeContent.image}
              alt={activeContent.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </motion.div>
        </div>
      </section>

    </main>
  );
}
