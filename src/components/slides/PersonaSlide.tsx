'use client';

import React from 'react';
import { WrappedStats } from '@/types';
import { Award, Zap } from 'lucide-react';

interface PersonaSlideProps {
  stats: WrappedStats;
}

export const PersonaSlide: React.FC<PersonaSlideProps> = ({ stats }) => {
  const persona = stats.persona;

  return (
    <div className="flex flex-col items-center justify-between h-full text-center px-6 py-8 relative overflow-hidden select-none">
      {/* Background ambient glow based on persona theme */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-88 h-88 rounded-full bg-[#7F85F5]/25 blur-3xl pointer-events-none" />

      {/* Top Header */}
      <div className="animate-pop-in">
        <span className="text-xs uppercase tracking-widest text-amber-300 font-bold inline-flex items-center gap-1.5">
          <Award className="w-3.5 h-3.5" />
          Persona Unlocked
        </span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-1">
          Your Meeting Identity
        </h2>
      </div>

      {/* Center Persona Card */}
      <div className="my-auto flex flex-col items-center max-w-sm w-full animate-pop-in">
        {/* Giant Emoji / Avatar with Pulsing Halo */}
        <div className="relative mb-5">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-white/10 to-white/30 backdrop-blur-xl border-2 border-white/40 flex items-center justify-center shadow-2xl animate-float">
            <span className="text-5xl">{persona.badgeEmoji}</span>
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-black/60 border border-white/20 text-[10px] uppercase font-black text-yellow-300 tracking-wider">
            OFFICIAL
          </div>
        </div>

        {/* Persona Title */}
        <h3 className="text-3xl font-black text-white tracking-tight mb-2">
          {persona.title}
        </h3>

        {/* Tagline */}
        <p className="text-xs md:text-sm font-semibold text-cyan-300 mb-4 italic max-w-xs">
          &ldquo;{persona.tagline}&rdquo;
        </p>

        {/* Description Glass Box */}
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs md:text-sm text-gray-300 leading-relaxed text-center shadow-inner">
          {persona.description}
        </div>
      </div>

      {/* Bottom Trait Badges */}
      <div className="flex items-center justify-center gap-2 w-full max-w-xs animate-slide-up">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[11px] text-gray-300 font-medium">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span>Avg: {stats.averageMeetingDurationMinutes} min/call</span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[11px] text-gray-300 font-medium">
          <span>👑 Hosted: {stats.organizedPercentage}%</span>
        </div>
      </div>
    </div>
  );
};
