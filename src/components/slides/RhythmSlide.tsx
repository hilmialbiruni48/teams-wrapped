'use client';

import React, { useEffect, useRef } from 'react';
import { animate, createScope, stagger } from 'animejs';
import { WrappedStats } from '@/types';

interface RhythmSlideProps {
  stats: WrappedStats;
}

export const RhythmSlide: React.FC<RhythmSlideProps> = ({ stats }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const weekdays = stats.daysOfWeek.filter((d) => d.dayShort !== 'Sat' && d.dayShort !== 'Sun');
  const maxBarHours = Math.max(...weekdays.map((d) => d.totalHours), 1);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const scope = createScope({ root }).add(() => {
      animate('.rhythm-reveal', {
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 680,
        delay: stagger(90),
        ease: 'outExpo',
      });

      animate('.rhythm-bar', {
        scaleY: [0, 1],
        duration: 850,
        delay: stagger(80, { start: 220 }),
        ease: 'outExpo',
      });

      animate('.rhythm-label', {
        opacity: [0, 1],
        translateY: [8, 0],
        duration: 500,
        delay: stagger(80, { start: 340 }),
        ease: 'outQuad',
      });
    });

    return () => {
      scope.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="flex flex-col justify-between h-full px-6 pt-3 pb-7 relative select-none bg-[#F5F5F2] text-[#14151F] overflow-hidden"
    >
      {/* Subtle Teams Iris Op-Art Top-Right Concentric Lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 opacity-18"
      >
        {[92, 74, 56, 38, 20].map((r, i) => (
          <circle
            key={r}
            cx="110"
            cy="110"
            r={r}
            fill="none"
            stroke={i % 2 === 0 ? '#5B5FC7' : '#161724'}
            strokeWidth="7"
          />
        ))}
      </svg>

      {/* Top Editorial Headline */}
      <div className="rhythm-reveal relative z-10 text-left mt-1">
        <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5B5FC7] mb-1.5">
          Weekly Call Rhythm
        </div>
        <div className="inline-block bg-[#5B5FC7] text-white px-3 py-1 font-display text-3xl leading-none tracking-tight">
          {stats.busiestDay.dayName}
        </div>
        <p className="text-xs font-semibold text-[#55576B] mt-2 leading-relaxed">
          Hari tersibukmu di Teams dengan{' '}
          <span className="font-extrabold text-[#14151F]">{stats.busiestDay.hours} jam</span>{' '}
          ({stats.busiestDay.meetingCount} meeting) sepanjang {stats.year}.
        </p>
      </div>

      {/* Crisp Editorial Vertical Bar Chart with anime.js Growth */}
      <div className="rhythm-reveal relative z-10 my-auto w-full bg-white rounded-2xl p-5 shadow-md ring-1 ring-[#5B5FC7]/12">
        <div className="flex items-end justify-between gap-3 h-48 pt-4">
          {weekdays.map((day) => {
            const heightPercent = Math.max(18, Math.round((day.totalHours / maxBarHours) * 100));
            const isBusiest = day.dayName.toLowerCase() === stats.busiestDay.dayName.toLowerCase();

            return (
              <div key={day.dayShort} className="flex-1 flex flex-col items-center h-full justify-end">
                <span
                  className={`rhythm-label text-[10px] font-extrabold tabular-nums mb-1.5 ${
                    isBusiest ? 'text-[#5B5FC7]' : 'text-[#55576B]'
                  }`}
                >
                  {day.totalHours}h
                </span>
                <div className="w-full h-32 bg-[#ECEEFB] rounded-lg flex items-end overflow-hidden">
                  <div
                    className={`rhythm-bar w-full rounded-t-lg origin-bottom ${
                      isBusiest ? 'bg-[#5B5FC7]' : 'bg-[#161724]'
                    }`}
                    style={{ height: `${heightPercent}%` }}
                  />
                </div>
                <span
                  className={`text-[11px] font-extrabold uppercase mt-2 tracking-wide ${
                    isBusiest ? 'text-[#5B5FC7]' : 'text-[#14151F]'
                  }`}
                >
                  {day.dayShort}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Peak Hour Charcoal Pill */}
      <div className="rhythm-reveal relative z-10 flex flex-col items-center">
        <div className="w-full py-3 px-4 rounded-full bg-[#161724] text-white flex items-center justify-between text-xs shadow-lg">
          <span className="font-semibold text-white/70">Peak Call Rush</span>
          <span className="font-extrabold text-[#8E93F8]">{stats.peakHour}</span>
        </div>
      </div>
    </div>
  );
};
