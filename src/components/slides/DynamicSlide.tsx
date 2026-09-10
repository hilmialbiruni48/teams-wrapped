'use client';

import React from 'react';
import { WrappedStats } from '@/types';
import { Coffee, Video, ShieldCheck, Crown } from 'lucide-react';

interface DynamicSlideProps {
  stats: WrappedStats;
}

export const DynamicSlide: React.FC<DynamicSlideProps> = ({ stats }) => {
  return (
    <div className="flex flex-col items-center justify-between h-full text-center px-6 py-8 relative select-none bg-[#5B5FC7] text-white">
      {/* Top Tag */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFE600] border-[2.5px] border-black shadow-[3px_3px_0px_0px_#000] text-[11px] font-black uppercase text-black tracking-wider">
        <Crown className="w-3.5 h-3.5" />
        <span>The Dynamic • 2026</span>
      </div>

      {/* Center Comparison Card */}
      <div className="my-auto flex flex-col items-center w-full max-w-xs">
        {/* White Neo Box */}
        <div className="w-full bg-white border-[3.5px] border-black rounded-3xl p-5 shadow-[6px_6px_0px_0px_#000000] text-black mb-3">
          <div className="text-[11px] font-black uppercase tracking-wider text-gray-500 mb-2">
            Pembuat vs Peserta
          </div>

          <div className="flex items-center justify-between text-xs font-black uppercase mb-1.5">
            <span className="text-[#5B5FC7]">Kamu Buat ({stats.organizedCount})</span>
            <span className="text-[#00D2A0]">Diundang ({stats.invitedCount})</span>
          </div>

          {/* Chunky Dual Progress Bar */}
          <div className="w-full h-5 bg-gray-200 border-[2.5px] border-black rounded-full overflow-hidden flex p-0.5 mb-3">
            <div
              className="h-full bg-[#5B5FC7] rounded-l-full border-r-[2px] border-black"
              style={{ width: `${Math.max(15, Math.min(85, stats.organizedPercentage))}%` }}
            />
            <div
              className="h-full bg-[#00D2A0] rounded-r-full"
              style={{ width: `${100 - Math.max(15, Math.min(85, stats.organizedPercentage))}%` }}
            />
          </div>

          <p className="text-xs font-bold text-gray-700 leading-tight">
            Kamu mengorganisir <span className="font-black text-black underline">{stats.organizedPercentage}%</span> dari seluruh meeting-mu di tahun 2026.
          </p>
        </div>

        {/* 3 Neo-Brutalist Fun Fact Blocks */}
        <div className="grid grid-cols-3 gap-2 w-full">
          {/* Coffee */}
          <div className="bg-[#FFE600] border-[2.5px] border-black rounded-2xl p-2.5 shadow-[3px_3px_0px_0px_#000] text-black text-center">
            <Coffee className="w-5 h-5 mx-auto mb-1 stroke-[2.5]" />
            <div className="text-lg font-black leading-none">{stats.coffeeCupsNeeded}</div>
            <div className="text-[9px] font-black uppercase text-black/70 mt-0.5">Kopi</div>
          </div>

          {/* Camera */}
          <div className="bg-[#00D2A0] border-[2.5px] border-black rounded-2xl p-2.5 shadow-[3px_3px_0px_0px_#000] text-black text-center">
            <Video className="w-5 h-5 mx-auto mb-1 stroke-[2.5]" />
            <div className="text-lg font-black leading-none">~{stats.cameraOnPotentialHours}h</div>
            <div className="text-[9px] font-black uppercase text-black/70 mt-0.5">Kamera On</div>
          </div>

          {/* Friday Shield */}
          <div className="bg-white border-[2.5px] border-black rounded-2xl p-2.5 shadow-[3px_3px_0px_0px_#000] text-black text-center">
            <ShieldCheck className="w-5 h-5 mx-auto mb-1 stroke-[2.5] text-[#FF4757]" />
            <div className="text-lg font-black leading-none">{stats.fridayAfternoonMeetings}</div>
            <div className="text-[9px] font-black uppercase text-gray-600 mt-0.5">Jumat Sore</div>
          </div>
        </div>
      </div>

      {/* Bottom Sticker */}
      <div className="w-full max-w-xs bg-white border-[2px] border-black rounded-xl py-2 px-3 shadow-[3px_3px_0px_0px_#000] text-xs font-black text-black text-center uppercase tracking-wide">
        {stats.fridayAfternoonMeetings <= 2
          ? '🏖️ Pertahanan kalender Jumat sore: SANGAT KUAT!'
          : '⚠️ Tahun depan tolong hindari meeting Jumat sore!'}
      </div>
    </div>
  );
};
