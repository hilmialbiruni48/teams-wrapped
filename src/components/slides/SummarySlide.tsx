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
        particleCount: 80,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#5B5FC7', '#FFE600', '#FF4757', '#00D2A0', '#000000'],
      });
    } catch {
      // ignore
    }
  }, []);

  const handleShare = async () => {
    const text = `🎉 My 2026 Teams Wrapped!\n\n👑 Persona: ${stats.persona.title} ${stats.persona.badgeEmoji}\n⏱️ Total Meeting Time: ${stats.totalHours} Hours (${stats.totalMeetings} meetings)\n👥 Work Bestie: ${bestie}\n🔥 Busiest Day: ${stats.busiestDay.dayName}\n🏃 Longest Marathon: ${stats.longestMeeting.durationFormatted}\n\nUnwrap your 2026 Teams meetings at teams-wrapped.vercel.app!`;

    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="flex flex-col items-center justify-between h-full text-center px-5 py-6 relative select-none bg-[#8B95F6] text-black">
      {/* Top Header Tag */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] border-[2.5px] border-black shadow-[2px_2px_0px_0px_#000] text-[10px] font-black uppercase tracking-wider mb-1">
          <Sparkles className="w-3 h-3" />
          <span>The Grand Summary • 2026</span>
        </div>
        <h2 className="text-xl font-black uppercase tracking-tight text-black">
          Your Year In Review
        </h2>
      </div>

      {/* Master Neo-Brutalist Spotify Wrapped Summary Card */}
      <div
        id="wrapped-summary-card"
        className="w-full max-w-[325px] my-auto bg-white border-[3.5px] border-black rounded-3xl p-4 shadow-[7px_7px_0px_0px_#000000] text-left relative overflow-hidden"
      >
        {/* Card Header */}
        <div className="flex items-center justify-between border-b-[2px] border-black pb-2.5 mb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#5B5FC7] border-[2px] border-black flex items-center justify-center text-white font-black text-xs shadow-[2px_2px_0px_0px_#000]">
              TW
            </div>
            <div>
              <div className="text-[11px] font-black uppercase leading-none text-black">Teams Wrapped</div>
              <div className="text-[9px] font-bold text-[#5B5FC7]">2026 Annual Report</div>
            </div>
          </div>
          <div className="bg-[#FFE600] border-[2px] border-black px-2 py-0.5 rounded text-[10px] font-black">
            2026
          </div>
        </div>

        {/* User Identity Box */}
        <div className="bg-[#ECEEFE] border-[2px] border-black rounded-2xl p-2.5 mb-2.5 flex items-center justify-between">
          <div className="truncate pr-2">
            <div className="text-xs font-black text-black truncate">{stats.userName}</div>
            <div className="text-[10px] font-black uppercase text-[#5B5FC7]">{stats.persona.title}</div>
          </div>
          <div className="w-9 h-9 rounded-xl bg-white border-[2px] border-black flex items-center justify-center text-xl shrink-0 shadow-[2px_2px_0px_0px_#000]">
            {stats.persona.badgeEmoji}
          </div>
        </div>

        {/* High-Contrast 2x2 Grid */}
        <div className="grid grid-cols-2 gap-2 mb-2.5">
          {/* Total Hours */}
          <div className="bg-[#FFE600] border-[2px] border-black p-2 rounded-xl text-black shadow-[2px_2px_0px_0px_#000]">
            <div className="text-[9px] font-black uppercase text-black/70">Total Hours</div>
            <div className="text-base font-black leading-tight my-0.5">{stats.totalHours} <span className="text-[10px]">H</span></div>
            <div className="text-[9px] font-bold text-black/70">{stats.totalMeetings} calls</div>
          </div>

          {/* Work Bestie */}
          <div className="bg-[#00D2A0] border-[2px] border-black p-2 rounded-xl text-black shadow-[2px_2px_0px_0px_#000]">
            <div className="text-[9px] font-black uppercase text-black/70">#1 Bestie</div>
            <div className="text-xs font-black truncate my-0.5">{bestie.split(' ')[0]}</div>
            <div className="text-[9px] font-bold text-black/70">Top teammate</div>
          </div>

          {/* Busiest Day */}
          <div className="bg-[#FF4757] border-[2px] border-black p-2 rounded-xl text-white shadow-[2px_2px_0px_0px_#000]">
            <div className="text-[9px] font-black uppercase text-white/80">Peak Day</div>
            <div className="text-xs font-black truncate my-0.5">{stats.busiestDay.dayName}</div>
            <div className="text-[9px] font-bold text-white/80">{stats.busiestDay.hours}h total</div>
          </div>

          {/* Marathon */}
          <div className="bg-white border-[2px] border-black p-2 rounded-xl text-black shadow-[2px_2px_0px_0px_#000]">
            <div className="text-[9px] font-black uppercase text-gray-500">Marathon</div>
            <div className="text-xs font-black truncate my-0.5">{stats.longestMeeting.durationFormatted}</div>
            <div className="text-[9px] font-bold text-gray-500">{stats.longestMeeting.date}</div>
          </div>
        </div>

        {/* Footer Barcode */}
        <div className="flex items-center justify-between border-t-[2px] border-black pt-2 text-[8px] font-mono font-bold tracking-widest text-gray-600">
          <span>|||| | ||| || | ||||</span>
          <span>teams-wrapped • 2026</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full max-w-[325px] space-y-2">
        <button
          onClick={handleShare}
          className="w-full py-2.5 px-4 rounded-2xl bg-[#FFE600] hover:bg-[#F5DC00] text-black border-[3px] border-black shadow-[4px_4px_0px_0px_#000] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
        >
          {copied ? <Check className="w-4 h-4 stroke-[3]" /> : <Share2 className="w-4 h-4 stroke-[3]" />}
          <span>{copied ? 'Copied to Clipboard!' : 'Share / Copy Summary'}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={onReplay}
            className="flex-1 py-2 px-3 rounded-xl bg-white text-black border-[2px] border-black shadow-[2px_2px_0px_0px_#000] font-black text-xs uppercase flex items-center justify-center gap-1.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Replay</span>
          </button>

          {isDemo ? (
            <Link
              href="/api/auth/login?year=2026"
              className="flex-1 py-2 px-3 rounded-xl bg-[#5B5FC7] text-white border-[2px] border-black shadow-[2px_2px_0px_0px_#000] font-black text-xs uppercase flex items-center justify-center gap-1.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
            >
              <LogIn className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Connect</span>
            </Link>
          ) : (
            <Link
              href="/api/auth/logout"
              className="flex-1 py-2 px-3 rounded-xl bg-white text-black border-[2px] border-black shadow-[2px_2px_0px_0px_#000] font-black text-xs uppercase flex items-center justify-center gap-1.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
            >
              <span>Exit</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
