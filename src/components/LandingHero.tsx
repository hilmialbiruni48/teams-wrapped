'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, ShieldCheck, Play, ArrowRight, Lock, Calendar, Users, Coffee, HelpCircle, Layers } from 'lucide-react';
import { SecurityGuideModal } from './SecurityGuideModal';

export const LandingHero: React.FC = () => {
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState<number>(2025);

  return (
    <div className="relative min-h-screen bg-[#0A0912] text-white flex flex-col items-center justify-between px-4 py-8 md:py-16 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-[#5B5FC7]/25 via-[#464775]/10 to-transparent blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-20 right-0 w-[500px] h-[500px] bg-fuchsia-600/10 blur-[140px] pointer-events-none" />

      {/* Top Navbar */}
      <header className="w-full max-w-5xl flex items-center justify-between z-10 px-2 mb-12">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-[#464775] via-[#5B5FC7] to-[#7F85F5] flex items-center justify-center shadow-lg shadow-[#5B5FC7]/30 border border-white/20">
            <span className="text-sm font-black tracking-tighter">TW</span>
          </div>
          <div>
            <span className="font-extrabold text-base tracking-tight text-white block leading-none">
              Teams Wrapped
            </span>
            <span className="text-[10px] text-[#A6ACF8] font-medium tracking-wide">
              Microsoft 365 Review
            </span>
          </div>
        </div>

        <button
          onClick={() => setIsGuideOpen(true)}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-gray-300 hover:text-white transition-all"
        >
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Security & Setup Guide</span>
        </button>
      </header>

      {/* Main Hero Content */}
      <main className="w-full max-w-4xl flex flex-col items-center text-center z-10 my-auto">
        {/* Top Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#5B5FC7]/20 border border-[#7F85F5]/30 text-xs font-bold text-[#C5C8FA] mb-6 shadow-inner animate-pop-in">
          <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
          <span>Spotify Wrapped for Microsoft Teams</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white mb-6 max-w-3xl leading-[1.1] animate-pop-in">
          Unwrap Your Year in{' '}
          <span className="bg-gradient-to-r from-[#8B8FF8] via-[#C084FC] to-[#F472B6] bg-clip-text text-transparent">
            Teams Meetings
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-gray-300 max-w-xl mb-10 leading-relaxed animate-slide-up">
          Berapa ratus jam kamu habiskan di meeting? Siapa rekan kerja yang paling sering satu room? Temukan persona dan statistik meeting-mu tahun ini.
        </p>

        {/* Year Selector */}
        <div className="flex items-center justify-center gap-2 mb-6 p-1 rounded-2xl bg-white/5 border border-white/10 animate-slide-up">
          <span className="text-xs font-semibold text-gray-400 pl-3 pr-1">Pilih Tahun:</span>
          {[2024, 2025, 2026].map((y) => (
            <button
              key={y}
              onClick={() => setSelectedYear(y)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedYear === y
                  ? 'bg-gradient-to-r from-[#5B5FC7] to-[#7F85F5] text-white shadow-md shadow-[#5B5FC7]/40'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {y}
            </button>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-md mb-12 animate-slide-up">
          {/* Real Connect Button */}
          <Link
            href={`/api/auth/login?year=${selectedYear}`}
            className="w-full sm:flex-1 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#5B5FC7] via-[#686CDA] to-[#7F85F5] hover:from-[#6B70E8] hover:to-[#9296F8] text-white font-bold text-sm shadow-xl shadow-[#5B5FC7]/40 flex items-center justify-center gap-2 active:scale-95 transition-all group"
          >
            <Calendar className="w-4 h-4 text-white/90" />
            <span>Connect Teams ({selectedYear})</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>

          {/* Interactive Demo Button */}
          <Link
            href={`/wrapped?source=demo&year=${selectedYear}`}
            className="w-full sm:flex-1 py-3.5 px-6 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm border border-white/15 flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Try Demo ({selectedYear})</span>
          </Link>
        </div>

        {/* Floating Feature Badges Preview */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-3xl mb-12 text-left">
          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center text-lg shrink-0">
              🧟‍♂️
            </div>
            <div>
              <div className="text-xs font-bold text-white">Meeting Personas</div>
              <div className="text-[10px] text-gray-400">Discover your work style</div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-pink-500/20 text-pink-300 flex items-center justify-center text-lg shrink-0">
              👑
            </div>
            <div>
              <div className="text-xs font-bold text-white">Your Work Bestie</div>
              <div className="text-[10px] text-gray-400">Top collaborator rank</div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center text-lg shrink-0">
              🔥
            </div>
            <div>
              <div className="text-xs font-bold text-white">Busiest Days</div>
              <div className="text-[10px] text-gray-400">Weekly rhythm charts</div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center text-lg shrink-0">
              ☕
            </div>
            <div>
              <div className="text-xs font-bold text-white">Coffee Required</div>
              <div className="text-[10px] text-gray-400">Quirky survival stats</div>
            </div>
          </div>
        </div>

        {/* Security Trust Strip */}
        <div className="w-full max-w-2xl p-4 rounded-3xl bg-gradient-to-r from-emerald-950/30 via-slate-900/60 to-purple-950/30 border border-emerald-500/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5 text-emerald-300">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <span className="font-semibold text-left">
              100% Aman: Hak Akses Terbatas (Read-Only Kalender) &amp; Tanpa Database Eksternal
            </span>
          </div>
          <button
            onClick={() => setIsGuideOpen(true)}
            className="text-xs text-gray-300 hover:text-white underline font-semibold shrink-0"
          >
            Pelajari Selengkapnya
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-5xl flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 pt-8 border-t border-white/5 z-10 gap-3">
        <div>
          Teams Wrapped • Built with Next.js App Router (Serverless Ready)
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => setIsGuideOpen(true)} className="hover:text-gray-300">
            Arsitektur Keamanan
          </button>
          <span>•</span>
          <a
            href="https://learn.microsoft.com/en-us/graph/api/resources/calendar"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300"
          >
            Microsoft Graph Docs
          </a>
        </div>
      </footer>

      {/* Security Guide Modal */}
      <SecurityGuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
    </div>
  );
};
