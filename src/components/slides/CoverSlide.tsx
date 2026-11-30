'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { animate, createScope, stagger } from 'animejs';
import { WrappedStats } from '@/types';
import { ArrowRight } from 'lucide-react';
import { TeamsWrappedCanvas } from '../TeamsWrappedCanvas';

interface CoverSlideProps {
  stats: WrappedStats;
  onNext: () => void;
}

export const CoverSlide: React.FC<CoverSlideProps> = ({ stats, onNext }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const shortYear = String(stats.year || 2026).slice(-2);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const scope = createScope({ root }).add(() => {
      animate('.cover-year', {
        scale: [1.32, 1],
        opacity: [0, 1],
        duration: 850,
        ease: 'outExpo',
      });

      animate('.cover-emblem', {
        scale: [0.4, 1],
        rotate: [-22, 0],
        opacity: [0, 1],
        duration: 800,
        delay: 140,
        ease: 'outBack(1.5)',
      });

      animate('.cover-reveal', {
        translateY: [22, 0],
        opacity: [0, 1],
        duration: 680,
        delay: stagger(95, { start: 220 }),
        ease: 'outExpo',
      });
    });

    return () => {
      scope.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="flex flex-col items-center justify-between h-full text-center px-6 pt-3 pb-7 relative select-none bg-[#F5F5F2] text-[#14151F] overflow-hidden"
    >
      {/* Live Three.js WebGL Radial Op-Art Checkerboard (Teams Obsidian & Paper) */}
      <TeamsWrappedCanvas mode="cover" />

      {/* Top Brand Lockup */}
      <div className="cover-reveal relative z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F5F2]/95 shadow-md ring-1 ring-[#5B5FC7]/25">
        <Image src="/haka-logo.png" alt="HAKA Logo" width={1024} height={282} className="h-4 w-auto object-contain" />
        <span className="text-[11px] font-extrabold tracking-tight text-[#14151F]">
          Teams Wrapped HAKA
        </span>
      </div>

      {/* Center Giant Warped Numerals + Central Teams/HAKA Emblem */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center w-full">
        <div className="relative flex items-center justify-center w-full">
          <div
            className="cover-year font-display text-[176px] leading-[0.82] tracking-[-0.08em] text-[#E82538] select-none drop-shadow-[0_6px_0_rgba(245,245,242,0.92)]"
            style={{ transform: 'scaleY(1.16)' }}
          >
            {shortYear}
          </div>

          {/* Center Circular Brand Emblem */}
          <div className="cover-emblem absolute w-20 h-20 rounded-full bg-[#5B5FC7] shadow-2xl flex flex-col items-center justify-center ring-4 ring-[#F5F5F2]">
            <Image
              src="/haka-logo.png"
              alt="HAKA"
              width={1024}
              height={282}
              className="w-12 h-auto object-contain brightness-0 invert"
            />
            <span className="text-[7px] font-extrabold tracking-[0.2em] text-[#F5F5F2] mt-1">
              TEAMS
            </span>
          </div>
        </div>

        {/* Clean High-Contrast Participant Strip */}
        <div className="cover-reveal mt-7 bg-[#161724] text-[#F5F5F2] px-5 py-2.5 rounded-2xl shadow-xl max-w-[272px] w-full ring-1 ring-white/10">
          <div className="text-[10px] font-bold uppercase tracking-widest text-[#8E93F8]">
            Your {stats.year} In Microsoft Teams
          </div>
          <div className="text-base font-extrabold truncate mt-0.5">
            {stats.userName}
          </div>
        </div>
      </div>

      {/* Bottom Sleek Pill CTA */}
      <div className="cover-reveal relative z-10 w-full max-w-[260px]">
        <button
          onClick={onNext}
          className="w-full py-3.5 px-6 rounded-full bg-[#5B5FC7] hover:bg-[#464EB8] text-white font-bold text-sm tracking-tight shadow-xl flex items-center justify-center gap-2 transition-colors"
        >
          <span>Start Unwrapping</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <span className="inline-block mt-2.5 px-3 py-0.5 rounded-full bg-[#F5F5F2]/92 text-[10px] font-bold text-[#14151F]/75">
          Tap anywhere or press Spacebar
        </span>
      </div>
    </div>
  );
};
