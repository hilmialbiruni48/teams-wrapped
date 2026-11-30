'use client';

import React, { useEffect, useRef, useState } from 'react';
import { WrappedStats } from '@/types';
import { animate, createScope, stagger } from 'animejs';
import confetti from 'canvas-confetti';
import { Share2, RotateCcw, Check, LogIn } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { TeamsWrappedCanvas } from '../TeamsWrappedCanvas';

interface SummarySlideProps {
  stats: WrappedStats;
  onReplay: () => void;
  isDemo?: boolean;
}

type CardThemeId = 'teams' | 'paper' | 'obsidian' | 'haka';

interface CardTheme {
  id: CardThemeId;
  swatch: string;
  label: string;
  cardBg: string;
  textPrimary: string;
  textMuted: string;
  barBg: string;
  barText: string;
  accentNum: string;
  dotColorA: string;
  dotColorB: string;
  invertLogo: boolean;
}

const CARD_THEMES: CardTheme[] = [
  {
    id: 'paper',
    swatch: '#F5F5F2',
    label: 'Paper',
    cardBg: 'bg-[#F5F5F2]',
    textPrimary: 'text-[#14151F]',
    textMuted: 'text-[#14151F]/60',
    barBg: 'bg-[#161724]',
    barText: 'text-[#F5F5F2]',
    accentNum: 'text-[#5B5FC7]',
    dotColorA: '#5B5FC7',
    dotColorB: '#E82538',
    invertLogo: false,
  },
  {
    id: 'teams',
    swatch: '#5B5FC7',
    label: 'Teams',
    cardBg: 'bg-[#5B5FC7]',
    textPrimary: 'text-white',
    textMuted: 'text-white/75',
    barBg: 'bg-[#161724]',
    barText: 'text-white',
    accentNum: 'text-[#F4CA16]',
    dotColorA: '#F4CA16',
    dotColorB: '#ECEEFB',
    invertLogo: true,
  },
  {
    id: 'obsidian',
    swatch: '#161724',
    label: 'Dark',
    cardBg: 'bg-[#161724]',
    textPrimary: 'text-white',
    textMuted: 'text-white/60',
    barBg: 'bg-[#F5F5F2]',
    barText: 'text-[#14151F]',
    accentNum: 'text-[#8E93F8]',
    dotColorA: '#5B5FC7',
    dotColorB: '#5BD400',
    invertLogo: true,
  },
  {
    id: 'haka',
    swatch: '#007F6B',
    label: 'HAKA',
    cardBg: 'bg-[#007F6B]',
    textPrimary: 'text-white',
    textMuted: 'text-white/75',
    barBg: 'bg-[#161724]',
    barText: 'text-white',
    accentNum: 'text-[#5BD400]',
    dotColorA: '#5BD400',
    dotColorB: '#161724',
    invertLogo: true,
  },
];

