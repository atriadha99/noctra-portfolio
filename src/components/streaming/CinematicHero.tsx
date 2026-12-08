'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Info, Volume2, VolumeX, Plus, Check, Download, MapPin, Pause, PlayCircle } from 'lucide-react';
import { projectsData } from '@/data/projects';
import { useStreamingStore } from '@/store/streamingStore';
import { useLanguageStore } from '@/store/languageStore';
import SimulatedVideoPreview from './SimulatedVideoPreview';

const featuredProjects = projectsData.filter((p) => p.isFeatured).slice(0, 4);

export default function CinematicHero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  const { openModal, toggleBookmark, isBookmarked, isMuted, toggleMute } = useStreamingStore();
  const { language, t } = useLanguageStore();

  const currentProject = featuredProjects[currentIndex] || featuredProjects[0];
  const bookmarked = isBookmarked(currentProject.id);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % featuredProjects.length);
    setProgress(0);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const intervalTime = 8000;
    const stepTime = 100;
    const increment = (stepTime / intervalTime) * 100;
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          handleNext();
          return 0;
        }
        return prev + increment;
      });
    }, stepTime);
    return () => clearInterval(timer);
  }, [isPaused, handleNext]);

  // Pause rotation on focus within hero
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const onFocusIn = () => setIsPaused(true);
    const onFocusOut = (e: FocusEvent) => {
      if (!el.contains(e.relatedTarget as Node)) setIsPaused(false);
    };
    el.addEventListener('focusin', onFocusIn);
    el.addEventListener('focusout', onFocusOut);
    return () => {
      el.removeEventListener('focusin', onFocusIn);
      el.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label="Cinematic Featured Billboard"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full min-h-[85vh] sm:min-h-[92vh] flex flex-col justify-end overflow-hidden pt-28 pb-20 sm:pb-28 px-4 sm:px-8 md:px-12 select-none bg-[#141414]"
    >
      {/* Background Cinematic Visual / Simulated Video */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#141414]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentProject.id}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={`/covers/${currentProject.id}.webp?v=5`}
              alt={currentProject.title}
              className="absolute inset-0 w-full h-full object-cover object-top opacity-60 md:opacity-70 transition-opacity duration-700"
              onError={(e) => {
                (e.currentTarget as HTMLElement).style.display = 'none';
              }}
            />
            <SimulatedVideoPreview
              project={currentProject}
              isPlaying={true}
              isMuted={isMuted}
              className="w-full h-full object-cover mix-blend-screen opacity-30"
            />
          </motion.div>
        </AnimatePresence>
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              'linear-gradient(77deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.65) 40%, rgba(0,0,0,0.15) 75%, rgba(0,0,0,0) 90%)',
          }}
        />
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, transparent 45%, rgba(20,20,20,0.5) 70%, #141414 100%)',
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-black/80 to-transparent z-10 pointer-events-none" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-20 max-w-4xl space-y-5 sm:space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/20 bg-black/50 backdrop-blur-sm text-[11px] sm:text-xs font-mono tracking-widest text-zinc-200 uppercase"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          {t('Terbuka untuk pekerjaan paruh waktu, freelance, kontrak, dan proyek', 'Open to part-time, freelance, contract, and project-based work')}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="space-y-2"
        >
          <p className="text-xs sm:text-sm font-mono tracking-[0.2em] text-zinc-300 uppercase">
            {t('Portofolio', 'Portfolio')}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.05] drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]">
            Andika Agung Triadha
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl font-semibold text-zinc-100">
            Front-End Developer
          </p>
          <p className="flex items-center gap-2 text-sm sm:text-base text-zinc-300 font-mono">
            <MapPin className="w-4 h-4 text-[#E50914] shrink-0" />
            {t('Indonesia', 'Indonesia')}
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-sm sm:text-base md:text-lg text-zinc-200 leading-relaxed max-w-2xl font-light"
        >
          {t(
            'Saya membangun pengalaman web dan mobile yang rapi, performa baik, dan siap produksi — dari antarmuka hingga integrasi data.',
            'I build clean, performant, production-ready web and mobile experiences — from interface to data integration.'
          )}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap items-center gap-3 pt-2"
        >
          <a
            href="#catalog"
            className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-2.5 sm:py-3 rounded-[4px] bg-white text-black font-bold text-sm sm:text-base hover:bg-white/80 transition-colors shadow-lg"
          >
            <Play className="w-5 h-5 fill-black" />
            {t('Lihat Proyek', 'View Projects')}
          </a>
          <a
            href="/CV-Andika-Agung-Triadha.pdf"
            download="CV-Andika-Agung-Triadha.pdf"
            className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-2.5 sm:py-3 rounded-[4px] bg-[#E50914] hover:bg-[#b80710] text-white font-bold text-sm sm:text-base transition-colors shadow-lg"
          >
            <Download className="w-5 h-5" />
            Download CV
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-2.5 sm:py-3 rounded-[4px] bg-[rgba(109,109,110,0.75)] hover:bg-[rgba(109,109,110,0.5)] text-white font-bold text-sm sm:text-base transition-colors backdrop-blur-sm shadow-lg"
          >
            <Info className="w-5 h-5" />
            {t('Kontak', 'Contact')}
          </a>
        </motion.div>

        {/* Featured project strip (still visible) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="pt-6 border-t border-white/10 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[11px] font-mono tracking-widest text-zinc-400 uppercase">
              {t('Proyek unggulan', 'Featured project')}
            </p>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-white border border-white/20 rounded px-2.5 py-1 bg-black/40"
              aria-label={isPaused ? t('Lanjut putar sorotan', 'Resume featured rotation') : t('Jeda putar sorotan', 'Pause featured rotation')}
            >
              {isPaused ? <PlayCircle className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              {isPaused ? t('Lanjut', 'Resume') : t('Jeda', 'Pause')}
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-white font-bold text-lg sm:text-xl">{currentProject.title}</span>
            <span className="text-zinc-400 text-sm hidden sm:inline">—</span>
            <span className="text-zinc-300 text-sm sm:text-base line-clamp-2 max-w-xl">
              {language === 'en' && currentProject.taglineEn ? currentProject.taglineEn : currentProject.tagline}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => openModal(currentProject)}
              className="text-xs font-mono px-3 py-1.5 rounded border border-white/30 text-white hover:bg-white/10"
            >
              {t('Detail proyek', 'Project details')}
            </button>
            {(currentProject.verifiedLiveUrl || (currentProject.projectUrl && currentProject.projectUrl.startsWith('http'))) && (
              <a
                href={currentProject.verifiedLiveUrl || currentProject.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono px-3 py-1.5 rounded bg-white text-black font-bold hover:bg-white/90"
              >
                {t('Buka demo', 'Open demo')}
              </a>
            )}
          </div>
        </motion.div>
      </div>

      {/* Right controls */}
      <div className="absolute right-4 sm:right-8 bottom-24 sm:bottom-28 z-20 flex items-center gap-3">
        <button
          onClick={toggleMute}
          aria-label={isMuted ? t('Nyalakan audio latar', 'Unmute ambient audio') : t('Matikan audio latar', 'Mute ambient audio')}
          className="w-10 h-10 rounded-full border border-white/50 bg-[rgba(42,42,42,0.7)] hover:border-white text-white flex items-center justify-center transition-colors"
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
      </div>

      <div className="relative z-20 flex items-center gap-1.5 mt-8 sm:mt-10">
        {featuredProjects.map((proj, idx) => (
          <button
            key={proj.id}
            onClick={() => {
              setCurrentIndex(idx);
              setProgress(0);
            }}
            aria-label={`Slide ${idx + 1}`}
            className="h-1 rounded-full overflow-hidden transition-all duration-300"
            style={{
              width: currentIndex === idx ? '36px' : '12px',
              backgroundColor: currentIndex === idx ? '#E50914' : 'rgba(255,255,255,0.35)',
            }}
          />
        ))}
      </div>
    </section>
  );
}
