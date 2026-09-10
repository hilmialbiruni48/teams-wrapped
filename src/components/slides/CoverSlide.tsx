'use client';

import React from 'react';
import { WrappedStats } from '@/types';
import { Sparkles, Calendar, ArrowRight } from 'lucide-react';

interface CoverSlideProps {
  stats: WrappedStats;
  onNext: () => void;
}

export const CoverSlide: React.FC<CoverSlideProps> = ({ stats, onNext }) => {
  return (
    <div className="flex flex-col items-center justify-between h-full text-center px-6 py-10 relative overflow-hidden select-none">
      {/* Background ambient glow circles */}
      <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#5B5FC7]/20 blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-fuchsia-600/20 blur-3xl pointer-events-none animate-pulse-glow" />

      {/* Top Tag */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#5B5FC7]/20 border border-[#7F85F5]/30 text-xs font-semibold uppercase tracking-wider text-[#A6ACF8] animate-pop-in">
        <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
        Microsoft Teams • {stats.year} In Review
      </div>

      {/* Center Hero */}
      <div className="flex flex-col items-center max-w-sm my-auto animate-pop-in">
        {/* Teams Wrapped 3D Badge icon */}
        <div className="relative mb-6">
          <div className="w-28 h-28 rounded-3xl bg-gradient-to-tr from-[#464775] via-[#5B5FC7] to-[#7F85F5] flex items-center justify-center shadow-2xl shadow-[#5B5FC7]/40 border border-white/20 transform rotate-3 hover:rotate-0 transition-transform duration-300">
            <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/30">
              <span className="text-3xl font-black text-white tracking-tighter">TW</span>
            </div>
          </div>
          <span className="absolute -bottom-2 -right-2 bg-gradient-to-r from-amber-400 to-pink-500 text-white font-black text-[11px] px-2.5 py-0.5 rounded-full shadow-lg">
            {stats.year}
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-3">
          Your Teams <br />
          <span className="bg-gradient-to-r from-[#8B8FF8] via-[#C084FC] to-[#F472B6] bg-clip-text text-transparent">
            Wrapped
          </span>
        </h1>

        <p className="text-sm md:text-base text-gray-300 mb-2">
          Prepared for <span className="font-bold text-white underline decoration-[#5B5FC7] decoration-2">{stats.userName}</span>
        </p>

        <p className="text-xs text-gray-400 max-w-xs leading-relaxed">
          How many hours did you spend nodding on mute? Who was your work bestie? Let’s reveal your year in meetings.
        </p>
      </div>

      {/* Bottom Action */}
      <div className="w-full max-w-xs animate-slide-up">
        <button
          onClick={onNext}
          className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#5B5FC7] to-[#7F85F5] hover:from-[#6A6FE8] hover:to-[#9296F8] text-white font-bold text-sm shadow-xl shadow-[#5B5FC7]/30 transition-all active:scale-95 group"
        >
          <Calendar className="w-4 h-4 text-white/80" />
          <span>Start Unwrapping</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
        <p className="text-[11px] text-gray-500 mt-3">Tap anywhere or press Spacebar to proceed</p>
      </div>
    </div>
  );
};
