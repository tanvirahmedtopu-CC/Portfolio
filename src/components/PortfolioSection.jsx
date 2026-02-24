import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Play, FolderOpen } from 'lucide-react';
import { portfolioVideos, folderLinks } from '../data/portfolioVideos';
import GlassCard from './GlassCard';

const PortfolioSection = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [playingVideo, setPlayingVideo] = useState(null);

  const categories = [
    { key: 'shortForm', ...portfolioVideos.shortForm },
    { key: 'aiGenerated', ...portfolioVideos.aiGenerated },
    { key: 'commercial', ...portfolioVideos.commercial },
    { key: 'brandStorytelling', ...portfolioVideos.brandStorytelling },
    { key: 'performanceMarketing', ...portfolioVideos.performanceMarketing },
  ];

  const openExternalLink = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="portfolio" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#060609] to-black" />
      
      {/* Decorative element */}
      <motion.div
        className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(50,100,150,0.08) 0%, transparent 70%)',
        }}
        animate={{
          x: [-200, -150, -200],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-cyan-400 text-sm font-medium tracking-widest uppercase mb-4 block"
          >
            Portfolio
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-4"
          >
            Selected{' '}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Work
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/40 max-w-xl mx-auto"
          >
            Browse my video editing portfolio across different categories
          </motion.p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <GlassCard
              key={category.key}
              delay={0.1 * index}
              onClick={() => setSelectedCategory(category)}
              className="group overflow-hidden"
            >
              {/* Thumbnail */}
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={category.thumbnail}
                  alt={category.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Play button overlay */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center">
                    <Play size={24} className="text-white ml-1" fill="white" />
                  </div>
                </motion.div>

                {/* Video count badge */}
                {category.videos && (
                  <div className="absolute top-3 right-3 px-2 py-1 bg-black/50 backdrop-blur-sm rounded-full text-xs text-white/80">
                    {category.videos.length} videos
                  </div>
                )}
                {category.folders && (
                  <div className="absolute top-3 right-3 px-2 py-1 bg-black/50 backdrop-blur-sm rounded-full text-xs text-white/80 flex items-center gap-1">
                    <FolderOpen size={12} />
                    {category.folders.length} folders
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-cyan-300 transition-colors duration-300">
                  {category.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">
                  {category.description}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          <button
            onClick={() => openExternalLink(folderLinks.shortFormEdits)}
            className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-full text-white/70 hover:text-white text-sm transition-all duration-300"
          >
            <FolderOpen size={16} />
            View All Short Form Edits
            <ExternalLink size={14} />
          </button>
          <button
            onClick={() => openExternalLink(folderLinks.reelsTiktoks)}
            className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-full text-white/70 hover:text-white text-sm transition-all duration-300"
          >
            <FolderOpen size={16} />
            View All Reels & TikToks
            <ExternalLink size={14} />
          </button>
          <button
            onClick={() => openExternalLink(folderLinks.aiGenerated)}
            className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-full text-white/70 hover:text-white text-sm transition-all duration-300"
          >
            <FolderOpen size={16} />
            View AI Generated Content
            <ExternalLink size={14} />
          </button>
        </motion.div>
      </div>

      {/* Category Modal */}
      <AnimatePresence>
        {selectedCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl overflow-y-auto"
            onClick={() => {
              setSelectedCategory(null);
              setPlayingVideo(null);
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="relative max-w-5xl w-full my-8 bg-[#0c0c10]/95 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => {
                  setSelectedCategory(null);
                  setPlayingVideo(null);
                }}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <X size={20} />
              </button>

              {/* Header */}
              <div className="relative h-48 md:h-64">
                <img
                  src={selectedCategory.thumbnail}
                  alt={selectedCategory.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c10] via-[#0c0c10]/50 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl md:text-3xl font-semibold text-white mb-2">
                    {selectedCategory.title}
                  </h3>
                  <p className="text-white/50">
                    {selectedCategory.description}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Videos Grid */}
                {selectedCategory.videos && (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
                    {selectedCategory.videos.map((video) => (
                      <motion.div
                        key={video.id}
                        className="relative aspect-[9/16] bg-white/5 rounded-xl overflow-hidden cursor-pointer group"
                        whileHover={{ scale: 1.02 }}
                        onClick={() => setPlayingVideo(video)}
                      >
                        {playingVideo?.id === video.id ? (
                          <video
                            src={video.url}
                            className="w-full h-full object-cover"
                            controls
                            autoPlay
                            playsInline
                          />
                        ) : (
                          <>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-colors">
                                <Play size={20} className="text-white ml-1" fill="white" />
                              </div>
                            </div>
                            <p className="absolute bottom-3 left-3 right-3 text-xs text-white/80 truncate">
                              {video.title}
                            </p>
                          </>
                        )}
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* Folders List */}
                {selectedCategory.folders && (
                  <div className="space-y-3 mb-6">
                    <p className="text-white/50 text-sm mb-3">Available folders:</p>
                    {selectedCategory.folders.map((folder, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-4 bg-white/5 rounded-xl"
                      >
                        <FolderOpen size={20} className="text-cyan-400" />
                        <span className="text-white">{folder.name}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* External Link Button */}
                {selectedCategory.externalLink && (
                  <button
                    onClick={() => openExternalLink(selectedCategory.externalLink)}
                    className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 rounded-xl text-cyan-300 font-medium transition-all duration-300"
                  >
                    <ExternalLink size={18} />
                    View Full Collection
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PortfolioSection;
