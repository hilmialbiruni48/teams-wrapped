'use client';

import React from 'react';
import { WrappedStats } from '@/types';
import { Flame, Clock3, CalendarRange } from 'lucide-react';

interface RhythmSlideProps {
  stats: WrappedStats;
}

export const RhythmSlide: React.FC<RhythmSlideProps> = ({ stats }) => {
  // Find max hours for relative bar heights
  const maxBarHours = Math.max(...stats.daysOfWeek.map((d) => d.totalHours), 1);
  const weekdays = stats.daysOfWeek.filter((d) => d.dayShort !== 'Sat' && d.dayShort !== 'Sun');

  return (
    <div className="flex flex-col items-center justify-between h-full text-center px-6 py-8 relative overflow-hidden select-none">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />

      {/* Top Header */}
      <div className="animate-pop-in">
        <span className="text-xs uppercase tracking-widest text-amber-400 font-bold inline-flex items-center gap-1.5">
          <CalendarRange className="w-3.5 h-3.5" />
          The Calendar Rhythm
        </span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-1">
          When You Met The Most
        </h2>
      </div>

      {/* Center Bar Chart & Busiest Day Spotlight */}
      <div className="my-auto flex flex-col items-center w-full max-w-sm animate-pop-in">
        {/* Busiest Day Pill */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 text-amber-200 mb-6 shadow-lg">
          <Flame className="w-5 h-5 text-amber-400 fill-amber-400 animate-pulse" />
          <div className="text-left">
            <div className="text-[10px] uppercase font-bold tracking-wider text-amber-300">
              Heaviest Meeting Day
            </div>
            <div className="text-sm font-black text-white">
              {stats.busiestDay.dayName} ({stats.busiestDay.hours} hrs total)
            </div>
          </div>
        </div>

        {/* Weekly Bar Chart */}
        <div className="flex items-end justify-between gap-3 w-full h-44 px-3 py-4 rounded-3xl bg-white/5 border border-white/10">
          {weekdays.map((day) => {
            const heightPercent = Math.max(12, Math.round((day.totalHours / maxBarHours) * 100));
            const isBusiest = day.dayName.toLowerCase() === stats.busiestDay.dayName.toLowerCase();

            return (
              <div key={day.dayShort} className="flex-1 flex flex-col items-center h-full justify-end group">
                <span className="text-[10px] font-bold text-gray-400 mb-1 opacity-80 group-hover:opacity-100">
                  {day.totalHours}h
                </span>
                <div className="w-full bg-white/5 rounded-xl flex items-end p-1 h-28">
                  <div
                    className={`w-full rounded-lg transition-all duration-700 ${
                      isBusiest
                        ? 'bg-gradient-to-t from-orange-500 via-amber-400 to-yellow-300 shadow-lg shadow-orange-500/40'
                        : 'bg-gradient-to-t from-[#464775] to-[#7F85F5] opacity-60 group-hover:opacity-90'
                    }`}
                    style={{ height: `${heightPercent}%` }}
                  />
                </div>
                <span className={`text-[11px] font-extrabold mt-2 ${isBusiest ? 'text-amber-300' : 'text-gray-400'}`}>
                  {day.dayShort}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Peak Hour Insight */}
      <div className="w-full max-w-xs p-3 rounded-2xl bg-white/5 border border-white/10 text-xs flex items-center gap-3 animate-slide-up">
        <div className="w-8 h-8 rounded-xl bg-violet-500/20 text-violet-300 flex items-center justify-center shrink-0">
          <Clock3 className="w-4 h-4" />
        </div>
        <div className="text-left">
          <div className="text-[10px] text-gray-400 font-semibold uppercase">Peak Zoom/Teams Rush</div>
          <div className="text-white font-bold">{stats.peakHour} was your peak sync hour</div>
        </div>
      </div>
    </div>
  );
};
