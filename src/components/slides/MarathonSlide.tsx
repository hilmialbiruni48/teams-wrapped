'use client';

import React from 'react';
import { WrappedStats } from '@/types';
import { Hourglass, Zap, Timer } from 'lucide-react';

interface MarathonSlideProps {
  stats: WrappedStats;
}

export const MarathonSlide: React.FC<MarathonSlideProps> = ({ stats }) => {
  return (
    <div className="flex flex-col items-center justify-between h-full text-center px-6 py-8 relative select-none bg-[#FF4757] text-white">
      {/* Top Tag */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-[2.5px] border-black shadow-[3px_3px_0px_0px_#000] text-[11px] font-black uppercase text-black tracking-wider">
        <Hourglass className="w-3.5 h-3.5 text-[#FF4757]" />
        <span>Extremes • 2026</span>
      </div>

      {/* Center Marathon Ticket Box */}
      <div className="my-auto flex flex-col items-center w-full max-w-xs">
        <div className="w-full bg-white border-[3.5px] border-black rounded-3xl p-5 shadow-[6px_6px_0px_0px_#000000] text-black text-left relative overflow-hidden">
          {/* Header Ticket Stamp */}
          <div className="flex items-center justify-between border-b-[2px] border-dashed border-black pb-2 mb-3">
            <span className="bg-[#FFE600] border-[2px] border-black px-2 py-0.5 rounded text-[10px] font-black uppercase">
              Longest Single Call
            </span>
            <span className="text-[11px] font-black text-[#5B5FC7]">
              {stats.longestMeeting.date}
            </span>
          </div>

          <div className="text-4xl font-black tracking-tight text-black mb-1">
            {stats.longestMeeting.durationFormatted}
          </div>

          <div className="text-xs font-black text-gray-800 line-clamp-2 mb-2">
            &ldquo;{stats.longestMeeting.subject}&rdquo;
          </div>

          <p className="text-[11px] font-bold text-gray-500 italic border-t-[1.5px] border-black/10 pt-2">
            Apakah baterai headset kamu sampai habis saat panggilan ini berlangsung?
          </p>
        </div>

        {/* Speedrun vs Average Row */}
        <div className="grid grid-cols-2 gap-2.5 w-full mt-3">
          <div className="bg-[#FFE600] border-[2.5px] border-black rounded-2xl p-3 shadow-[3px_3px_0px_0px_#000] text-black text-left">
            <div className="flex items-center gap-1 text-[10px] font-black uppercase mb-1">
              <Zap className="w-3 h-3 stroke-[3]" />
              <span>Speedrun</span>
            </div>
            <div className="text-xl font-black">{stats.shortestMeetingMinutes} min</div>
            <div className="text-[9px] font-bold text-black/70">Sync tercepat</div>
          </div>

          <div className="bg-white border-[2.5px] border-black rounded-2xl p-3 shadow-[3px_3px_0px_0px_#000] text-black text-left">
            <div className="flex items-center gap-1 text-[10px] font-black uppercase text-[#5B5FC7] mb-1">
              <Timer className="w-3 h-3 stroke-[3]" />
              <span>Rata-Rata</span>
            </div>
            <div className="text-xl font-black">{stats.averageMeetingDurationMinutes} min</div>
            <div className="text-[9px] font-bold text-gray-500">Durasi rata-rata</div>
          </div>
        </div>
      </div>

      {/* Bottom Sticker */}
      <div className="w-full max-w-xs bg-black border-[2px] border-black rounded-xl py-2 px-3 shadow-[3px_3px_0px_0px_#000] text-xs font-black text-[#FFE600] text-center uppercase tracking-wider">
        💡 80% dari meeting bisa dipersingkat 15 menit!
      </div>
    </div>
  );
};
