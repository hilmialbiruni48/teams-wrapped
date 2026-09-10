'use client';

import React from 'react';
import { WrappedStats } from '@/types';
import { Award, Zap, Check } from 'lucide-react';

interface PersonaSlideProps {
  stats: WrappedStats;
}

export const PersonaSlide: React.FC<PersonaSlideProps> = ({ stats }) => {
  const persona = stats.persona;

  return (
    <div className="flex flex-col items-center justify-between h-full text-center px-6 py-8 relative select-none bg-[#1F1B3E] text-white">
      {/* Top Tag */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00D2A0] border-[2.5px] border-black shadow-[3px_3px_0px_0px_#000] text-[11px] font-black uppercase text-black tracking-wider">
        <Award className="w-3.5 h-3.5" />
        <span>Persona Classification • 2026</span>
      </div>

      {/* Neo-Brutalist Trading Card / ID Card */}
      <div className="my-auto flex flex-col items-center w-full max-w-xs">
        <div className="w-full bg-white border-[3.5px] border-black rounded-3xl p-5 shadow-[6px_6px_0px_0px_#000000] text-black text-left relative overflow-hidden">
          {/* Card Header Barcode & Stamp */}
          <div className="flex items-center justify-between border-b-[2px] border-black pb-2 mb-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#5B5FC7]">
              Teams ID • 2026
            </span>
            <div className="font-mono text-[9px] font-bold tracking-widest text-gray-500">
              ||| | || ||| ||
            </div>
          </div>

          {/* Photo Frame with Emoji Badge */}
          <div className="w-full h-28 rounded-2xl bg-[#ECEEFE] border-[2.5px] border-black flex items-center justify-center relative mb-3 shadow-inner">
            <span className="text-6xl filter drop-shadow-[2px_2px_0px_#000]">
              {persona.badgeEmoji}
            </span>
            <div className="absolute top-2 right-2 bg-[#FFE600] border-[2px] border-black px-2 py-0.5 rounded-md text-[9px] font-black uppercase">
              CONFIRMED
            </div>
          </div>

          {/* Title */}
          <h2 className="text-2xl font-black uppercase tracking-tight text-black leading-tight">
            {persona.title}
          </h2>

          {/* Tagline Sticker */}
          <div className="inline-block bg-[#FFE600] border-[2px] border-black px-2.5 py-0.5 rounded-lg text-xs font-black text-black mt-1 mb-2 transform -rotate-1">
            &ldquo;{persona.tagline}&rdquo;
          </div>

          {/* Description */}
          <p className="text-xs font-bold text-gray-700 leading-snug">
            {persona.description}
          </p>

          {/* Micro Trait Badges */}
          <div className="flex items-center gap-2 mt-3 pt-2 border-t-[2px] border-black text-[10px] font-black uppercase">
            <div className="flex items-center gap-1 bg-[#ECEEFE] border-[1.5px] border-black px-2 py-0.5 rounded-md">
              <Check className="w-3 h-3 text-[#5B5FC7] stroke-[3]" />
              <span>Hosted {stats.organizedPercentage}%</span>
            </div>
            <div className="flex items-center gap-1 bg-[#ECEEFE] border-[1.5px] border-black px-2 py-0.5 rounded-md">
              <Zap className="w-3 h-3 text-amber-500" />
              <span>{stats.averageMeetingDurationMinutes} min/call</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sticker */}
      <div className="w-full max-w-xs bg-[#5B5FC7] border-[2.5px] border-black rounded-2xl py-2 px-3 shadow-[3px_3px_0px_0px_#000] text-xs font-black text-white text-center">
        Identitas meeting resmi kamu sepanjang tahun 2026.
      </div>
    </div>
  );
};
