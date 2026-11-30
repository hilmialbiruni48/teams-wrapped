'use client';

import React, { useEffect, useRef } from 'react';
import { animate, createScope, stagger } from 'animejs';
import { WrappedStats } from '@/types';

interface BestieSlideProps {
  stats: WrappedStats;
}

export const BestieSlide: React.FC<BestieSlideProps> = ({ stats }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  const collaborators =
    stats.topCollaborators.length > 0
      ? stats.topCollaborators.slice(0, 5)
      : [
          { name: 'Sarah Jenkins', email: 'sarah@haka.com', meetingCount: 84, totalMinutes: 2520, avatarColor: '' },
          { name: 'Alex Rivera', email: 'alex@haka.com', meetingCount: 62, totalMinutes: 1920, avatarColor: '' },
          { name: 'David Chen', email: 'david@haka.com', meetingCount: 54, totalMinutes: 1620, avatarColor: '' },
          { name: 'Maya Patel', email: 'maya@haka.com', meetingCount: 41, totalMinutes: 1290, avatarColor: '' },
          { name: 'Budi Santoso', email: 'budi@haka.com', meetingCount: 35, totalMinutes: 1080, avatarColor: '' },
        ];

  const top1 = collaborators[0];
  const top1Hours = Math.round((top1.totalMinutes / 60) * 10) / 10;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const scope = createScope({ root }).add(() => {
      animate('.bestie-header', {
        translateY: [18, 0],
        opacity: [0, 1],
        duration: 600,
        ease: 'outExpo',
      });

      animate('.bestie-bar', {
        translateX: [-34, 0],
        opacity: [0, 1],
        duration: 720,
        delay: stagger(90, { start: 140 }),
        ease: 'outExpo',
      });

      animate('.bestie-dot', {
        scale: [0, 1],
        opacity: [0, 1],
        duration: 550,
        delay: stagger(28, { start: 200 }),
        ease: 'outBack(1.8)',
      });

      animate('.bestie-footer', {
        translateY: [18, 0],
        opacity: [0, 1],
        duration: 650,
        delay: 520,
        ease: 'outExpo',
      });
    });

    return () => {
      scope.revert();
    };
  }, []);

  const dots: Array<{ cx: number; cy: number; fill: string }> = [
    { cx: 246, cy: 394, fill: '#5B5FC7' },
    { cx: 246, cy: 440, fill: '#E82538' },
    { cx: 246, cy: 486, fill: '#161724' },
    { cx: 246, cy: 532, fill: '#5B5FC7' },
    { cx: 246, cy: 578, fill: '#E82538' },
    { cx: 246, cy: 624, fill: '#161724' },
    { cx: 306, cy: 408, fill: '#E82538' },
    { cx: 306, cy: 454, fill: '#161724' },
    { cx: 306, cy: 500, fill: '#5B5FC7' },
    { cx: 306, cy: 546, fill: '#161724' },
    { cx: 306, cy: 592, fill: '#5B5FC7' },
    { cx: 306, cy: 638, fill: '#E82538' },
    { cx: 364, cy: 448, fill: '#161724' },
    { cx: 364, cy: 494, fill: '#161724' },
    { cx: 364, cy: 540, fill: '#5B5FC7' },
    { cx: 364, cy: 586, fill: '#161724' },
    { cx: 364, cy: 632, fill: '#161724' },
  ];

  return (
    <div
      ref={rootRef}
      className="flex flex-col justify-between h-full px-6 pt-3 pb-7 relative select-none bg-[#F5F5F2] text-[#14151F] overflow-hidden"
    >
      {/* Cascading Teams Iris, Scarlet & Obsidian Dots + Thin Scribble (Spotify Card #3) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 700"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full"
      >
        {dots.map((d, i) => (
          <circle
            key={i}
            cx={d.cx}
            cy={d.cy}
            r="16"
            fill={d.fill}
            className="bestie-dot"
            style={{ transformOrigin: `${d.cx}px ${d.cy}px` }}
          />
        ))}

        <path
          d="M 40 620 C 140 570, 270 540, 395 520"
          fill="none"
          stroke="#161724"
          strokeWidth="1.4"
        />
        <path
          d="M 65 650 C 175 595, 290 575, 405 550"
          fill="none"
          stroke="#5B5FC7"
          strokeWidth="1.2"
        />
      </svg>

      {/* Top Centered Header */}
      <div className="bestie-header relative z-10 text-center">
        <h2 className="font-display text-2xl tracking-tight text-[#14151F]">
          Your Top Besties
        </h2>
        <p className="text-[11px] font-semibold text-[#55576B] mt-0.5">
          {stats.totalUniqueCollaborators} teammates joined your Teams calls in {stats.year}
        </p>
      </div>

      {/* Exact Spotify Wrapped Stacked Highlight-Bar Ranked List */}
      <div className="relative z-10 my-auto w-full space-y-2.5 pr-4">
        {collaborators.map((collab, idx) => {
          const hrs = Math.round((collab.totalMinutes / 60) * 10) / 10;
          const isTop = idx === 0;

          return (
            <div
              key={collab.email || `${collab.name}-${idx}`}
              className="bestie-bar flex items-center gap-2.5"
            >
              <span
                className={`text-sm font-extrabold w-4 text-right shrink-0 tabular-nums ${
                  isTop ? 'text-[#5B5FC7]' : 'text-[#14151F]'
                }`}
              >
                {idx + 1}
              </span>
              <div className="inline-flex flex-col items-start max-w-[92%]">
                <div
                  className={`px-2.5 py-1 leading-none tracking-tight inline-flex items-baseline gap-2 shadow-sm ${
                    isTop
                      ? 'bg-[#5B5FC7] text-white text-[26px] font-display'
                      : 'bg-[#161724] text-[#F5F5F2] text-[21px] font-display'
                  }`}
                >
                  <span className="truncate max-w-[230px]">{collab.name}</span>
                </div>
                <span className="mt-0.5 px-1.5 py-0.5 bg-[#F5F5F2]/92 text-[10px] font-bold text-[#14151F]/75">
                  {collab.meetingCount} calls • {hrs}h together
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Solid Pill Caption */}
      <div className="bestie-footer relative z-10 flex flex-col items-center">
        <div className="px-5 py-2.5 rounded-full bg-[#161724] text-white text-xs font-bold shadow-lg flex items-center gap-2">
          <span>Peak sync month:</span>
          <span className="text-[#8E93F8] font-extrabold">{stats.busiestMonth.monthName}</span>
          <span className="text-white/30">•</span>
          <span>{top1Hours}h w/ #1</span>
        </div>
      </div>
    </div>
  );
};
