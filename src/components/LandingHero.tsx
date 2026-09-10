'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, ShieldCheck, Play, ArrowRight, Calendar, Video } from 'lucide-react';
import { SecurityGuideModal } from './SecurityGuideModal';

export const LandingHero: React.FC = () => {
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#ECEEFE] text-black flex flex-col items-center justify-between px-4 py-8 md:py-14 select-none">
      {/* Top Navbar */}
      <header className="w-full max-w-5xl flex items-center justify-between z-10 px-2 mb-10">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#5B5FC7] border-[3px] border-black shadow-[3px_3px_0px_0px_#000] flex items-center justify-center">
            <span className="text-xl font-black text-white tracking-tighter">T</span>
          </div>
          <div>
            <span className="font-black text-lg tracking-tight uppercase block leading-none text-black">
              Teams Wrapped
            </span>
            <span className="text-[10px] text-[#5B5FC7] font-black uppercase tracking-wider">
              2026 In Review
            </span>
          </div>
        </div>

        <button
          onClick={() => setIsGuideOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border-[2.5px] border-black shadow-[3px_3px_0px_0px_#000] text-xs font-black uppercase text-black hover:bg-[#FFE600] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
        >
          <ShieldCheck className="w-4 h-4 text-[#5B5FC7] stroke-[3]" />
          <span>Security Guide</span>
        </button>
      </header>

      {/* Main Hero Content */}
      <main className="w-full max-w-4xl flex flex-col items-center text-center z-10 my-auto">
        {/* Top Tag Sticker */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFE600] border-[2.5px] border-black shadow-[3px_3px_0px_0px_#000] text-xs font-black uppercase text-black mb-5 transform -rotate-1">
          <Sparkles className="w-4 h-4" />
          <span>Spotify Wrapped Style for Microsoft Teams</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-black mb-5 max-w-3xl leading-[1.02] uppercase">
          Unwrap Your Year In{' '}
          <span className="inline-block bg-[#5B5FC7] text-white px-4 py-1 rounded-2xl border-[3.5px] border-black shadow-[5px_5px_0px_0px_#000] transform rotate-1 mt-1">
            Teams Calls.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base font-bold text-gray-800 max-w-xl mb-8 leading-relaxed">
          Berapa ratus jam kamu habiskan di meeting tahun 2026? Siapa rekan kerja yang paling sering satu room? Temukan persona dan statistik meeting-mu tahun ini.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-md mb-10">
          {/* Real Connect Button */}
          <Link
            href="/api/auth/login?year=2026"
            className="w-full sm:flex-1 py-4 px-6 rounded-2xl bg-[#5B5FC7] hover:bg-[#4E52B5] text-white font-black text-sm uppercase tracking-wider border-[3.5px] border-black shadow-[5px_5px_0px_0px_#000000] flex items-center justify-center gap-2 active:translate-x-1 active:translate-y-1 active:shadow-none transition-all group"
          >
            <Calendar className="w-4 h-4 stroke-[2.5]" />
            <span>Connect Teams (2026)</span>
            <ArrowRight className="w-4 h-4 stroke-[3] group-hover:translate-x-1 transition-transform" />
          </Link>

          {/* Interactive Demo Button */}
          <Link
            href="/wrapped?source=demo&year=2026"
            className="w-full sm:flex-1 py-4 px-6 rounded-2xl bg-white hover:bg-gray-50 text-black font-black text-sm uppercase tracking-wider border-[3.5px] border-black shadow-[5px_5px_0px_0px_#000000] flex items-center justify-center gap-2 active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
          >
            <Play className="w-4 h-4 fill-black stroke-[2]" />
            <span>Try Demo 2026</span>
          </Link>
        </div>

        {/* Neo-Brutalist Feature Tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-3xl mb-10 text-left">
          {/* Tile 1 */}
          <div className="p-3.5 rounded-2xl bg-[#FFE600] border-[3px] border-black shadow-[4px_4px_0px_0px_#000] text-black">
            <div className="text-2xl mb-1">🧟‍♂️</div>
            <div className="text-xs font-black uppercase">Meeting Persona</div>
            <div className="text-[10px] font-bold text-black/70">Identitas kerjamu</div>
          </div>

          {/* Tile 2 */}
          <div className="p-3.5 rounded-2xl bg-[#00D2A0] border-[3px] border-black shadow-[4px_4px_0px_0px_#000] text-black">
            <div className="text-2xl mb-1">👑</div>
            <div className="text-xs font-black uppercase">Work Bestie</div>
            <div className="text-[10px] font-bold text-black/70">Rekan kerja teratas</div>
          </div>

          {/* Tile 3 */}
          <div className="p-3.5 rounded-2xl bg-[#FF4757] border-[3px] border-black shadow-[4px_4px_0px_0px_#000] text-white">
            <div className="text-2xl mb-1">🔥</div>
            <div className="text-xs font-black uppercase">Busiest Days</div>
            <div className="text-[10px] font-bold text-white/80">Rhythm mingguan</div>
          </div>

          {/* Tile 4 */}
          <div className="p-3.5 rounded-2xl bg-[#8B95F6] border-[3px] border-black shadow-[4px_4px_0px_0px_#000] text-black">
            <div className="text-2xl mb-1">☕</div>
            <div className="text-xs font-black uppercase">Coffee Survival</div>
            <div className="text-[10px] font-bold text-black/70">Statistik seru</div>
          </div>
        </div>

        {/* Security Trust Banner */}
        <div className="w-full max-w-xl p-3.5 rounded-2xl bg-white border-[3px] border-black shadow-[4px_4px_0px_0px_#000] flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs text-black">
          <div className="flex items-center gap-2 font-black">
            <ShieldCheck className="w-5 h-5 text-[#5B5FC7] stroke-[3] shrink-0" />
            <span>100% Aman: Hak Akses Read-Only &amp; Tanpa Database</span>
          </div>
          <button
            onClick={() => setIsGuideOpen(true)}
            className="text-xs font-black text-[#5B5FC7] underline shrink-0 hover:text-black"
          >
            Pelajari Keamanan &rarr;
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-5xl flex flex-col sm:flex-row items-center justify-between text-xs font-black text-gray-700 pt-6 border-t-[2px] border-black/20 z-10 gap-2 uppercase tracking-wide">
        <div>
          Teams Wrapped 2026 • Neo-Brutalist Edition
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setIsGuideOpen(true)} className="hover:underline">
            Arsitektur Keamanan
          </button>
          <span>•</span>
          <a
            href="https://learn.microsoft.com/en-us/graph/api/resources/calendar"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Microsoft Graph API
          </a>
        </div>
      </footer>

      {/* Security Guide Modal */}
      <SecurityGuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
    </div>
  );
};
