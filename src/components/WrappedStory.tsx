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

const SLIDE_DURATION_MS = 6500;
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

  const toggleMute = () => {
    sounds.enabled = !sounds.enabled;
    setIsMuted(!sounds.enabled);
  };

  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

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

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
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

  return (
    <main className="min-h-screen w-full bg-[#ECEEFE] flex items-center justify-center p-2 md:p-6 select-none overflow-hidden">
      {/* Neo-Brutalist Story Frame */}
      <div
        className="w-full h-full md:h-[760px] md:max-w-[400px] md:rounded-[36px] relative border-[4px] border-black shadow-[10px_10px_0px_0px_#000000] flex flex-col overflow-hidden bg-white"
        onClick={handleContainerClick}
        onMouseDown={() => setIsPaused(true)}
        onMouseUp={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {/* Top Control Bar */}
        <header className="px-4 pt-4 pb-2 z-20 shrink-0 bg-transparent">
          {/* Progress Segments */}
          <div className="flex items-center gap-1 mb-2.5">
            {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => {
              let fillPercent = 0;
              if (idx < currentSlide) fillPercent = 100;
              else if (idx === currentSlide) fillPercent = progress;

              return (
                <div
                  key={idx}
                  className="h-1.5 flex-1 bg-black/20 rounded-full overflow-hidden border border-black/30 cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentSlide(idx);
                    setProgress(0);
                    elapsedBeforePauseRef.current = 0;
                  }}
                >
                  <div
                    className="h-full bg-black transition-all duration-75 ease-linear rounded-full"
                    style={{ width: `${fillPercent}%` }}
                  />
                </div>
              );
            })}
          </div>

          {/* Top Actions: Logo Badge, Sound, Pause, Exit */}
          <div className="flex items-center justify-between text-black">
            <div className="flex items-center gap-1.5">
              <div className="w-5 h-5 rounded-md bg-[#5B5FC7] border-[1.5px] border-black flex items-center justify-center text-[10px] font-black text-white shadow-[1px_1px_0px_0px_#000]">
                T
              </div>
              <span className="text-[11px] font-black uppercase tracking-tight text-black">
                Teams Wrapped • 2026
              </span>
              {isDemo && (
                <span className="text-[9px] px-1.5 py-0.2 bg-[#FFE600] border-[1.5px] border-black text-black font-black rounded shadow-[1px_1px_0px_0px_#000]">
                  DEMO
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsPaused(!isPaused);
                }}
                className="w-7 h-7 rounded-lg bg-white border-[2px] border-black shadow-[2px_2px_0px_0px_#000] flex items-center justify-center text-black active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
                title={isPaused ? 'Resume' : 'Pause'}
              >
                {isPaused ? <Play className="w-3 h-3 fill-black" /> : <Pause className="w-3 h-3 fill-black" />}
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMute();
                }}
                className="w-7 h-7 rounded-lg bg-white border-[2px] border-black shadow-[2px_2px_0px_0px_#000] flex items-center justify-center text-black active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
              </button>

              <Link
                href="/"
                onClick={(e) => e.stopPropagation()}
                className="w-7 h-7 rounded-lg bg-white border-[2px] border-black shadow-[2px_2px_0px_0px_#000] flex items-center justify-center text-black active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
                title="Exit Wrapped"
              >
                <X className="w-3.5 h-3.5 stroke-[2.5]" />
              </Link>
            </div>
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
