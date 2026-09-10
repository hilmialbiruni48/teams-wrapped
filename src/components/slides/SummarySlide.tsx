'use client';

import React, { useEffect, useState } from 'react';
import { WrappedStats } from '@/types';
import confetti from 'canvas-confetti';
import { Share2, RotateCcw, Check, Sparkles, LogIn } from 'lucide-react';
import Link from 'next/link';

interface SummarySlideProps {
  stats: WrappedStats;
  onReplay: () => void;
  isDemo?: boolean;
}

export const SummarySlide: React.FC<SummarySlideProps> = ({ stats, onReplay, isDemo = false }) => {
  const [copied, setCopied] = useState(false);
  const bestie = stats.topCollaborators[0]?.name || 'Sarah Jenkins';

  useEffect(() => {
    // Fire festive confetti!
    try {
      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#5B5FC7', '#7F85F5', '#F472B6', '#38BDF8', '#FBBF24'],
      });
    } catch {
      // ignore
    }
  }, []);

  const handleShare = async () => {
    const text = `🎉 My ${stats.year} Teams Wrapped!\n\n👑 Persona: ${stats.persona.title} ${stats.persona.badgeEmoji}\n⏱️ Total Meeting Time: ${stats.totalHours} Hours (${stats.totalMeetings} meetings)\n👥 Work Bestie: ${bestie}\n🔥 Busiest Day: ${stats.busiestDay.dayName}\n🏃 Longest Marathon: ${stats.longestMeeting.durationFormatted}\n\nUnwrap your Teams meeting year at teams-wrapped!`;

    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="flex flex-col items-center justify-between h-full text-center px-5 py-6 relative overflow-hidden select-none">
      {/* Background glow */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-gradient-to-b from-[#5B5FC7]/30 to-fuchsia-600/20 blur-3xl pointer-events-none" />

      {/* Top Header */}
      <div className="animate-pop-in">
        <span className="text-[11px] uppercase tracking-widest text-amber-300 font-bold inline-flex items-center gap-1.5">
          <Sparkles className="w-3 h-3 text-amber-300" />
          The Final Card
        </span>
        <h2 className="text-xl md:text-2xl font-black text-white">
          Your Year In Summary
        </h2>
      </div>

      {/* Main Sharable Card */}
      <div
        id="wrapped-summary-card"
        className="w-full max-w-[340px] my-auto rounded-3xl p-5 text-left relative overflow-hidden shadow-2xl border border-white/20 animate-pop-in bg-gradient-to-b from-[#1E1C38] via-[#141324] to-[#0D0C18]"
      >
        {/* Subtle decorative circles */}
        <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-[#5B5FC7]/30 blur-xl" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-fuchsia-500/20 blur-xl" />

        {/* Card Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#5B5FC7] to-[#8B8FF8] flex items-center justify-center text-white font-black text-xs shadow-md">
              TW
            </div>
            <div>
              <div className="text-[11px] font-bold text-white tracking-tight">Teams Wrapped</div>
              <div className="text-[9px] text-[#A6ACF8] font-medium">{stats.year} Year in Review</div>
            </div>
          </div>
          <div className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] font-extrabold text-amber-300 border border-white/10">
            {stats.year}
          </div>
        </div>

        {/* User & Persona Pill */}
        <div className="flex items-center justify-between bg-white/5 rounded-2xl p-2.5 mb-3 border border-white/10">
          <div className="truncate pr-2">
            <div className="text-xs font-bold text-white truncate">{stats.userName}</div>
            <div className="text-[10px] text-cyan-300 font-semibold">{stats.persona.title}</div>
          </div>
          <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-xl shrink-0">
            {stats.persona.badgeEmoji}
          </div>
        </div>

        {/* Stats 2x2 Grid */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          {/* Total Hours */}
          <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
            <div className="text-[9px] uppercase font-bold text-gray-400">Total Call Time</div>
            <div className="text-base font-black text-white mt-0.5">{stats.totalHours} <span className="text-[10px] text-[#A6ACF8]">HRS</span></div>
            <div className="text-[9px] text-gray-400">{stats.totalMeetings} meetings</div>
          </div>

          {/* Work Bestie */}
          <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
            <div className="text-[9px] uppercase font-bold text-pink-300">Work Bestie</div>
            <div className="text-xs font-black text-white mt-0.5 truncate">{bestie}</div>
            <div className="text-[9px] text-gray-400">Top collaborator</div>
          </div>

          {/* Busiest Day */}
          <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
            <div className="text-[9px] uppercase font-bold text-amber-300">Busiest Day</div>
            <div className="text-xs font-black text-white mt-0.5">{stats.busiestDay.dayName}</div>
            <div className="text-[9px] text-gray-400">{stats.busiestDay.hours} hrs peak</div>
          </div>

          {/* Marathon */}
          <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
            <div className="text-[9px] uppercase font-bold text-rose-300">Marathon Call</div>
            <div className="text-xs font-black text-white mt-0.5">{stats.longestMeeting.durationFormatted}</div>
            <div className="text-[9px] text-gray-400">{stats.longestMeeting.date}</div>
          </div>
        </div>

        {/* Card Footer Watermark */}
        <div className="text-[9px] text-center text-gray-500 font-medium">
          teams-wrapped • Verified with Microsoft Graph API
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full max-w-[340px] space-y-2 animate-slide-up">
        <button
          onClick={handleShare}
          className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#5B5FC7] to-[#7F85F5] hover:from-[#6B70E8] hover:to-[#9296F8] text-white font-bold text-xs shadow-lg shadow-[#5B5FC7]/30 flex items-center justify-center gap-2 active:scale-95 transition-all"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Share2 className="w-4 h-4" />}
          <span>{copied ? 'Summary Copied to Clipboard!' : 'Share / Copy Summary'}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={onReplay}
            className="flex-1 py-2 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors border border-white/10"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay</span>
          </button>

          {isDemo ? (
            <Link
              href="/api/auth/login"
              className="flex-1 py-2 px-3 rounded-xl bg-emerald-600/30 hover:bg-emerald-600/40 text-emerald-200 border border-emerald-500/30 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Connect Teams</span>
            </Link>
          ) : (
            <Link
              href="/api/auth/logout"
              className="flex-1 py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors border border-white/5"
            >
              <span>Log Out</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
