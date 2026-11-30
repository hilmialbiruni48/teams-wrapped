'use client';

import React, { useEffect, useRef } from 'react';
import { animate, createScope, stagger } from 'animejs';
import { WrappedStats } from '@/types';

interface MarathonSlideProps {
  stats: WrappedStats;
}

export const MarathonSlide: React.FC<MarathonSlideProps> = ({ stats }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const scope = createScope({ root }).add(() => {
      animate('.marathon-ring', {
        rotate: [-45, 0],
        scale: [0.7, 1],
        opacity: [0, 1],
        duration: 950,
        ease: 'outExpo',
      });

      animate('.marathon-stat', {
        scale: [0.78, 1],
        opacity: [0, 1],
        duration: 780,
        delay: 100,
        ease: 'outBack(1.4)',
      });

      animate('.marathon-reveal', {
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 680,
        delay: stagger(90, { start: 180 }),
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
      className="flex flex-col items-center justify-between h-full text-center px-6 pt-3 pb-7 relative select-none bg-[#161724] text-white overflow-hidden"
    >
      {/* Sweeping Teams Periwinkle Arcs + Top-Right Op-Art Ring */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 700"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-50"
      >
        <path
          d="M-30 510 C 120 430, 260 590, 430 480"
          fill="none"
          stroke="#8E93F8"
          strokeWidth="1.2"
        />
        <path
          d="M-20 555 C 140 480, 280 630, 440 530"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="0.9"
        />
        <g className="marathon-ring" style={{ transformOrigin: '345px 110px' }}>
          <circle cx="345" cy="110" r="76" fill="none" stroke="#5B5FC7" strokeWidth="14" strokeDasharray="16 12" />
          <circle cx="345" cy="110" r="48" fill="none" stroke="#5BD400" strokeWidth="7" />
        </g>
      </svg>

      {/* Top Label */}
      <div className="marathon-reveal relative z-10 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8E93F8]">
        Your Longest Marathon Call
      </div>

      {/* Center Oversized Lime Duration */}
      <div className="relative z-10 my-auto flex flex-col items-center w-full max-w-[300px]">
        <span className="marathon-reveal px-3 py-1 rounded-full bg-[#5B5FC7]/30 ring-1 ring-[#8E93F8]/40 text-[10px] font-bold uppercase tracking-widest text-white mb-3">
          {stats.longestMeeting.date}
        </span>

        <div className="marathon-stat font-display text-[68px] leading-none tracking-[-0.04em] text-[#5BD400]">
          {stats.longestMeeting.durationFormatted}
        </div>

        <p className="marathon-reveal mt-4 text-base font-extrabold text-white leading-snug line-clamp-2 max-w-[270px]">
          &ldquo;{stats.longestMeeting.subject}&rdquo;
        </p>

        <p className="marathon-reveal mt-2 text-xs font-medium text-white/60 max-w-[250px] leading-relaxed">
          Apakah baterai headset kamu sempat habis saat panggilan ini berlangsung?
        </p>

        {/* Clean 2-Col Extremes Comparison */}
        <div className="grid grid-cols-2 gap-3 w-full mt-7">
          <div className="marathon-reveal rounded-2xl bg-white/7 ring-1 ring-white/10 p-3.5 text-left">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#F4CA16]">
              Speedrun
            </div>
            <div className="font-display text-2xl text-white mt-1">
              {stats.shortestMeetingMinutes}m
            </div>
            <div className="text-[10px] text-white/55 font-medium">Sync tercepat</div>
          </div>

          <div className="marathon-reveal rounded-2xl bg-white/7 ring-1 ring-white/10 p-3.5 text-left">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#8E93F8]">
              Average
            </div>
            <div className="font-display text-2xl text-white mt-1">
              {stats.averageMeetingDurationMinutes}m
            </div>
            <div className="text-[10px] text-white/55 font-medium">Durasi rata-rata</div>
          </div>
        </div>
      </div>

      {/* Bottom White Pill */}
      <div className="marathon-reveal relative z-10 px-5 py-2 rounded-full bg-white text-[#14151F] text-[11px] font-extrabold shadow-lg">
        80% meeting bisa dipersingkat 15 menit
      </div>
    </div>
  );
};
