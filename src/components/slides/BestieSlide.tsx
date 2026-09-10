'use client';

import React from 'react';
import { WrappedStats } from '@/types';
import { SpotifyMonthDial } from '../SpotifyMonthDial';
import { Heart, Users } from 'lucide-react';

interface BestieSlideProps {
  stats: WrappedStats;
}

export const BestieSlide: React.FC<BestieSlideProps> = ({ stats }) => {
  const top1 = stats.topCollaborators[0] || {
    name: 'Sarah Jenkins',
    email: 'sarah@acmecorp.com',
    meetingCount: 84,
    totalMinutes: 2520,
    avatarColor: 'from-pink-500 to-purple-600',
  };

  const top1Hours = Math.round((top1.totalMinutes / 60) * 10) / 10;
  const runnerUps = stats.topCollaborators.slice(1, 4);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <div className="flex flex-col items-center justify-between h-full text-center px-6 py-7 relative select-none bg-[#00D2A0] text-black">
      {/* Top Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] border-[2.5px] border-black shadow-[2px_2px_0px_0px_#000] text-[10px] font-black uppercase tracking-wider mb-2">
          <Heart className="w-3 h-3 fill-black" />
          <span>The Inner Circle • 2026</span>
        </div>
        <div className="text-xs font-black uppercase tracking-widest text-black/70">
          #1 Work Bestie
        </div>
        <h2 className="text-3xl font-black uppercase tracking-tight text-black">
          {top1.name}
        </h2>
      </div>

      {/* Center Authentic Spotify Radar Wheel */}
      <div className="my-auto flex flex-col items-center">
        <SpotifyMonthDial
          peakMonth={stats.busiestMonth.monthName}
          avatarText={getInitials(top1.name)}
          size={240}
        />

        {/* Peak Month Pill */}
        <div className="mt-3 bg-white border-[2.5px] border-black px-4 py-1.5 rounded-2xl shadow-[3px_3px_0px_0px_#000] text-center">
          <div className="text-[10px] font-black uppercase text-gray-500">
            Peak Sync Month
          </div>
          <div className="text-sm font-black uppercase text-[#5B5FC7]">
            {stats.busiestMonth.monthName}
          </div>
        </div>

        <div className="text-xs font-bold text-black mt-2">
          {top1.meetingCount} meetings • <span className="font-black underline">{top1Hours} hours</span> bersama di room call
        </div>
      </div>

      {/* Bottom Runner-ups */}
      <div className="w-full max-w-xs">
        <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-wider mb-1.5 text-black/80">
          <span>Runner-up Besties</span>
          <span className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            {stats.totalUniqueCollaborators} Teman
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {runnerUps.slice(0, 2).map((collab, idx) => (
            <div
              key={collab.email}
              className="bg-white border-[2px] border-black rounded-xl p-2 shadow-[2px_2px_0px_0px_#000] text-left"
            >
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-black bg-[#FFE600] border-[1.5px] border-black px-1 rounded">
                  #{idx + 2}
                </span>
                <span className="text-xs font-black truncate text-black">{collab.name.split(' ')[0]}</span>
              </div>
              <div className="text-[10px] font-bold text-gray-600 mt-0.5">
                {collab.meetingCount} calls
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
