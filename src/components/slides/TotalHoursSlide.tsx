'use client';

import React from 'react';
import { WrappedStats } from '@/types';
import { Clock, Film, Plane } from 'lucide-react';

interface TotalHoursSlideProps {
  stats: WrappedStats;
}

export const TotalHoursSlide: React.FC<TotalHoursSlideProps> = ({ stats }) => {
  const moviesEquivalent = Math.round(stats.totalHours / 2);
  const flightsEquivalent = Math.max(1, Math.round(stats.totalHours / 8));

  return (
    <div className="flex flex-col items-center justify-between h-full text-center px-6 py-8 relative select-none bg-[#464EB8] text-white">
      {/* Top Tag */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFE600] border-[2.5px] border-black shadow-[3px_3px_0px_0px_#000] text-[11px] font-black uppercase text-black tracking-wider">
        <Clock className="w-3.5 h-3.5" />
        <span>The Time Meter • 2026</span>
      </div>

      {/* Main Stat Card (Neo-Brutalist Giant Box) */}
      <div className="my-auto flex flex-col items-center w-full max-w-xs">
        {/* Floating Sticker */}
        <div className="self-end -mb-3 z-10 bg-[#00D2A0] border-[2.5px] border-black px-3 py-1 rounded-xl shadow-[3px_3px_0px_0px_#000] text-black text-[11px] font-black uppercase transform rotate-2">
          {stats.totalMeetings} Calls Attended
        </div>

        {/* Big White Neo Box */}
        <div className="w-full bg-white border-[3.5px] border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_#000000] text-black">
          <div className="text-[11px] font-black uppercase tracking-wider text-gray-500 mb-1">
            Total Time In Calls
          </div>

          <div className="text-6xl font-black tracking-tight leading-none text-black my-2">
            {stats.totalHours}
          </div>

          <div className="inline-block bg-[#FFE600] border-[2px] border-black px-3 py-0.5 rounded-lg text-xs font-black uppercase tracking-widest text-black mb-3">
            HOURS RECORDED
          </div>

          <div className="text-xs font-bold text-gray-700 leading-tight">
            Sama dengan <span className="font-black text-black underline">{stats.totalDaysInMeetings} hari nonstop</span> berada di dalam video call.
          </div>
        </div>

        {/* Work Year Percentage Progress Block */}
        <div className="w-full mt-4 bg-white border-[3px] border-black rounded-2xl p-3 shadow-[4px_4px_0px_0px_#000000] text-left text-black">
          <div className="flex justify-between items-center text-xs font-black uppercase mb-1.5">
            <span>Work Year Consumed</span>
            <span className="bg-[#FF4757] text-white px-2 py-0.5 rounded-md border-[2px] border-black text-[10px]">
              {stats.percentOfWorkYear}%
            </span>
          </div>

          <div className="w-full h-4 bg-gray-200 border-[2.5px] border-black rounded-full overflow-hidden p-0.5">
            <div
              className="h-full bg-[#FFE600] rounded-full border-r-[2px] border-black"
              style={{ width: `${Math.min(100, Math.max(10, stats.percentOfWorkYear))}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Fun Comparisons */}
      <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
        <div className="bg-[#FFE600] border-[2.5px] border-black rounded-2xl p-2.5 shadow-[3px_3px_0px_0px_#000] text-black text-left flex items-center gap-2">
          <Film className="w-5 h-5 shrink-0 stroke-[2.5]" />
          <div>
            <div className="text-xs font-black leading-tight">~{moviesEquivalent} Film</div>
            <div className="text-[10px] font-bold text-black/70">Setara nonton</div>
          </div>
        </div>

        <div className="bg-[#00D2A0] border-[2.5px] border-black rounded-2xl p-2.5 shadow-[3px_3px_0px_0px_#000] text-black text-left flex items-center gap-2">
          <Plane className="w-5 h-5 shrink-0 stroke-[2.5]" />
          <div>
            <div className="text-xs font-black leading-tight">~{flightsEquivalent} Flight</div>
            <div className="text-[10px] font-bold text-black/70">Perjalanan jauh</div>
          </div>
        </div>
      </div>
    </div>
  );
};
