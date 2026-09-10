'use client';

import React from 'react';
import { WrappedStats } from '@/types';
import { Hourglass, Zap, Timer } from 'lucide-react';

interface MarathonSlideProps {
  stats: WrappedStats;
}

export const MarathonSlide: React.FC<MarathonSlideProps> = ({ stats }) => {
  return (
    <div className="flex flex-col items-center justify-between h-full text-center px-6 py-8 relative overflow-hidden select-none">
      {/* Background glow */}
      <div className="absolute top-1/3 right-0 w-80 h-80 rounded-full bg-red-600/15 blur-3xl pointer-events-none" />

      {/* Top Header */}
      <div className="animate-pop-in">
        <span className="text-xs uppercase tracking-widest text-rose-400 font-bold inline-flex items-center gap-1.5">
          <Hourglass className="w-3.5 h-3.5" />
          The Extremes
        </span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-1">
          Meeting Marathon
        </h2>
      </div>

      {/* Center Spotlight: The Longest Meeting */}
      <div className="my-auto flex flex-col items-center w-full max-w-sm animate-pop-in">
        <div className="w-full p-5 rounded-3xl bg-gradient-to-br from-rose-950/40 via-purple-950/40 to-slate-900 border border-rose-500/30 text-left shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/10 rounded-full blur-2xl" />
          
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-rose-300 bg-rose-500/20 px-2.5 py-0.5 rounded-full border border-rose-500/30">
              Longest Single Call
            </span>
            <span className="text-[11px] text-gray-400 font-medium">
              {stats.longestMeeting.date}
            </span>
          </div>

          <div className="text-3xl md:text-4xl font-black text-white mb-1">
            {stats.longestMeeting.durationFormatted}
          </div>

          <div className="text-sm font-semibold text-gray-200 line-clamp-2 mb-3">
            &ldquo;{stats.longestMeeting.subject}&rdquo;
          </div>

          <p className="text-[11px] text-gray-400 italic">
            Did you take a bio break or just quietly wander off with the headset on?
          </p>
        </div>

        {/* Shortest vs Average Row */}
        <div className="grid grid-cols-2 gap-3 w-full mt-4">
          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-left">
            <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-bold mb-1">
              <Zap className="w-3.5 h-3.5" />
              <span>Speedrun</span>
            </div>
            <div className="text-xl font-black text-white">
              {stats.shortestMeetingMinutes} min
            </div>
            <div className="text-[10px] text-gray-400">Shortest quick sync</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-left">
            <div className="flex items-center gap-1.5 text-violet-400 text-xs font-bold mb-1">
              <Timer className="w-3.5 h-3.5" />
              <span>Sweet Spot</span>
            </div>
            <div className="text-xl font-black text-white">
              {stats.averageMeetingDurationMinutes} min
            </div>
            <div className="text-[10px] text-gray-400">Average call length</div>
          </div>
        </div>
      </div>

      {/* Bottom fun tip */}
      <div className="w-full max-w-xs text-xs text-gray-400 bg-white/5 py-2 px-3 rounded-xl border border-white/5 animate-slide-up">
        💡 90% of meetings could have wrapped 10 minutes sooner!
      </div>
    </div>
  );
};
