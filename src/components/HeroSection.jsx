import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { heroContent } from '../data/mock';

// Video editing panel images for background animation
const editingPanelImages = [
  'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1920&q=80',
  'https://images.unsplash.com/photo-1574717025058-2f8737d2e2b7?w=1920&q=80',
  'https://images.unsplash.com/photo-1695218716405-5b813000e994?w=1920&q=80',
  'https://images.unsplash.com/photo-1603516875773-9a4c1861d5ed?w=1920&q=80',
];

const HeroSection = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Auto-rotate images every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % editingPanelImages.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Editing Panel Background Animation */}
      <div className="absolute inset-0">
        {/* Base dark layer */}
        <div className="absolute inset-0 bg-black z-0" />
        
        {/* Animated editing panel images with Ken Burns effect */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImageIndex}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ 
              opacity: 1, 
              scale: 1.2,
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              opacity: { duration: 2, ease: "easeInOut" },
              scale: { duration: 8, ease: "linear" }
            }}
          >
            <img
              src={editingPanelImages[currentImageIndex]}
              alt="Video editing interface"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/75 z-10" />
        
        {/* Gradient overlays for premium look */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50 z-20" />
        
        {/* Subtle blue tint overlay */}
        <div className="absolute inset-0 bg-cyan-950/20 mix-blend-overlay z-20" />
        
        {/* Vignette effect */}
        <div 
          className="absolute inset-0 z-20"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.6) 100%)'
          }}
        />

        {/* Subtle scan line effect for that editing software feel */}
        <div 
          className="absolute inset-0 z-20 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-30 max-w-5xl mx-auto px-6 lg:px-8 text-center">
        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-8"
        >
          <span className="
            inline-flex items-center gap-2
            px-4 py-2
            bg-white/[0.06]
            backdrop-blur-xl
            border border-white/[0.1]
            rounded-full
            text-white/70 text-sm
          ">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
            Video Editor & Digital Marketing Expert
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.1] tracking-tight mb-8"
        >
          {heroContent.headline.split(' ').map((word, i) => (
            <motion.span
              key={i}
              className={`inline-block mr-3 ${word === 'Cinematic' || word === 'Convert' ? 'bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          {heroContent.subtext}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {/* Primary CTA */}
          <motion.button
            onClick={() => scrollToSection('#portfolio')}
            className="
              group
              flex items-center gap-3
              px-8 py-4
              bg-white text-black
              rounded-full
              font-medium text-base
              transition-all duration-500
              hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]
            "
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Play size={18} className="fill-current" />
            {heroContent.ctaPrimary}
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </motion.button>

          {/* Secondary CTA */}
          <motion.button
            onClick={() => scrollToSection('#contact')}
            className="
              flex items-center gap-3
              px-8 py-4
              bg-white/[0.08]
              backdrop-blur-xl
              border border-white/[0.15]
              rounded-full
              text-white font-medium text-base
              transition-all duration-500
              hover:bg-white/[0.12]
              hover:border-white/[0.25]
              hover:shadow-[0_0_40px_rgba(120,200,255,0.1)]
            "
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {heroContent.ctaSecondary}
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5], height: ["4px", "8px", "4px"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 bg-white/50 rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