export const SummarySlide: React.FC<SummarySlideProps> = ({ stats, onReplay, isDemo = false }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [themeId, setThemeId] = useState<CardThemeId>('paper');
  const [displayMinutes, setDisplayMinutes] = useState(stats.totalMinutes);

  const activeTheme = CARD_THEMES.find((t) => t.id === themeId) || CARD_THEMES[0];
  const topList =
    stats.topCollaborators.length > 0
      ? stats.topCollaborators.slice(0, 5)
      : [
          { name: 'Sarah Jenkins', email: 'sarah@haka.com', meetingCount: 84, totalMinutes: 2520, avatarColor: '' },
          { name: 'Alex Rivera', email: 'alex@haka.com', meetingCount: 62, totalMinutes: 1920, avatarColor: '' },
          { name: 'David Chen', email: 'david@haka.com', meetingCount: 54, totalMinutes: 1620, avatarColor: '' },
          { name: 'Maya Patel', email: 'maya@haka.com', meetingCount: 41, totalMinutes: 1290, avatarColor: '' },
          { name: 'Budi Santoso', email: 'budi@haka.com', meetingCount: 35, totalMinutes: 1080, avatarColor: '' },
        ];
  const bestie = topList[0]?.name || 'Sarah Jenkins';

  useEffect(() => {
    try {
      confetti({
        particleCount: 68,
        spread: 72,
        origin: { y: 0.6 },
        colors: ['#5B5FC7', '#8E93F8', '#5BD400', '#007F6B', '#F4CA16', '#E82538'],
      });
    } catch {
      // ignore
    }

    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const counter = { val: 0 };
    const scope = createScope({ root }).add(() => {
      animate('.summary-card', {
        scale: [0.9, 1],
        translateY: [28, 0],
        opacity: [0, 1],
        duration: 820,
        ease: 'outExpo',
      });

      animate('.summary-row', {
        translateX: [-16, 0],
        opacity: [0, 1],
        duration: 560,
        delay: stagger(65, { start: 240 }),
        ease: 'outExpo',
      });

      animate('.summary-action', {
        translateY: [18, 0],
        opacity: [0, 1],
        duration: 650,
        delay: stagger(80, { start: 340 }),
        ease: 'outExpo',
      });

      animate(counter, {
        val: stats.totalMinutes,
        duration: 1200,
        delay: 160,
        ease: 'outExpo',
        onUpdate: () => {
          setDisplayMinutes(Math.round(counter.val));
        },
      });
    });

    return () => {
      scope.revert();
    };
  }, [stats.totalMinutes]);

  const handleShare = async () => {
    const text = `🎉 My ${stats.year} Teams Wrapped HAKA!\n\n👑 Persona: ${stats.persona.title} ${stats.persona.badgeEmoji}\n⏱️ Minutes in Calls: ${stats.totalMinutes.toLocaleString()} min (${stats.totalHours} hrs / ${stats.totalMeetings} meetings)\n👥 #1 Work Bestie: ${bestie}\n🔥 Busiest Day: ${stats.busiestDay.dayName}\n🏃 Longest Marathon: ${stats.longestMeeting.durationFormatted}`;

    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div
      ref={rootRef}
      className="flex flex-col items-center justify-between h-full px-5 pt-2 pb-5 relative select-none bg-[#333782] text-white overflow-hidden"
    >
      {/* Live Three.js WebGL Kinetic Microsoft Teams Iris + HAKA Teal Backdrop */}
      <TeamsWrappedCanvas mode="summary" />

      {/* Top Row: Spotify-style Poster Theme Color Switcher */}
      <div className="relative z-10 w-full max-w-[336px] flex items-center justify-between">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-white">
          Your {stats.year} Summary
        </span>
        <div className="flex items-center gap-1.5 bg-black/25 backdrop-blur-xs px-2.5 py-1 rounded-full">
          {CARD_THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setThemeId(t.id);
              }}
              title={t.label}
              aria-label={`Switch card theme to ${t.label}`}
              className={`w-4 h-4 rounded-full transition-transform ${
                themeId === t.id
                  ? 'scale-115 ring-2 ring-white ring-offset-1 ring-offset-[#333782]'
                  : 'opacity-80 hover:opacity-100'
              }`}
              style={{ backgroundColor: t.swatch }}
            />
          ))}
        </div>
      </div>

      {/* Shareable Spotify Wrapped x Microsoft Teams Summary Poster Card */}
      <div
        id="wrapped-summary-card"
        className={`summary-card relative z-10 w-full max-w-[336px] my-auto rounded-[24px] p-4 shadow-[0_24px_56px_rgba(10,11,26,0.45)] overflow-hidden transition-colors duration-300 ${activeTheme.cardBg} ${activeTheme.textPrimary}`}
      >
        {/* Op-Art Decorative Dots & Contour Line inside Summary Card */}
        <svg
          aria-hidden="true"
          viewBox="0 0 340 460"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          <circle cx="315" cy="24" r="62" fill="none" stroke={activeTheme.dotColorA} strokeWidth="9" strokeDasharray="12 10" opacity="0.28" />
          <circle cx="315" cy="24" r="40" fill="none" stroke={activeTheme.dotColorB} strokeWidth="6" opacity="0.2" />

          <circle cx="294" cy="340" r="9" fill={activeTheme.dotColorA} opacity="0.92" />
          <circle cx="294" cy="364" r="9" fill={activeTheme.dotColorB} opacity="0.88" />
          <circle cx="318" cy="352" r="9" fill={activeTheme.dotColorA} opacity="0.92" />
          <circle cx="318" cy="376" r="9" fill={activeTheme.dotColorB} opacity="0.88" />

          <path
            d="M -10 385 C 100 355, 220 405, 355 345"
            fill="none"
            stroke={activeTheme.dotColorB}
            strokeWidth="1"
            opacity="0.28"
          />
        </svg>

        {/* Card Header: HAKA Logo + Teams Wrapped HAKA */}
        <div className="relative z-10 flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Image
              src="/haka-logo.png"
              alt="HAKA Logo"
              width={1024}
              height={282}
              className={`h-4 w-auto object-contain ${activeTheme.invertLogo ? 'brightness-0 invert' : ''}`}
            />
            <span className={`text-[10px] font-extrabold uppercase tracking-wider ${activeTheme.textMuted}`}>
              Teams Wrapped HAKA
            </span>
          </div>
          <span className={`font-display text-xs px-2 py-0.5 rounded-full ${activeTheme.barBg} ${activeTheme.barText}`}>
            {stats.year}
          </span>
        </div>

        {/* Hero Minutes / Hours Block */}
        <div className="relative z-10 mb-3.5 pb-3 border-b border-current/12">
          <div className={`text-[10px] font-bold uppercase tracking-[0.14em] ${activeTheme.textMuted}`}>
            Minutes In Teams Meetings
          </div>
          <div className="flex items-baseline justify-between gap-2 mt-0.5">
            <div className={`font-display text-[40px] leading-none tracking-[-0.04em] tabular-nums ${activeTheme.accentNum}`}>
              {displayMinutes.toLocaleString()}
            </div>
            <div className="text-right">
              <div className="text-xs font-extrabold leading-tight">{stats.totalHours} hrs</div>
              <div className={`text-[10px] font-semibold ${activeTheme.textMuted}`}>
                {stats.totalMeetings} calls
              </div>
            </div>
          </div>
        </div>

        {/* Spotify Wrapped 2-Column Editorial Grid */}
        <div className="relative z-10 grid grid-cols-12 gap-3 mb-3.5">
          {/* Left: Top 5 Collaborators */}
          <div className="col-span-7">
            <div className={`text-[9px] font-extrabold uppercase tracking-[0.14em] mb-1.5 ${activeTheme.textMuted}`}>
              Top Besties
            </div>
            <div className="space-y-1">
              {topList.map((c, idx) => (
                <div key={c.email || `${c.name}-${idx}`} className="summary-row flex items-center gap-1.5">
                  <span className={`text-[10px] font-extrabold w-2.5 shrink-0 tabular-nums ${activeTheme.textMuted}`}>
                    {idx + 1}
                  </span>
                  <span
                    className={`inline-block px-1.5 py-0.5 text-[11px] font-extrabold leading-tight truncate max-w-[145px] ${activeTheme.barBg} ${activeTheme.barText}`}
                  >
                    {c.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Persona, Peak Day & Marathon */}
          <div className="col-span-5 flex flex-col justify-between space-y-2">
            <div>
              <div className={`text-[9px] font-extrabold uppercase tracking-[0.14em] ${activeTheme.textMuted}`}>
                Persona
              </div>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-sm leading-none">{stats.persona.badgeEmoji}</span>
                <span className="text-[11px] font-extrabold leading-tight line-clamp-2">
                  {stats.persona.title}
                </span>
              </div>
            </div>

            <div>
              <div className={`text-[9px] font-extrabold uppercase tracking-[0.14em] ${activeTheme.textMuted}`}>
                Peak Day
              </div>
              <div className="text-xs font-extrabold leading-tight mt-0.5">
                {stats.busiestDay.dayName}
              </div>
              <div className={`text-[10px] font-semibold ${activeTheme.textMuted}`}>
                {stats.busiestDay.hours}h total
              </div>
            </div>

            <div>
              <div className={`text-[9px] font-extrabold uppercase tracking-[0.14em] ${activeTheme.textMuted}`}>
                Marathon
              </div>
              <div className="text-xs font-extrabold leading-tight mt-0.5">
                {stats.longestMeeting.durationFormatted}
              </div>
            </div>
          </div>
        </div>

        {/* Card Footer */}
        <div className="relative z-10 flex items-center justify-between pt-2.5 border-t border-current/12 text-[10px]">
          <span className="font-extrabold truncate max-w-[165px]">{stats.userName}</span>
          <span className={`font-bold uppercase tracking-wider ${activeTheme.textMuted}`}>
            #TeamsWrappedHAKA
          </span>
        </div>
      </div>

      {/* Bottom Spotify Pill Actions */}
      <div className="relative z-10 w-full max-w-[336px] space-y-2">
        <button
          onClick={handleShare}
          className="summary-action w-full py-3 px-5 rounded-full bg-white hover:bg-[#ECEEFB] text-[#14151F] font-extrabold text-xs tracking-wide shadow-xl flex items-center justify-center gap-2 transition-colors"
        >
          {copied ? <Check className="w-4 h-4 text-[#007F6B]" /> : <Share2 className="w-4 h-4 text-[#5B5FC7]" />}
          <span>{copied ? 'Copied to clipboard!' : 'Share this story'}</span>
        </button>

        <div className="summary-action flex items-center gap-2">
          <button
            onClick={onReplay}
            className="flex-1 py-2.5 px-4 rounded-full bg-[#161724]/85 hover:bg-[#161724] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay</span>
          </button>

          {isDemo ? (
            <Link
              href="/api/auth/login?year=2026"
              className="flex-1 py-2.5 px-4 rounded-full bg-[#007F6B] hover:bg-[#006958] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Connect Teams</span>
            </Link>
          ) : (
            <Link
              href="/api/auth/logout"
              className="flex-1 py-2.5 px-4 rounded-full bg-[#161724]/85 hover:bg-[#161724] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
            >
              <span>Exit</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
