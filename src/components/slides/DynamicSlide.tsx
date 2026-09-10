'use client';

import React from 'react';
import { WrappedStats } from '@/types';
import { Coffee, Video, ShieldCheck, Crown } from 'lucide-react';

interface DynamicSlideProps {
  stats: WrappedStats;
}

export const DynamicSlide: React.FC<DynamicSlideProps> = ({ stats }) => {
  return (
    <div className="flex flex-col items-center justify-between h-full text-center px-6 py-8 relative overflow-hidden select-none">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#5B5FC7]/20 blur-3xl pointer-events-none" />

      {/* Top Header */}
      <div className="animate-pop-in">
        <span className="text-xs uppercase tracking-widest text-[#7F85F5] font-bold inline-flex items-center gap-1.5">
          <Crown className="w-3.5 h-3.5" />
          The Dynamic
        </span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-1">
          Organizer vs Invitee
        </h2>
      </div>

      {/* Center Main Split Bar */}
      <div className="my-auto flex flex-col items-center w-full max-w-sm animate-pop-in">
        {/* Comparison Visual */}
        <div className="w-full p-4 rounded-3xl bg-white/5 border border-white/10 mb-5">
          <div className="flex items-center justify-between text-xs font-bold mb-2">
            <span className="text-violet-300">You Hosted ({stats.organizedCount})</span>
            <span className="text-cyan-300">You Attended ({stats.invitedCount})</span>
          </div>

          <div className="w-full h-4 rounded-full bg-white/10 overflow-hidden flex p-0.5 border border-white/10">
            <div
              className="h-full rounded-l-full bg-gradient-to-r from-violet-600 to-[#5B5FC7] transition-all duration-1000"
              style={{ width: `${Math.max(10, Math.min(90, stats.organizedPercentage))}%` }}
            />
            <div
              className="h-full rounded-r-full bg-gradient-to-r from-cyan-500 to-teal-400 transition-all duration-1000"
              style={{ width: `${100 - Math.max(10, Math.min(90, stats.organizedPercentage))}%` }}
            />
          </div>

          <div className="mt-3 text-xs text-gray-300">
            You organized <span className="font-bold text-violet-300">{stats.organizedPercentage}%</span> of your meetings this year!
          </div>
        </div>

        {/* 3 Quirky Metric Cards */}
        <div className="grid grid-cols-3 gap-2 w-full">
          {/* Coffee */}
          <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-center">
            <Coffee className="w-5 h-5 text-amber-400 mx-auto mb-1" />
            <div className="text-lg font-black text-white">{stats.coffeeCupsNeeded}</div>
            <div className="text-[10px] text-gray-400 leading-tight">Cups of Coffee</div>
          </div>

          {/* Camera Potential */}
          <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-center">
            <Video className="w-5 h-5 text-blue-400 mx-auto mb-1" />
            <div className="text-lg font-black text-white">~{stats.cameraOnPotentialHours}h</div>
            <div className="text-[10px] text-gray-400 leading-tight">Camera Smiles</div>
          </div>

          {/* Friday Shield */}
          <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center">
            <ShieldCheck className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
            <div className="text-lg font-black text-white">{stats.fridayAfternoonMeetings}</div>
            <div className="text-[10px] text-gray-400 leading-tight">Friday PM Calls</div>
          </div>
        </div>
      </div>

      {/* Bottom text */}
      <div className="w-full max-w-xs text-center text-xs text-gray-400 animate-slide-up">
        {stats.fridayAfternoonMeetings <= 2
          ? '🌟 Friday afternoon calendar defense level: Elite!'
          : '⚠️ Note for next year: Protect Friday afternoons at all costs!'}
      </div>
    </div>
  );
};
