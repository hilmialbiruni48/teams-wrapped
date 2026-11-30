'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { WrappedStats } from '@/types';
import { CoverSlide } from './slides/CoverSlide';
import { TotalHoursSlide } from './slides/TotalHoursSlide';
import { PersonaSlide } from './slides/PersonaSlide';
import { BestieSlide } from './slides/BestieSlide';
import { RhythmSlide } from './slides/RhythmSlide';
import { MarathonSlide } from './slides/MarathonSlide';
import { DynamicSlide } from './slides/DynamicSlide';
import { SummarySlide } from './slides/SummarySlide';
import { sounds } from '@/lib/sound';
import { Volume2, VolumeX, Pause, Play, ChevronLeft, X, Music2 } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface WrappedStoryProps {
  stats: WrappedStats;
  isDemo?: boolean;
}

const SLIDE_DURATION_MS = 6500;
const TOTAL_SLIDES = 8;
const BG_TRACK_SRC = '/audio/jannabi-together.mp3';

// Chrome color mode per slide (Teams Obsidian dark vs Editorial Paper light vs Teams Iris)
const SLIDE_THEMES: Array<'light' | 'dark' | 'iris'> = [
  'light', // 0: Cover (Three.js Op-Art Checkerboard + red 26)
  'dark',  // 1: Total Minutes/Hours (Three.js Teams Obsidian + periwinkle count-up)
  'dark',  // 2: Persona Spotlight (Teams Obsidian + concentric yellow/iris swirl)
  'light', // 3: Top Collaborators (Paper + stacked black bars + iris/red dots)
  'light', // 4: Weekly Rhythm (Paper + anime.js bar chart growth)
  'dark',  // 5: Marathon Extremes (Teams Obsidian + lime stat)
  'light', // 6: Dynamic & Fun Facts (Paper + Teams Iris vs HAKA Teal split)
  'iris',  // 7: Grand Summary Card (Three.js Teams Iris kinetic canvas)
];

