'use client';

import React, { useEffect, useRef, useState } from 'react';
import { animate, createScope, stagger } from 'animejs';
import { WrappedStats } from '@/types';
import { TeamsWrappedCanvas } from '../TeamsWrappedCanvas';

interface TotalHoursSlideProps {
  stats: WrappedStats;
}

export const TotalHoursSlide: React.FC<TotalHoursSlideProps> = ({ stats }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [displayMinutes, setDisplayMinutes] = useState(stats.totalMinutes);

  const moviesEquivalent = Math.round(stats.totalHours / 2);
  const flightsEquivalent = Math.max(1, Math.round(stats.totalHours / 8));

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const counter = { val: 0 };
    const scope = createScope({ root }).add(() => {
      animate(counter, {
        val: stats.totalMinutes,
        duration: 1450,
        ease: 'outExpo',
        onUpdate: () => {
          setDisplayMinutes(Math.round(counter.val));
        },
      });

      animate('.min-hero', {
        scale: [0.82, 1],
        opacity: [0, 1],
        duration: 750,
        ease: 'outExpo',
      });

      animate('.min-reveal', {
        translateY: [22, 0],
        opacity: [0, 1],
        duration: 700,
        delay: stagger(110, { start: 220 }),
        ease: 'outExpo',
      });
    });

    return () => {
      scope.revert();
    };
  }, [stats.totalMinutes]);

  return (
    <div
      ref={rootRef}
      className="flex flex-col items-center justify-between h-full text-center px-6 pt-4 pb-8 relative select-none bg-[#161724] text-white overflow-hidden"
    >
      {/* Live Three.js WebGL Flowing Teams Periwinkle Contour Waves */}
      <TeamsWrappedCanvas mode="minutes" />

      {/* Bottom-Right Op-Art Striped Wave Corner Patch (Spotify Wrapped Card #2 Signature) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 150"
        className="pointer-events-none absolute -bottom-2 -right-2 w-44 h-36 z-[1]"
      >
        <rect x="0" y="0" width="180" height="150" fill="#ECEEFB" />
        {Array.from({ length: 13 }).map((_, idx) => (
          <path
            key={idx}
            d={`M ${-20 + idx * 18} 160 Q ${20 + idx * 18} 70, ${60 + idx * 18} -10`}
            fill="none"
            stroke="#161724"
            strokeWidth="7.5"
          />
        ))}
      </svg>

      {/* Top Subtle Eyebrow */}
      <div className="min-reveal relative z-10 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8E93F8]">
        Your 2026 Time In Teams
      </div>

      {/* Center Giant Teams Periwinkle Count-Up Stat */}
      <div className="relative z-10 my-auto flex flex-col items-center w-full">
        <div className="min-hero font-display text-[64px] sm:text-[72px] leading-none tracking-[-0.04em] text-[#8E93F8] tabular-nums">
          {displayMinutes.toLocaleString()}
        </div>

        <p className="min-reveal mt-5 text-[15px] font-medium text-white/85 max-w-[285px] leading-relaxed">
          You spent{' '}
          <span className="font-extrabold text-white">
            {stats.totalMinutes.toLocaleString()} minutes
          </span>{' '}
          ({stats.totalHours} hours) in Microsoft Teams.
          <br />
          That&apos;s{' '}
          <span className="font-extrabold text-white">
            {stats.totalDaysInMeetings} days
          </span>{' '}
          nonstop. Nice.
        </p>

        {/* Sleek White Pill Highlight */}
        <div className="min-reveal mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#14151F] text-xs font-extrabold shadow-lg">
          <span>{stats.totalMeetings} meetings</span>
          <span className="text-[#5B5FC7]">•</span>
          <span>{stats.percentOfWorkYear}% of work year</span>
        </div>

        {/* Minimal Comparison Line */}
        <div className="min-reveal mt-6 flex items-center justify-center gap-5 text-[11px] font-semibold text-white/65">
          <span>~{moviesEquivalent} movies</span>
          <span className="text-white/25">/</span>
          <span>~{flightsEquivalent} long-haul flights</span>
        </div>
      </div>

      {/* Bottom Spacer */}
      <div className="relative z-10 h-4" />
    </div>
  );
};
