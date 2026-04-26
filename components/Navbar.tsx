"use client";

import { useEffect, useState } from 'react';
import { NAV_LINKS } from '@/lib/data';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
          isScrolled && !isMenuOpen ? 'glass py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link href="/" onClick={() => setIsMenuOpen(false)} className="text-xl md:text-2xl font-bold font-playfair tracking-widest uppercase z-[110] text-white">
            The Dubai Mall
          </Link>

          <button
            className="z-[110] text-white flex items-center gap-3 uppercase tracking-widest text-sm hover:text-white/70 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="hidden md:block font-medium">{isMenuOpen ? 'Close' : 'Menu'}</span>
            {isMenuOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {/* Full Screen Overlay Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[90] bg-black/95 backdrop-blur-2xl flex flex-col justify-center"
          >
            <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="flex flex-col gap-6 md:gap-8">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 20, opacity: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * i, ease: "easeOut" }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="group flex items-center text-4xl md:text-6xl font-playfair tracking-tight text-white/50 hover:text-white transition-all duration-500"
                    >
                      <span className="text-sm font-mono tracking-widest text-white/20 mr-8 group-hover:text-gold transition-colors">
                        0{i + 1}
                      </span>
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="hidden md:flex flex-col justify-end border-l border-white/10 pl-12 pb-12"
              >
                <div className="space-y-8">
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-white/40 mb-2">Location</h4>
                    <p className="font-light text-white/80">Downtown Dubai<br/>United Arab Emirates</p>
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-white/40 mb-2">Contact</h4>
                    <a href="mailto:leasing@thedubaimall.com" className="font-light text-white/80 hover:text-gold transition-colors">leasing@thedubaimall.com</a>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Background noise/gradient for luxury feel */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-gold/5 via-black to-black opacity-50 z-[-1]" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
