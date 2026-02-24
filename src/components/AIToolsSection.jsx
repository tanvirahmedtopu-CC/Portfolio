import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Boxes } from 'lucide-react';
import { aiModels, aiPlatforms } from '../data/mock';
import GlassCard from './GlassCard';

// Custom Logo Components
const GoogleVeoLogo = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    <circle cx="50" cy="50" r="40" fill="#4285F4" />
    <circle cx="35" cy="40" r="8" fill="#EA4335" />
    <circle cx="65" cy="40" r="8" fill="#FBBC05" />
    <circle cx="50" cy="65" r="8" fill="#34A853" />
  </svg>
);

const OpenAILogo = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    <circle cx="50" cy="50" r="45" fill="none" stroke="#10A37F" strokeWidth="6" />
    <path d="M50 20 L50 80 M20 50 L80 50" stroke="#10A37F" strokeWidth="6" strokeLinecap="round" />
    <circle cx="50" cy="50" r="15" fill="#10A37F" />
  </svg>
);

const KlingLogo = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    <rect x="10" y="10" width="80" height="80" rx="15" fill="#FF6B35" />
    <text x="50" y="62" textAnchor="middle" fill="white" fontSize="32" fontWeight="bold" fontFamily="Arial">K</text>
  </svg>
);

const SeedreamLogo = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    <circle cx="50" cy="50" r="40" fill="#6366F1" />
    <path d="M50 25 L65 45 L50 55 L35 45 Z" fill="white" />
    <path d="M50 55 L65 65 L50 75 L35 65 Z" fill="white" opacity="0.7" />
  </svg>
);

const AnthropicLogo = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    <circle cx="50" cy="50" r="40" fill="#D97706" />
    <path d="M30 65 L50 30 L70 65 Z" fill="white" />
    <rect x="45" y="50" width="10" height="20" fill="#D97706" />
  </svg>
);

const HiggsFieldLogo = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    <rect x="15" y="15" width="70" height="70" rx="12" fill="#1E40AF" />
    <circle cx="50" cy="50" r="20" fill="none" stroke="white" strokeWidth="4" />
    <circle cx="50" cy="50" r="8" fill="white" />
  </svg>
);

const HeyGenLogo = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    <circle cx="50" cy="50" r="40" fill="#7C3AED" />
    <circle cx="50" cy="40" r="15" fill="white" />
    <path d="M35 60 Q50 80 65 60" fill="white" />
  </svg>
);

const RunwayLogo = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    <rect x="10" y="10" width="80" height="80" rx="10" fill="#000" />
    <rect x="25" y="40" width="50" height="3" fill="white" />
    <rect x="25" y="50" width="50" height="3" fill="white" />
    <rect x="25" y="60" width="30" height="3" fill="white" />
  </svg>
);

const InVideoLogo = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    <rect x="10" y="10" width="80" height="80" rx="15" fill="#6D28D9" />
    <polygon points="40,30 40,70 70,50" fill="white" />
  </svg>
);

const CaptionsLogo = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    <rect x="10" y="10" width="80" height="80" rx="15" fill="#EC4899" />
    <rect x="25" y="55" width="50" height="8" rx="4" fill="white" />
    <rect x="30" y="40" width="40" height="8" rx="4" fill="white" opacity="0.7" />
  </svg>
);

const OpusClipLogo = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    <circle cx="50" cy="50" r="40" fill="#F59E0B" />
    <circle cx="50" cy="50" r="25" fill="none" stroke="white" strokeWidth="5" />
    <circle cx="50" cy="50" r="10" fill="white" />
  </svg>
);

const DescriptLogo = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    <rect x="10" y="10" width="80" height="80" rx="15" fill="#10B981" />
    <rect x="25" y="30" width="8" height="40" fill="white" />
    <rect x="38" y="40" width="8" height="30" fill="white" />
    <rect x="51" y="35" width="8" height="35" fill="white" />
    <rect x="64" y="45" width="8" height="25" fill="white" />
  </svg>
);

const AIToolsSection = () => {
  const getModelLogo = (name) => {
    switch (name) {
      case "Google Veo 3.2": return <GoogleVeoLogo />;
      case "Sora 2": return <OpenAILogo />;
      case "Kling 3.0": return <KlingLogo />;
      case "Seedream 4": return <SeedreamLogo />;
      case "Claude 4.5 Opus": return <AnthropicLogo />;
      default: return null;
    }
  };

  const getPlatformLogo = (name) => {
    switch (name) {
      case "Higgsfield": return <HiggsFieldLogo />;
      case "HeyGen": return <HeyGenLogo />;
      case "Runway": return <RunwayLogo />;
      case "InVideo": return <InVideoLogo />;
      case "Captions": return <CaptionsLogo />;
      case "Opus Clip": return <OpusClipLogo />;
      case "Descript": return <DescriptLogo />;
      default: return null;
    }
  };

  return (
    <section id="ai" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#060609] to-black" />

      {/* Animated orb */}
      <motion.div
        className="absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(60,120,180,0.08) 0%, transparent 70%)',
        }}
        animate={{
          x: [0, 80, 0],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-cyan-400 text-sm font-medium tracking-widest uppercase mb-4 block"
          >
            AI Technology
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-4"
          >
            AI Models &{' '}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Tools
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/40 max-w-xl mx-auto"
          >
            Leveraging cutting-edge AI technology to create the future of video content
          </motion.p>
        </div>

        {/* AI Models */}
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-lg font-medium text-white/70 mb-6 flex items-center gap-3"
          >
            <Cpu size={20} className="text-cyan-400" />
            AI Models Used
          </motion.h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {aiModels.map((model, index) => (
              <GlassCard
                key={model.id}
                delay={0.1 * index}
                className="p-5 text-center"
              >
                <div className="w-14 h-14 mx-auto mb-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center p-2 overflow-hidden">
                  {getModelLogo(model.name)}
                </div>
                <h4 className="text-sm font-medium text-white">
                  {model.name}
                </h4>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* AI Platforms */}
        <div>
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-lg font-medium text-white/70 mb-6 flex items-center gap-3"
          >
            <Boxes size={20} className="text-cyan-400" />
            AI Creation Platforms
          </motion.h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {aiPlatforms.map((platform, index) => (
              <GlassCard
                key={platform.id}
                delay={0.08 * index}
                className="p-4 text-center"
              >
                <div className="w-12 h-12 mx-auto mb-2 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center p-2 overflow-hidden">
                  {getPlatformLogo(platform.name)}
                </div>
                <h4 className="text-xs font-medium text-white/80">
                  {platform.name}
                </h4>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIToolsSection;
