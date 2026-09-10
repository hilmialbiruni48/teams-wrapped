'use client';

import React from 'react';
import { WrappedStats } from '@/types';
import { Clock, Film, Plane, CalendarDays } from 'lucide-react';

interface TotalHoursSlideProps {
  stats: WrappedStats;
}

export const TotalHoursSlide: React.FC<TotalHoursSlideProps> = ({ stats }) => {
  // Fun equivalencies
  const moviesEquivalent = Math.round(stats.totalHours / 2);
  const flightsEquivalent = Math.max(1, Math.round(stats.totalHours / 8));

  return (
    <div className="flex flex-col items-center justify-between h-full text-center px-6 py-8 relative overflow-hidden select-none">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-[#5B5FC7]/25 blur-3xl pointer-events-none" />

      {/* Top Header */}
      <div className="animate-pop-in">
        <span className="text-xs uppercase tracking-widest text-[#9296F8] font-bold">
          The Grand Total
        </span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-1">
          Time Spent in Calls
        </h2>
      </div>

      {/* Center Main Metric */}
      <div className="my-auto flex flex-col items-center animate-pop-in">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-gray-300 mb-3 border border-white/10">
          <Clock className="w-3.5 h-3.5 text-cyan-400" />
          <span>{stats.totalMeetings} total online meetings</span>
        </div>

        <div className="relative">
          <div className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-[#E0E2FD] to-[#8B8FF8] tracking-tight">
            {stats.totalHours}
          </div>
          <span className="text-base md:text-lg font-bold text-[#A6ACF8] tracking-widest uppercase block mt-1">
            HOURS
          </span>
        </div>

        <div className="mt-4 px-4 py-2 rounded-2xl bg-white/5 border border-white/10 text-xs md:text-sm text-gray-300 max-w-xs">
          That equals <span className="font-bold text-amber-300">{stats.totalDaysInMeetings} continuous days</span> of non-stop talking and screen sharing.
        </div>

        {/* Work Year Percentage Bar */}
        <div className="w-full max-w-xs mt-6">
          <div className="flex justify-between text-xs font-medium text-gray-400 mb-1.5">
            <span>Work Year Consumed</span>
            <span className="font-bold text-cyan-400">{stats.percentOfWorkYear}%</span>
          </div>
          <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden p-0.5 border border-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-[#5B5FC7] to-fuchsia-500 transition-all duration-1000"
              style={{ width: `${Math.min(100, Math.max(8, stats.percentOfWorkYear))}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Fun Comparison Cards */}
      <div className="grid grid-cols-2 gap-3 w-full max-w-xs animate-slide-up">
        <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/5 border border-white/10 text-left">
          <div className="w-8 h-8 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center shrink-0">
            <Film className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">~{moviesEquivalent} Movies</div>
            <div className="text-[10px] text-gray-400">Could have watched</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/5 border border-white/10 text-left">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
            <Plane className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">~{flightsEquivalent} Flights</div>
            <div className="text-[10px] text-gray-400">Long haul trips</div>
          </div>
        </div>
      </div>
    </div>
  );
};
