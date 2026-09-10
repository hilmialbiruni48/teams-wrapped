'use client';

import React from 'react';
import { WrappedStats } from '@/types';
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
    <div className="flex flex-col items-center justify-between h-full text-center px-6 py-8 relative overflow-hidden select-none">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-pink-600/20 blur-3xl pointer-events-none" />

      {/* Top Header */}
      <div className="animate-pop-in">
        <span className="text-xs uppercase tracking-widest text-pink-400 font-bold inline-flex items-center gap-1.5">
          <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
          The Inner Circle
        </span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-1">
          Your Work Bestie
        </h2>
      </div>

      {/* Center Bestie Spotlight */}
      <div className="my-auto flex flex-col items-center w-full max-w-sm animate-pop-in">
        {/* Crown & Avatar */}
        <div className="relative mb-3">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-2xl animate-bounce">
            👑
          </div>
          <div className={`w-24 h-24 rounded-3xl bg-gradient-to-tr ${top1.avatarColor} p-1 shadow-2xl shadow-pink-500/30 flex items-center justify-center`}>
            <div className="w-full h-full rounded-[22px] bg-black/40 backdrop-blur-sm flex items-center justify-center border border-white/20">
              <span className="text-2xl font-black text-white">{getInitials(top1.name)}</span>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-black text-white tracking-tight">
          {top1.name}
        </h3>
        <p className="text-xs text-gray-400 mb-3">{top1.email}</p>

        {/* Stats pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/20 border border-pink-500/30 text-pink-200 text-xs font-bold mb-4">
          <span>{top1.meetingCount} meetings</span>
          <span>•</span>
          <span>{top1Hours} hours together</span>
        </div>

        <p className="text-xs text-gray-300 max-w-xs italic">
          &ldquo;You two spent so much time in calls you practically shared a virtual desk this year.&rdquo;
        </p>
      </div>

      {/* Runner-ups */}
      <div className="w-full max-w-xs animate-slide-up">
        <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2 flex items-center justify-between">
          <span>Also In Your Orbit</span>
          <span className="flex items-center gap-1 text-[10px] text-[#A6ACF8]">
            <Users className="w-3 h-3" />
            {stats.totalUniqueCollaborators} people total
          </span>
        </div>
        <div className="space-y-1.5">
          {runnerUps.map((collab, idx) => (
            <div
              key={collab.email}
              className="flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/10 text-xs"
            >
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-gray-400 w-3">#{idx + 2}</span>
                <div className={`w-6 h-6 rounded-lg bg-gradient-to-tr ${collab.avatarColor} flex items-center justify-center text-[10px] font-black text-white`}>
                  {getInitials(collab.name)}
                </div>
                <span className="font-semibold text-white truncate max-w-[130px] text-left">
                  {collab.name}
                </span>
              </div>
              <span className="text-gray-400 font-medium">
                {collab.meetingCount} calls
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
