'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { animate, createScope, stagger } from 'animejs';
import { Play, ArrowRight, Calendar } from 'lucide-react';
import { TeamsWrappedCanvas } from './TeamsWrappedCanvas';

export const LandingHero: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const scope = createScope({ root }).add(() => {
      animate('.hero-stagger', {
        translateY: [28, 0],
        opacity: [0, 1],
        duration: 800,
        delay: stagger(90, { start: 80 }),
        ease: 'outExpo',
      });

      animate('.preview-card', {
        translateY: [36, 0],
        scale: [0.94, 1],
        opacity: [0, 1],
        duration: 850,
        delay: stagger(110, { start: 260 }),
        ease: 'outExpo',
      });

      animate('.card-float-a', {
        translateY: [-4, 4],
        duration: 3200,
        direction: 'alternate',
        loop: true,
        ease: 'inOutSine',
      });

      animate('.card-float-b', {
        translateY: [4, -4],
        duration: 3600,
        direction: 'alternate',
        loop: true,
        ease: 'inOutSine',
      });
    });

    return () => {
      scope.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen bg-[#F5F5F2] text-[#14151F] flex flex-col justify-between px-5 sm:px-8 lg:px-12 py-6 md:py-8 select-none overflow-hidden"
    >
      {/* Real-time Three.js WebGL Kinetic Op-Art Backdrop (Microsoft Teams Iris & Editorial Paper) */}
      <TeamsWrappedCanvas mode="landing" />

      {/* Top Navbar */}
      <header className="w-full max-w-6xl mx-auto flex items-center justify-between z-10 hero-stagger">
        <div className="flex items-center gap-3 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full ring-1 ring-[#5B5FC7]/20 shadow-xs">
          <Image
            src="/haka-logo.png"
            alt="HAKA Logo"
            width={1024}
            height={282}
            priority
            className="h-5 sm:h-6 w-auto object-contain"
          />
          <span className="h-4 w-px bg-[#14151F]/15" />
          <span className="font-extrabold text-xs sm:text-sm tracking-tight text-[#14151F]">
            Teams Wrapped HAKA
          </span>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161724] text-white text-[11px] font-bold tracking-wide">
          <span className="w-2 h-2 rounded-full bg-[#5B5FC7]" />
          <span>MICROSOFT TEAMS • 2026</span>
        </div>
      </header>

      {/* Main Asymmetric Editorial Split */}
      <main className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center z-10 my-auto py-8 lg:py-4">
        {/* Left Column: Editorial Headline & Actions */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <div className="hero-stagger inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECEEFB] text-[#3B3F9E] ring-1 ring-[#5B5FC7]/25 text-xs font-extrabold tracking-tight mb-5">
            <span className="px-2 py-0.5 rounded-full bg-[#5B5FC7] text-white text-[10px] font-extrabold uppercase">
              2026
            </span>
            <span>Teams Wrapped HAKA • Annual Story</span>
          </div>

          <h1 className="hero-stagger font-display text-[44px] sm:text-6xl xl:text-[72px] tracking-[-0.03em] text-[#14151F] leading-[0.96] mb-5">
            Unwrap Your Year
            <br />
            In{' '}
            <span className="inline-block bg-[#5B5FC7] text-white px-4 py-1 mt-1.5">
              Teams Calls.
            </span>
          </h1>

          <p className="hero-stagger text-sm sm:text-base font-medium text-[#3F4152] max-w-lg mb-8 leading-relaxed">
            Kamu meeting di Teams selama setahun, tapi coba bayangkan berapa ribu menit yang sudah kamu habiskan di 2026? Siapa rekan kerja yang paling sering satu room? Lihat persona, ritme mingguan, dan summary story disini!
          </p>

          {/* Crisp Pill CTAs */}
          <div className="hero-stagger flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <Link
              href="/api/auth/login?year=2026"
              className="py-3.5 px-7 rounded-full bg-[#5B5FC7] hover:bg-[#464EB8] text-white font-bold text-sm tracking-tight shadow-lg shadow-[#5B5FC7]/25 flex items-center justify-center gap-2.5 transition-all duration-200 group"
            >
              <Calendar className="w-4 h-4" />
              <span>Connect Microsoft Teams</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              href="/wrapped?source=demo&year=2026"
              className="py-3.5 px-7 rounded-full bg-[#161724] hover:bg-[#007F6B] text-white font-bold text-sm tracking-tight shadow-md flex items-center justify-center gap-2 transition-all duration-200"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Try Demo 2026</span>
            </Link>
          </div>

          {/* Editorial Metrics Line (Clean Typography, Zero Card Bloat) */}
          <div className="hero-stagger mt-9 pt-6 border-t border-[#14151F]/10 grid grid-cols-3 gap-6 w-full max-w-md">
            <div>
              <div className="font-display text-xl sm:text-2xl text-[#5B5FC7] leading-none">8</div>
              <div className="text-[11px] font-semibold text-[#55576B] mt-1">Story Slides</div>
            </div>
            <div>
              <div className="font-display text-xl sm:text-2xl text-[#14151F] leading-none">Top 5</div>
              <div className="text-[11px] font-semibold text-[#55576B] mt-1">Work Besties</div>
            </div>
            <div>
              <div className="font-display text-xl sm:text-2xl text-[#007F6B] leading-none">4</div>
              <div className="text-[11px] font-semibold text-[#55576B] mt-1">Poster Themes</div>
            </div>
          </div>
        </div>

        {/* Right Column: Live Animated Spotify Wrapped x Microsoft Teams 2x2 Story Deck */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-3.5 w-full max-w-md mx-auto lg:max-w-none">
          {/* Preview Card 1: Op-Art 26 Cover */}
          <Link
            href="/wrapped?source=demo&year=2026"
            className="preview-card card-float-a group relative h-48 sm:h-52 rounded-2xl bg-[#F5F5F2] ring-1 ring-[#14151F]/12 shadow-lg overflow-hidden p-4 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="absolute inset-0 w-full h-full opacity-[0.14]"
            >
              <circle cx="60" cy="60" r="54" fill="none" stroke="#161724" strokeWidth="10" strokeDasharray="10 10" />
              <circle cx="60" cy="60" r="35" fill="none" stroke="#5B5FC7" strokeWidth="10" strokeDasharray="8 8" />
            </svg>
            <div className="relative z-10 flex items-center justify-between">
              <Image src="/haka-logo.png" alt="HAKA" width={1024} height={282} className="h-3.5 w-auto object-contain" />
              <span className="text-[10px] font-bold text-[#5B5FC7]">01</span>
            </div>
            <div className="relative z-10 font-display text-[56px] text-[#E82538] leading-none tracking-tighter">
              26
            </div>
            <div className="relative z-10">
              <div className="text-[11px] font-extrabold text-[#14151F] uppercase tracking-wide">
                Teams Wrapped HAKA
              </div>
              <div className="text-[10px] font-medium text-[#55576B]">Cover op-art 2026</div>
            </div>
          </Link>

          {/* Preview Card 2: Teams Obsidian Minutes Card */}
          <Link
            href="/wrapped?source=demo&year=2026"
            className="preview-card card-float-b group relative h-48 sm:h-52 rounded-2xl bg-[#161724] text-white shadow-xl overflow-hidden p-4 flex flex-col justify-between lg:mt-5 transition-transform duration-300 hover:-translate-y-1"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 160 160"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
            >
              <path d="M-10 34 Q 60 6, 145 46" fill="none" stroke="#8E93F8" strokeWidth="1.2" />
              <path d="M-10 54 Q 75 20, 165 66" fill="none" stroke="#FFFFFF" strokeWidth="0.9" />
              <path d="M108 160 L160 116 M122 160 L160 128 M136 160 L160 140" stroke="#F5F5F2" strokeWidth="4" />
            </svg>
            <div className="relative z-10 flex items-center justify-between text-[10px] font-bold text-white/55">
              <span>MINUTES IN CALLS</span>
              <span>02</span>
            </div>
            <div className="relative z-10">
              <div className="font-display text-3xl sm:text-[34px] text-[#8E93F8] tracking-tight leading-none">
                24,840
              </div>
              <div className="text-[10px] text-white/75 mt-1.5 font-medium leading-snug">
                Menit di Teams call tahun ini
              </div>
            </div>
            <div className="relative z-10">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-white text-[#14151F] text-[9px] font-extrabold">
                Count-up Story
              </span>
            </div>
          </Link>

          {/* Preview Card 3: Stacked Black-Bar Top Besties */}
          <Link
            href="/wrapped?source=demo&year=2026"
            className="preview-card card-float-b group relative h-48 sm:h-52 rounded-2xl bg-white ring-1 ring-[#14151F]/10 shadow-lg overflow-hidden p-4 flex flex-col justify-between lg:-mt-5 transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="pointer-events-none absolute right-2.5 bottom-3 flex flex-col gap-1">
              <span className="w-3.5 h-3.5 rounded-full bg-[#5B5FC7]" />
              <span className="w-3.5 h-3.5 rounded-full bg-[#161724]" />
              <span className="w-3.5 h-3.5 rounded-full bg-[#E82538]" />
            </div>
            <div className="relative z-10 flex items-center justify-between text-[10px] font-extrabold text-[#14151F]">
              <span>Top Besties</span>
              <span className="text-[#5B5FC7]">03</span>
            </div>
            <div className="relative z-10 space-y-1.5 pr-6">
              {['Work Bestie', 'Weekly Peak', 'Longest Call'].map((label, i) => (
                <div key={label} className="flex items-center gap-1.5">
                  <span className="text-[10px] font-extrabold text-[#5B5FC7] w-2.5">{i + 1}</span>
                  <span className="inline-block bg-[#161724] text-white text-[11px] font-extrabold px-2 py-0.5 leading-tight tracking-tight">
                    {label}
                  </span>
                </div>
              ))}
            </div>
            <div className="relative z-10 text-[10px] font-semibold text-[#55576B]">
              Stacked Spotify bars
            </div>
          </Link>

          {/* Preview Card 4: Teams Iris Summary Card Preview */}
          <Link
            href="/wrapped?source=demo&year=2026"
            className="preview-card card-float-a group relative h-48 sm:h-52 rounded-2xl bg-[#5B5FC7] text-white shadow-xl overflow-hidden p-4 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="pointer-events-none absolute -top-6 -right-6 w-28 h-28"
            >
              <circle cx="60" cy="60" r="46" fill="none" stroke="#F4CA16" strokeWidth="6" />
              <circle cx="60" cy="60" r="34" fill="none" stroke="#F5F5F2" strokeWidth="5" />
              <circle cx="60" cy="60" r="22" fill="none" stroke="#161724" strokeWidth="5" />
            </svg>
            <div className="relative z-10 flex items-center justify-between text-[10px] font-bold text-white/75">
              <span>SUMMARY POSTER</span>
              <span>04</span>
            </div>
            <div className="relative z-10">
              <div className="inline-block px-2 py-0.5 bg-[#161724] text-[#5BD400] text-[10px] font-extrabold mb-1.5">
                SHAREABLE CARD
              </div>
              <div className="font-display text-xl text-white leading-tight">
                Your 2026 Poster
              </div>
            </div>
            <div className="relative z-10 flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#F5F5F2] ring-1 ring-white/40" />
              <span className="w-3 h-3 rounded-full bg-[#161724] ring-1 ring-white/40" />
              <span className="w-3 h-3 rounded-full bg-[#8E93F8] ring-1 ring-white/40" />
              <span className="w-3 h-3 rounded-full bg-[#007F6B] ring-1 ring-white/40" />
            </div>
          </Link>
        </div>
      </main>

      {/* Clean Footer */}
      <footer className="w-full max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs font-semibold text-[#55576B] pt-4 border-t border-[#14151F]/10 z-10 gap-2">
        <div className="flex items-center gap-2">
          <Image
            src="/haka-logo.png"
            alt="HAKA Logo"
            width={1024}
            height={282}
            className="h-4 w-auto object-contain"
          />
          <span className="font-bold text-[#14151F]">Teams Wrapped HAKA</span>
        </div>

        <div className="flex items-center gap-3">
          <span>Created by Biru 🔵</span>
          <span className="text-[#14151F]/25">•</span>
          <a
            href="https://learn.microsoft.com/en-us/graph/api/resources/calendar"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#5B5FC7] transition-colors"
          >
            Microsoft Graph API
          </a>
        </div>
      </footer>
    </div>
  );
};