export const WrappedStory: React.FC<WrappedStoryProps> = ({ stats, isDemo = false }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [needsAudioUnlock, setNeedsAudioUnlock] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const elapsedBeforePauseRef = useRef<number>(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isMutedRef = useRef(false);
  const isUserPausedRef = useRef(false);

  const isPaused = isUserPaused || isHolding;

  // Keep refs synced for event callbacks
  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    isUserPausedRef.current = isUserPaused;
  }, [isUserPaused]);

  // Attempt to start background track cleanly (handles browser autoplay policies)
  const ensureAudioPlaying = useCallback(async (forceUnmute = false) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (forceUnmute) {
      audio.muted = false;
      sounds.enabled = true;
      setIsMuted(false);
      isMutedRef.current = false;
    } else {
      audio.muted = isMutedRef.current;
    }

    if (isUserPausedRef.current) return;

    try {
      await audio.play();
      setNeedsAudioUnlock(false);
    } catch {
      // Browser blocked autoplay with sound before user gesture
      setNeedsAudioUnlock(true);
    }
  }, []);

  // Initialize background music on mount and clean up on unmount
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.55;
    audio.muted = false;

    audio
      .play()
      .then(() => {
        setNeedsAudioUnlock(false);
      })
      .catch(() => {
        // Autoplay blocked: wait for first user gesture or unmute tap
        setNeedsAudioUnlock(true);
      });

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  // Sync audio pause/play with explicit Pause button / Spacebar
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isUserPaused) {
      audio.pause();
    } else if (!needsAudioUnlock) {
      audio.play().catch(() => {
        setNeedsAudioUnlock(true);
      });
    }
  }, [isUserPaused, needsAudioUnlock]);

  const nextSlide = useCallback(() => {
    if (needsAudioUnlock && !isMutedRef.current) {
      void ensureAudioPlaying(false);
    }
    if (currentSlide < TOTAL_SLIDES - 1) {
      setCurrentSlide((prev) => prev + 1);
      setProgress(0);
      elapsedBeforePauseRef.current = 0;
      startTimeRef.current = Date.now();
      sounds.playTransition();
    }
  }, [currentSlide, ensureAudioPlaying, needsAudioUnlock]);

  const prevSlide = useCallback(() => {
    if (needsAudioUnlock && !isMutedRef.current) {
      void ensureAudioPlaying(false);
    }
    if (currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
      setProgress(0);
      elapsedBeforePauseRef.current = 0;
      startTimeRef.current = Date.now();
      sounds.playClick();
    }
  }, [currentSlide, ensureAudioPlaying, needsAudioUnlock]);

  const replay = () => {
    setCurrentSlide(0);
    setProgress(0);
    setIsUserPaused(false);
    elapsedBeforePauseRef.current = 0;
    startTimeRef.current = Date.now();
    sounds.playTransition();

    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = 0;
      if (!isMutedRef.current) {
        audio.muted = false;
      }
      audio
        .play()
        .then(() => setNeedsAudioUnlock(false))
        .catch(() => setNeedsAudioUnlock(true));
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === ' ') {
        e.preventDefault();
        setIsUserPaused((p) => !p);
      }
      if (e.key === 'm' || e.key === 'M') {
        const audio = audioRef.current;
        if (!audio) return;
        const nextMuted = !isMutedRef.current;
        audio.muted = nextMuted;
        sounds.enabled = !nextMuted;
        setIsMuted(nextMuted);
        if (!nextMuted && !isUserPausedRef.current) {
          audio.play().then(() => setNeedsAudioUnlock(false)).catch(() => {});
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const toggleMute = () => {
    const audio = audioRef.current;

    // If audio was blocked by browser autoplay, tapping sound button unlocks & plays unmuted
    if (needsAudioUnlock) {
      void ensureAudioPlaying(true);
      return;
    }

    const nextMuted = !isMuted;
    sounds.enabled = !nextMuted;
    setIsMuted(nextMuted);

    if (audio) {
      audio.muted = nextMuted;
      if (!nextMuted && !isUserPaused && audio.paused) {
        audio.play().catch(() => setNeedsAudioUnlock(true));
      }
    }
  };

  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    if (currentSlide === TOTAL_SLIDES - 1) {
      return;
    }

    startTimeRef.current = Date.now() - elapsedBeforePauseRef.current;

    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min(100, (elapsed / SLIDE_DURATION_MS) * 100);
      setProgress(pct);

      if (elapsed >= SLIDE_DURATION_MS) {
        nextSlide();
      }
    }, 40);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      elapsedBeforePauseRef.current = Date.now() - startTimeRef.current;
    };
  }, [currentSlide, isPaused, nextSlide]);

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (needsAudioUnlock && !isMutedRef.current) {
      void ensureAudioPlaying(false);
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;

    if ((e.target as HTMLElement).closest('button, a')) return;

    if (x < width * 0.3) {
      prevSlide();
    } else {
      nextSlide();
    }
  };

  const theme = SLIDE_THEMES[currentSlide] ?? 'light';
  const isLightChrome = theme === 'dark' || theme === 'iris';
  const soundOff = isMuted || needsAudioUnlock;

  const frameBgClass =
    theme === 'dark'
      ? 'bg-[#161724]'
      : theme === 'iris'
      ? 'bg-[#333782]'
      : 'bg-[#F5F5F2]';

  return (
    <main
      className="min-h-screen w-full bg-[#0F101A] flex items-center justify-center sm:p-4 md:p-6 select-none overflow-hidden relative"
      style={{
        backgroundImage:
          'radial-gradient(rgba(91, 95, 199, 0.16) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }}
    >
      {/* Background Story Soundtrack */}
      <audio ref={audioRef} src={BG_TRACK_SRC} loop preload="auto" playsInline />

      {/* Vertical Spotify Wrapped Story Phone Frame */}
      <div
        className={`w-full h-screen sm:h-[780px] sm:max-w-[404px] sm:rounded-[30px] relative shadow-[0_32px_90px_rgba(0,0,0,0.65)] ring-1 ring-white/12 flex flex-col overflow-hidden transition-colors duration-300 ${frameBgClass}`}
        onClick={handleContainerClick}
        onMouseDown={() => setIsHolding(true)}
        onMouseUp={() => setIsHolding(false)}
        onMouseLeave={() => setIsHolding(false)}
        onTouchStart={() => setIsHolding(true)}
        onTouchEnd={() => setIsHolding(false)}
      >
        {/* Top Control Bar (Minimal Spotify Wrapped Chrome) */}
        <header className="px-4 pt-3.5 pb-2 z-30 shrink-0 bg-transparent">
          {/* Thin Story Progress Segments */}
          <div className="flex items-center gap-1 mb-3">
            {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => {
              let fillPercent = 0;
              if (idx < currentSlide) fillPercent = 100;
              else if (idx === currentSlide) fillPercent = currentSlide === TOTAL_SLIDES - 1 ? 100 : progress;

              return (
                <div
                  key={idx}
                  className={`h-[3px] flex-1 rounded-full overflow-hidden cursor-pointer transition-colors ${
                    isLightChrome ? 'bg-white/25' : 'bg-[#14151F]/20'
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (needsAudioUnlock && !isMutedRef.current) {
                      void ensureAudioPlaying(false);
                    }
                    setCurrentSlide(idx);
                    setProgress(0);
                    elapsedBeforePauseRef.current = 0;
                  }}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-75 ease-linear ${
                      isLightChrome ? 'bg-white' : 'bg-[#14151F]'
                    }`}
                    style={{ width: `${fillPercent}%` }}
                  />
                </div>
              );
            })}
          </div>

          {/* Minimal Top Nav Row */}
          <div className={`flex items-center justify-between ${isLightChrome ? 'text-white' : 'text-[#14151F]'}`}>
            {/* Left: Back / Prev */}
            <div className="flex items-center gap-1.5">
              {currentSlide > 0 ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prevSlide();
                  }}
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                    isLightChrome ? 'hover:bg-white/15' : 'hover:bg-black/10'
                  }`}
                  title="Previous slide"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
                </button>
              ) : (
                <Link
                  href="/"
                  onClick={(e) => e.stopPropagation()}
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                    isLightChrome ? 'hover:bg-white/15' : 'hover:bg-black/10'
                  }`}
                  title="Back to home"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
                </Link>
              )}
              {isDemo && (
                <span
                  className={`text-[9px] px-2 py-0.5 rounded-full font-extrabold uppercase tracking-wider ${
                    isLightChrome
                      ? 'bg-white/15 text-white'
                      : 'bg-[#5B5FC7] text-white'
                  }`}
                >
                  DEMO
                </span>
              )}
            </div>

            {/* Center: HAKA Wrapped Lockup */}
            <div className="flex items-center gap-1.5">
              <div className="px-2.5 py-1 rounded-full bg-white/95 shadow-xs flex items-center gap-1.5">
                <Image
                  src="/haka-logo.png"
                  alt="HAKA"
                  width={1024}
                  height={282}
                  className="h-3 w-auto object-contain"
                />
                <span className="text-[9px] font-extrabold tracking-tight text-[#5B5FC7]">
                  WRAPPED
                </span>
              </div>
            </div>

            {/* Right: Pause, Sound (Unmute/Mute), Exit */}
            <div className="flex items-center gap-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsUserPaused((p) => !p);
                }}
                className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                  isLightChrome ? 'hover:bg-white/15' : 'hover:bg-black/10'
                }`}
                title={isUserPaused ? 'Resume' : 'Pause'}
              >
                {isUserPaused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5 fill-current" />}
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMute();
                }}
                className={`h-7 rounded-full flex items-center justify-center gap-1 transition-all ${
                  soundOff
                    ? 'px-2 bg-[#5B5FC7] text-white shadow-sm'
                    : isLightChrome
                    ? 'w-7 hover:bg-white/15'
                    : 'w-7 hover:bg-black/10'
                }`}
                title={soundOff ? 'Unmute music (Jannabi - Together)' : 'Mute music'}
                aria-label={soundOff ? 'Unmute music' : 'Mute music'}
              >
                {soundOff ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    <span className="text-[9px] font-extrabold uppercase tracking-wide">Unmute</span>
                  </>
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
              </button>

              <Link
                href="/"
                onClick={(e) => e.stopPropagation()}
                className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                  isLightChrome ? 'hover:bg-white/15' : 'hover:bg-black/10'
                }`}
                title="Exit Wrapped"
              >
                <X className="w-3.5 h-3.5 stroke-[2.5]" />
              </Link>
            </div>
          </div>

          {/* Subtle Now-Playing Pill when sound is active or awaiting unmute */}
          <div className="mt-2 flex justify-center">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleMute();
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-colors ${
                isLightChrome
                  ? 'bg-white/12 text-white/85 hover:bg-white/20'
                  : 'bg-[#14151F]/8 text-[#14151F]/80 hover:bg-[#14151F]/15'
              }`}
            >
              <Music2 className={`w-3 h-3 ${!soundOff && !isUserPaused ? 'animate-pulse text-[#5BD400]' : ''}`} />
              <span>Jannabi — Together!</span>
              <span className="opacity-60">•</span>
              <span>{soundOff ? 'Tap to unmute' : isUserPaused ? 'Paused' : 'Playing'}</span>
            </button>
          </div>
        </header>

        {/* Story Body */}
        <div className="flex-1 w-full overflow-hidden relative">
          {currentSlide === 0 && <CoverSlide stats={stats} onNext={nextSlide} />}
          {currentSlide === 1 && <TotalHoursSlide stats={stats} />}
          {currentSlide === 2 && <PersonaSlide stats={stats} />}
          {currentSlide === 3 && <BestieSlide stats={stats} />}
          {currentSlide === 4 && <RhythmSlide stats={stats} />}
          {currentSlide === 5 && <MarathonSlide stats={stats} />}
          {currentSlide === 6 && <DynamicSlide stats={stats} />}
          {currentSlide === 7 && <SummarySlide stats={stats} onReplay={replay} isDemo={isDemo} />}
        </div>
      </div>
    </main>
  );
};
