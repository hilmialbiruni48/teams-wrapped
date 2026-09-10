'use client';

import React from 'react';
import { WrappedStats } from '@/types';
import { Flame, Clock3 } from 'lucide-react';

interface RhythmSlideProps {
  stats: WrappedStats;
}

export const RhythmSlide: React.FC<RhythmSlideProps> = ({ stats }) => {
  const maxBarHours = Math.max(...stats.daysOfWeek.map((d) => d.totalHours), 1);
  const weekdays = stats.daysOfWeek.filter((d) => d.dayShort !== 'Sat' && d.dayShort !== 'Sun');

  return (
    <div className="flex flex-col items-center justify-between h-full text-center px-6 py-8 relative select-none bg-[#FFE600] text-black">
      {/* Top Tag */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-[2.5px] border-black shadow-[3px_3px_0px_0px_#000] text-[11px] font-black uppercase tracking-wider">
        <Flame className="w-3.5 h-3.5 text-[#FF4757] fill-[#FF4757]" />
        <span>Weekly Rhythm • 2026</span>
      </div>

      {/* Center Bar Chart & Busiest Day */}
      <div className="my-auto flex flex-col items-center w-full max-w-xs">
        {/* Busiest Day Banner */}
        <div className="w-full bg-black border-[3px] border-black rounded-2xl p-3 shadow-[4px_4px_0px_0px_#5B5FC7] text-white text-left mb-4">
          <div className="text-[10px] font-black uppercase tracking-widest text-[#FFE600]">
            Busiest Meeting Day
          </div>
          <div className="text-xl font-black uppercase text-white">
            {stats.busiestDay.dayName} ({stats.busiestDay.hours}h)
          </div>
          <div className="text-[10px] font-bold text-gray-300">
            {stats.busiestDay.meetingCount} meetings terkumpul di hari ini.
          </div>
        </div>

        {/* Chunky Neo-Brutalist Bar Chart */}
        <div className="w-full bg-white border-[3.5px] border-black rounded-3xl p-4 shadow-[6px_6px_0px_0px_#000000]">
          <div className="flex items-end justify-between gap-2 h-40 pt-4">
            {weekdays.map((day) => {
              const heightPercent = Math.max(16, Math.round((day.totalHours / maxBarHours) * 100));
              const isBusiest = day.dayName.toLowerCase() === stats.busiestDay.dayName.toLowerCase();

              return (
                <div key={day.dayShort} className="flex-1 flex flex-col items-center h-full justify-end">
                  <span className="text-[9px] font-black text-black mb-1">
                    {day.totalHours}h
                  </span>
                  <div className="w-full bg-gray-100 border-[2px] border-black rounded-xl flex items-end p-0.5 h-28 overflow-hidden">
                    <div
                      className={`w-full rounded-lg border-t-[2px] border-black transition-all duration-700 ${
                        isBusiest
                          ? 'bg-[#FF4757]'
                          : 'bg-[#5B5FC7]'
                      }`}
                      style={{ height: `${heightPercent}%` }}
                    />
                  </div>
                  <span className={`text-[11px] font-black mt-2 uppercase ${isBusiest ? 'text-[#FF4757] underline' : 'text-black'}`}>
                    {day.dayShort}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Peak Hour Pill */}
      <div className="w-full max-w-xs bg-white border-[2.5px] border-black rounded-2xl p-2.5 shadow-[3px_3px_0px_0px_#000] text-black text-left flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-[#5B5FC7] border-[2px] border-black text-white flex items-center justify-center shrink-0">
          <Clock3 className="w-4 h-4 stroke-[2.5]" />
        </div>
        <div>
          <div className="text-[10px] font-black uppercase text-gray-500">Jam Paling Sibuk</div>
          <div className="text-xs font-black text-black">{stats.peakHour} (Call Rush)</div>
        </div>
      </div>
    </div>
  );
};
