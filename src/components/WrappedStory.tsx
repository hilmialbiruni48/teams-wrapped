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
import { Volume2, VolumeX, Pause, Play, X } from 'lucide-react';
import Link from 'next/link';

interface WrappedStoryProps {
  stats: WrappedStats;
  isDemo?: boolean;
}

const SLIDE_DURATION_MS = 6500; // 6.5s per slide
const TOTAL_SLIDES = 8;

export const WrappedStory: React.FC<WrappedStoryProps> = ({ stats, isDemo = false }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(Date.now());
  const elapsedBeforePauseRef = useRef<number>(0);

  const nextSlide = useCallback(() => {
    if (currentSlide < TOTAL_SLIDES - 1) {
      setCurrentSlide((prev) => prev + 1);
      setProgress(0);
      elapsedBeforePauseRef.current = 0;
      startTimeRef.current = Date.now();
      sounds.playTransition();
    }
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
      setProgress(0);
      elapsedBeforePauseRef.current = 0;
      startTimeRef.current = Date.now();
      sounds.playClick();
    }
  }, [currentSlide]);

  const replay = () => {
    setCurrentSlide(0);
    setProgress(0);
    elapsedBeforePauseRef.current = 0;
    startTimeRef.current = Date.now();
    sounds.playTransition();
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === ' ') {
        e.preventDefault();
        setIsPaused((p) => !p);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Audio mute toggle
  const toggleMute = () => {
    sounds.enabled = !sounds.enabled;
    setIsMuted(!sounds.enabled);
  };

  // Timer loop for active slide
  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    // Do not auto-advance on the last summary slide so user can read/share
    if (currentSlide === TOTAL_SLIDES - 1) {
      setProgress(100);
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

  // Click on left/right side of slide
  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;

    // Ignore clicks on buttons/links
    if ((e.target as HTMLElement).closest('button, a')) return;

    if (x < width * 0.3) {
      prevSlide();
    } else {
      nextSlide();
    }
  };

  return (
    <main className="min-h-screen w-full bg-[#07060B] flex items-center justify-center p-0 md:p-6 overflow-hidden">
      {/* Phone/Story Container Frame */}
      <div
        className="w-full h-full md:h-[780px] md:max-w-[420px] md:rounded-[40px] relative bg-gradient-to-b from-[#18162A] via-[#100F1E] to-[#0A0914] shadow-[0_0_60px_rgba(91,95,199,0.35)] border border-[#7F85F5]/20 flex flex-col overflow-hidden"
        onClick={handleContainerClick}
        onMouseDown={() => setIsPaused(true)}
        onMouseUp={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {/* Top Control Bar: Progress Segments & Icons */}
        <header className="px-4 pt-4 pb-2 z-20 shrink-0 select-none bg-gradient-to-b from-black/40 to-transparent">
          {/* Progress Segments */}
          <div className="flex items-center gap-1.5 mb-3">
            {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => {
              let fillPercent = 0;
              if (idx < currentSlide) fillPercent = 100;
              else if (idx === currentSlide) fillPercent = progress;

              return (
                <div
                  key={idx}
                  className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentSlide(idx);
                    setProgress(0);
                    elapsedBeforePauseRef.current = 0;
                  }}
                >
                  <div
                    className="h-full bg-white transition-all duration-75 ease-linear rounded-full"
                    style={{ width: `${fillPercent}%` }}
                  />
                </div>
              );
            })}
          </div>

          {/* Top Actions: Logo, Audio, Pause, Exit */}
          <div className="flex items-center justify-between text-white/80">
            <div className="flex items-center gap-1.5">
              <div className="w-5 h-5 rounded-lg bg-[#5B5FC7] flex items-center justify-center text-[10px] font-black text-white">
                TW
              </div>
              <span className="text-xs font-bold tracking-tight text-white">
                Teams Wrapped {stats.year}
              </span>
              {isDemo && (
                <span className="text-[9px] px-1.5 py-0.2 bg-amber-500/20 text-amber-300 font-extrabold rounded-full border border-amber-500/30">
                  DEMO
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsPaused(!isPaused);
                }}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
                title={isPaused ? 'Resume' : 'Pause'}
              >
                {isPaused ? <Play className="w-3 h-3 fill-white" /> : <Pause className="w-3 h-3 fill-white" />}
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMute();
                }}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
              </button>

              <Link
                href="/"
                onClick={(e) => e.stopPropagation()}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
                title="Exit Wrapped"
              >
                <X className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </header>

        {/* Story Body: Render Active Slide */}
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
