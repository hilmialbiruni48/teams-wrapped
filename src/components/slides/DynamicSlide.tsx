'use client';

import React, { useEffect, useRef, useState } from 'react';
import { animate, createScope, stagger } from 'animejs';
import { WrappedStats } from '@/types';

interface DynamicSlideProps {
  stats: WrappedStats;
}

export const DynamicSlide: React.FC<DynamicSlideProps> = ({ stats }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [coffeeCount, setCoffeeCount] = useState(stats.coffeeCupsNeeded);
  const [cameraHours, setCameraHours] = useState(stats.cameraOnPotentialHours);
  const [fridayCalls, setFridayCalls] = useState(stats.fridayAfternoonMeetings);

  const organizedBarWidth = Math.max(15, Math.min(85, stats.organizedPercentage));

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const counters = { coffee: 0, cam: 0, fri: 0 };
    const scope = createScope({ root }).add(() => {
      animate('.dyn-reveal', {
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 680,
        delay: stagger(90),
        ease: 'outExpo',
      });

      animate('.dyn-bar-fill', {
        scaleX: [0, 1],
        duration: 900,
        delay: 220,
        ease: 'outExpo',
      });

      animate('.dyn-stat-row', {
        translateX: [-26, 0],
        opacity: [0, 1],
        duration: 680,
        delay: stagger(100, { start: 260 }),
        ease: 'outExpo',
      });

      animate(counters, {
        coffee: stats.coffeeCupsNeeded,
        cam: stats.cameraOnPotentialHours,
        fri: stats.fridayAfternoonMeetings,
        duration: 1100,
        delay: 240,
        ease: 'outExpo',
        onUpdate: () => {
          setCoffeeCount(Math.round(counters.coffee));
          setCameraHours(Math.round(counters.cam));
          setFridayCalls(Math.round(counters.fri));
        },
      });
    });

    return () => {
      scope.revert();
    };
  }, [stats.coffeeCupsNeeded, stats.cameraOnPotentialHours, stats.fridayAfternoonMeetings]);

  return (
    <div
      ref={rootRef}
      className="flex flex-col justify-between h-full px-6 pt-3 pb-7 relative select-none bg-[#F5F5F2] text-[#14151F] overflow-hidden"
    >
      {/* Geometric Teams Iris, HAKA Teal & Obsidian Accents */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 700"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full"
      >
        <circle cx="355" cy="96" r="14" fill="#5B5FC7" />
        <circle cx="355" cy="134" r="14" fill="#161724" />
        <circle cx="317" cy="115" r="14" fill="#007F6B" />
        <path
          d="M-20 620 C 120 555, 250 640, 420 565"
          fill="none"
          stroke="#5B5FC7"
          strokeWidth="1.2"
          opacity="0.38"
        />
      </svg>

      {/* Top Header */}
      <div className="dyn-reveal relative z-10 text-left">
        <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5B5FC7]">
          Your Meeting Dynamic
        </div>
        <h2 className="font-display text-3xl leading-tight text-[#14151F] mt-1">
          Host vs Guest
        </h2>
      </div>

      {/* Center Content */}
      <div className="relative z-10 my-auto w-full space-y-5">
        {/* Clean Editorial Split Card (Teams Iris vs HAKA Teal) */}
        <div className="dyn-reveal bg-white rounded-2xl p-4 shadow-md ring-1 ring-[#5B5FC7]/12">
          <div className="flex items-end justify-between mb-2">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#5B5FC7]">
                Kamu Buat
              </div>
              <div className="font-display text-2xl text-[#5B5FC7] leading-none mt-0.5">
                {stats.organizedPercentage}%
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#007F6B]">
                Diundang
              </div>
              <div className="font-display text-2xl text-[#007F6B] leading-none mt-0.5">
                {100 - stats.organizedPercentage}%
              </div>
            </div>
          </div>

          <div className="w-full h-3.5 bg-[#ECEEFB] rounded-full overflow-hidden flex">
            <div
              className="dyn-bar-fill h-full bg-[#5B5FC7] origin-left"
              style={{ width: `${organizedBarWidth}%` }}
            />
            <div
              className="dyn-bar-fill h-full bg-[#007F6B] origin-right"
              style={{ width: `${100 - organizedBarWidth}%` }}
            />
          </div>

          <div className="flex justify-between text-[11px] font-semibold text-[#55576B] mt-2">
            <span>{stats.organizedCount} hosted calls</span>
            <span>{stats.invitedCount} invited calls</span>
          </div>
        </div>

        {/* Stacked Spotify Black-Bar Fun Stats with Live Counters */}
        <div className="space-y-2.5">
          {[
            { tag: '01', value: `${coffeeCount} Cups`, label: 'Estimasi kopi survival', accent: 'bg-[#5B5FC7]' },
            { tag: '02', value: `~${cameraHours} Hours`, label: 'Potensi kamera nyala', accent: 'bg-[#161724]' },
            { tag: '03', value: `${fridayCalls} Calls`, label: 'Meeting Jumat sore', accent: 'bg-[#007F6B]' },
          ].map((item) => (
            <div key={item.label} className="dyn-stat-row flex items-center gap-2.5">
              <span className="text-xs font-extrabold text-[#55576B] w-5 text-right shrink-0 tabular-nums">
                {item.tag}
              </span>
              <div className="flex flex-wrap items-baseline gap-2">
                <span className={`${item.accent} text-white font-display text-lg px-2.5 py-0.5 leading-tight tabular-nums`}>
                  {item.value}
                </span>
                <span className="text-xs font-bold text-[#3F4152]">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Verdict Pill */}
      <div className="dyn-reveal relative z-10 flex justify-center">
        <div className="w-full py-2.5 px-4 rounded-full bg-[#161724] text-white text-[11px] font-bold text-center shadow-lg">
          {stats.fridayAfternoonMeetings <= 2
            ? 'Pertahanan kalender Jumat sore: SANGAT KUAT'
            : 'Tahun depan hindari meeting Jumat sore ya!'}
        </div>
      </div>
    </div>
  );
};
