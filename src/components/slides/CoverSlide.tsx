'use client';

import React from 'react';
import { WrappedStats } from '@/types';
import { Sparkles, ArrowRight, Video } from 'lucide-react';

interface CoverSlideProps {
  stats: WrappedStats;
  onNext: () => void;
}

export const CoverSlide: React.FC<CoverSlideProps> = ({ stats, onNext }) => {
  return (
    <div className="flex flex-col items-center justify-between h-full text-center px-6 py-8 relative select-none bg-[#8B95F6] text-black">
      {/* Top Retro Sticker */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFE600] border-[2.5px] border-black shadow-[3px_3px_0px_0px_#000] text-[11px] font-black uppercase tracking-wider">
        <Sparkles className="w-3.5 h-3.5" />
        <span>Microsoft Teams • 2026 Wrapped</span>
      </div>

      {/* Center Hero */}
      <div className="my-auto flex flex-col items-center max-w-sm w-full">
        {/* Teams 3D Logo Styled with Neo-Brutalist Frame */}
        <div className="relative mb-6">
          {/* Background offset decorative box */}
          <div className="absolute -inset-2 bg-[#FFE600] rounded-3xl border-[3.5px] border-black transform -rotate-3" />
          
          <div className="relative w-28 h-28 rounded-3xl bg-[#5B5FC7] border-[3.5px] border-black shadow-[6px_6px_0px_0px_#000000] flex items-center justify-center">
            {/* Teams T badge */}
            <div className="w-14 h-14 rounded-2xl bg-[#464EB8] border-[2.5px] border-white flex items-center justify-center shadow-lg">
              <span className="text-3xl font-black text-white tracking-tighter">T</span>
            </div>
            {/* Mini floating avatar */}
            <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#00D2A0] border-[2.5px] border-black flex items-center justify-center text-xs font-black shadow-[2px_2px_0px_0px_#000]">
              26
            </div>
          </div>
        </div>

        {/* Big Bold Brutalist Headline */}
        <div className="mb-4">
          <h1 className="text-5xl font-black tracking-tighter uppercase leading-[0.95] text-black">
            Teams
          </h1>
          <div className="inline-block mt-1 bg-[#FFE600] border-[3px] border-black px-4 py-1 rounded-xl shadow-[4px_4px_0px_0px_#000000] transform -rotate-1">
            <span className="text-4xl font-black tracking-tight text-black uppercase">
              Wrapped.
            </span>
          </div>
        </div>

        {/* User Badge Box */}
        <div className="w-full max-w-xs bg-white border-[3px] border-black rounded-2xl p-3 shadow-[4px_4px_0px_0px_#000000] mb-2 text-left">
          <div className="text-[10px] font-black uppercase tracking-wider text-gray-500">
            Participant Report
          </div>
          <div className="text-base font-black text-black truncate">
            {stats.userName}
          </div>
          <div className="text-[11px] font-bold text-[#5B5FC7] truncate">
            {stats.userEmail}
          </div>
        </div>

        <p className="text-xs font-bold text-black/80 mt-2 max-w-xs leading-tight">
          Berapa jam kamu di-mute? Siapa Work Bestie kamu tahun ini? Saatnya unwrap kalendermu.
        </p>
      </div>

      {/* Bottom Action Button */}
      <div className="w-full max-w-xs">
        <button
          onClick={onNext}
          className="w-full py-3.5 px-6 rounded-2xl bg-[#5B5FC7] hover:bg-[#4E52B5] text-white border-[3px] border-black shadow-[4px_4px_0px_0px_#000000] font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
        >
          <Video className="w-4 h-4 text-white" />
          <span>Start Unwrapping</span>
          <ArrowRight className="w-4 h-4 stroke-[3]" />
        </button>
        <span className="text-[10px] font-black uppercase text-black/60 tracking-wider block mt-2">
          Tap anywhere or press Spacebar
        </span>
      </div>
    </div>
  );
};
