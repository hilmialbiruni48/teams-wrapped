'use client';

import React, { useEffect, useRef } from 'react';
import { animate, createScope, stagger } from 'animejs';
import { WrappedStats } from '@/types';

interface PersonaSlideProps {
  stats: WrappedStats;
}

export const PersonaSlide: React.FC<PersonaSlideProps> = ({ stats }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const persona = stats.persona;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const scope = createScope({ root }).add(() => {
      animate('.persona-swirl', {
        scale: [0.65, 1],
        rotate: [-28, 0],
        opacity: [0, 1],
        duration: 1000,
        ease: 'outExpo',
      });

      animate('.persona-frame', {
        scale: [0.8, 1],
        translateY: [24, 0],
        opacity: [0, 1],
        duration: 800,
        delay: 120,
        ease: 'outBack(1.35)',
      });

      animate('.persona-emoji', {
        scale: [0.5, 1],
        rotate: [-12, 0],
        duration: 750,
        delay: 280,
        ease: 'outBack(1.8)',
      });

      animate('.persona-reveal', {
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 680,
        delay: stagger(90, { start: 260 }),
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
      {/* Top-Left Delicate Organic Teams Periwinkle Line Loops */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 220"
        className="pointer-events-none absolute top-14 -left-8 w-44 h-52 opacity-50"
      >
        <path
          d="M25 180 C 10 110, 95 25, 130 60 C 155 85, 85 170, 25 180 Z"
          fill="none"
          stroke="#8E93F8"
          strokeWidth="1.2"
        />
        <path
          d="M10 140 C 35 65, 135 55, 155 110 C 170 150, 75 185, 10 140 Z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1"
        />
      </svg>

      {/* Top-Right Concentric Teams Iris / Gold / Paper Target Swirl (Matches Card #4) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="persona-swirl pointer-events-none absolute top-14 -right-10 w-56 h-56"
      >
        {[98, 84, 70, 56, 42, 28, 14].map((r, idx) => (
          <circle
            key={r}
            cx="118"
            cy="112"
            r={r}
            fill="none"
            stroke={idx % 3 === 0 ? '#5B5FC7' : idx % 3 === 1 ? '#F4CA16' : '#ECEEFB'}
            strokeWidth="11"
          />
        ))}
      </svg>

      {/* Top Subtle Eyebrow */}
      <div className="persona-reveal relative z-10 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8E93F8]">
        Your Meeting Persona
      </div>

      {/* Center Framed Square Spotlight */}
      <div className="relative z-10 my-auto flex flex-col items-center w-full max-w-[290px]">
        <div className="persona-frame w-48 h-48 rounded-lg bg-[#F5F5F2] shadow-2xl flex flex-col items-center justify-center relative overflow-hidden mb-6 ring-2 ring-white/10">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: `radial-gradient(circle at 30% 25%, #5B5FC7, transparent 72%)`,
            }}
          />
          <span className="persona-emoji text-[84px] leading-none relative z-10">
            {persona.badgeEmoji}
          </span>
          <div className="absolute bottom-2.5 px-2.5 py-0.5 rounded-full bg-[#5B5FC7] text-white text-[9px] font-extrabold uppercase tracking-wider">
            Teams ID • 2026
          </div>
        </div>

        <div className="persona-reveal text-[11px] font-bold uppercase tracking-widest text-[#F4CA16] mb-1">
          Your top archetype
        </div>

        <h2 className="persona-reveal font-display text-2xl sm:text-[26px] tracking-tight text-white leading-tight mb-2">
          {persona.title}
        </h2>

        <p className="persona-reveal text-xs font-medium text-white/75 leading-relaxed max-w-[270px]">
          {persona.description}
        </p>

        <div className="persona-reveal mt-5 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white text-[#14151F] text-[11px] font-extrabold shadow-lg">
          <span>Hosted {stats.organizedPercentage}%</span>
          <span className="text-[#5B5FC7]">•</span>
          <span>{stats.averageMeetingDurationMinutes} min/call</span>
        </div>
      </div>

      <div className="persona-reveal relative z-10 text-[11px] font-medium text-white/55 italic max-w-[280px]">
        &ldquo;{persona.tagline}&rdquo;
      </div>
    </div>
  );
};
