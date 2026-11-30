'use client';

import React, { useEffect, useRef, useState } from 'react';
import { WrappedStats } from '@/types';
import { animate, createScope, stagger } from 'animejs';
import confetti from 'canvas-confetti';
import { Share2, RotateCcw, Check, LogIn, Download, ExternalLink } from 'lucide-react';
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
  // Hex equivalents for 1080x1920 Story PNG export
  hexBg: string;
  hexText: string;
  hexMuted: string;
  hexBarBg: string;
  hexBarText: string;
  hexAccent: string;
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
    hexBg: '#F5F5F2',
    hexText: '#14151F',
    hexMuted: 'rgba(20,21,31,0.6)',
    hexBarBg: '#161724',
    hexBarText: '#F5F5F2',
    hexAccent: '#5B5FC7',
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
    hexBg: '#5B5FC7',
    hexText: '#FFFFFF',
    hexMuted: 'rgba(255,255,255,0.75)',
    hexBarBg: '#161724',
    hexBarText: '#FFFFFF',
    hexAccent: '#F4CA16',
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
    hexBg: '#161724',
    hexText: '#FFFFFF',
    hexMuted: 'rgba(255,255,255,0.6)',
    hexBarBg: '#F5F5F2',
    hexBarText: '#14151F',
    hexAccent: '#8E93F8',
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
    hexBg: '#007F6B',
    hexText: '#FFFFFF',
    hexMuted: 'rgba(255,255,255,0.75)',
    hexBarBg: '#161724',
    hexBarText: '#FFFFFF',
    hexAccent: '#5BD400',
  },
];

// Draws a 1080x1920 (9:16) social-story-ready PNG directly via Canvas 2D (no external capture dependency)
async function buildStoryPngBlob(
  stats: WrappedStats,
  topList: WrappedStats['topCollaborators'],
  theme: CardTheme
): Promise<Blob> {
  const W = 1080;
  const H = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');

  // Outer Teams Indigo -> Iris gradient backdrop
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, '#2A2D6E');
  bgGrad.addColorStop(0.55, '#5B5FC7');
  bgGrad.addColorStop(1, '#007F6B');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle op-art outer circles
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 22;
  ctx.setLineDash([36, 26]);
  ctx.beginPath();
  ctx.arc(980, 140, 260, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(100, 1780, 280, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Centered Summary Poster Card
  const cx = 86;
  const cy = 280;
  const cw = W - cx * 2;
  const ch = 1320;
  const radius = 56;

  ctx.save();
  ctx.shadowColor = 'rgba(10,11,26,0.45)';
  ctx.shadowBlur = 64;
  ctx.shadowOffsetY = 28;
  ctx.fillStyle = theme.hexBg;
  ctx.beginPath();
  ctx.roundRect(cx, cy, cw, ch, radius);
  ctx.fill();
  ctx.restore();

  // Clip inside card for decorative dots & ring
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(cx, cy, cw, ch, radius);
  ctx.clip();

  ctx.strokeStyle = theme.dotColorA;
  ctx.globalAlpha = 0.24;
  ctx.lineWidth = 24;
  ctx.setLineDash([30, 24]);
  ctx.beginPath();
  ctx.arc(cx + cw - 55, cy + 55, 160, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Spotify Wrapped cascading dots
  ctx.globalAlpha = 0.9;
  const dotPoints: Array<[number, number, string]> = [
    [cx + cw - 125, cy + ch - 260, theme.dotColorA],
    [cx + cw - 125, cy + ch - 196, theme.dotColorB],
    [cx + cw - 62, cy + ch - 228, theme.dotColorA],
    [cx + cw - 62, cy + ch - 164, theme.dotColorB],
  ];
  dotPoints.forEach(([dx, dy, color]) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(dx, dy, 24, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  const pad = 64;
  const x0 = cx + pad;
  let y = cy + 72;

  // Header: HAKA Logo + Teams Wrapped HAKA + Year badge
  try {
    const logo = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new window.Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = '/haka-logo.png';
    });
    const logoH = 42;
    const logoW = Math.round((logo.width / logo.height) * logoH);
    ctx.save();
    if (theme.invertLogo) ctx.filter = 'brightness(0) invert(1)';
    ctx.drawImage(logo, x0, y, logoW, logoH);
    ctx.restore();

    ctx.fillStyle = theme.hexMuted;
    ctx.font = '800 24px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('TEAMS WRAPPED HAKA', x0 + logoW + 20, y + 30);
  } catch {
    ctx.fillStyle = theme.hexText;
    ctx.font = '800 28px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('TEAMS WRAPPED HAKA', x0, y + 30);
  }

  // Year pill
  ctx.fillStyle = theme.hexBarBg;
  ctx.beginPath();
  ctx.roundRect(cx + cw - pad - 126, y - 4, 126, 50, 25);
  ctx.fill();
  ctx.fillStyle = theme.hexBarText;
  ctx.font = '900 26px "Archivo Black", "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(String(stats.year), cx + cw - pad - 63, y + 30);
  ctx.textAlign = 'left';

  // Hero Minutes Block
  y += 126;
  ctx.fillStyle = theme.hexMuted;
  ctx.font = '700 24px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('MINUTES IN TEAMS MEETINGS', x0, y);

  y += 112;
  ctx.fillStyle = theme.hexAccent;
  ctx.font = '900 112px "Archivo Black", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(stats.totalMinutes.toLocaleString(), x0, y);

  ctx.textAlign = 'right';
  ctx.fillStyle = theme.hexText;
  ctx.font = '800 34px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`${stats.totalHours} hrs`, cx + cw - pad, y - 36);
  ctx.fillStyle = theme.hexMuted;
  ctx.font = '600 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`${stats.totalMeetings} calls`, cx + cw - pad, y);
  ctx.textAlign = 'left';

  // Divider
  y += 48;
  ctx.fillStyle = theme.hexMuted;
  ctx.globalAlpha = 0.25;
  ctx.fillRect(x0, y, cw - pad * 2, 2);
  ctx.globalAlpha = 1;

  // 2-Column Editorial Section: Top 5 Besties + Highlights
  y += 66;
  const colRightX = x0 + 470;

  ctx.fillStyle = theme.hexMuted;
  ctx.font = '800 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('TOP BESTIES', x0, y);
  ctx.fillText('PERSONA', colRightX, y);

  // Left: Stacked bars 1..5
  let rowY = y + 26;
  topList.forEach((collab, idx) => {
    ctx.fillStyle = theme.hexMuted;
    ctx.font = '800 26px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(String(idx + 1), x0, rowY + 42);

    const name = collab.name.length > 18 ? `${collab.name.slice(0, 17)}…` : collab.name;
    ctx.font = '800 30px "Plus Jakarta Sans", system-ui, sans-serif';
    const textW = Math.min(ctx.measureText(name).width + 32, 395);

    ctx.fillStyle = theme.hexBarBg;
    ctx.fillRect(x0 + 34, rowY, textW, 56);
    ctx.fillStyle = theme.hexBarText;
    ctx.fillText(name, x0 + 50, rowY + 39);
    rowY += 74;
  });

  // Right: Persona, Peak Day, Marathon
  let rY = y + 48;
  ctx.fillStyle = theme.hexText;
  ctx.font = '800 32px "Plus Jakarta Sans", system-ui, sans-serif';
  const personaWords = `${stats.persona.badgeEmoji} ${stats.persona.title}`.split(' ');
  let line = '';
  for (const w of personaWords) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > 300 && line) {
      ctx.fillText(line, colRightX, rY);
      rY += 40;
      line = w;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, colRightX, rY);

  rY += 90;
  ctx.fillStyle = theme.hexMuted;
  ctx.font = '800 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('PEAK DAY', colRightX, rY);
  rY += 42;
  ctx.fillStyle = theme.hexText;
  ctx.font = '800 34px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(stats.busiestDay.dayName, colRightX, rY);
  rY += 32;
  ctx.fillStyle = theme.hexMuted;
  ctx.font = '600 24px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`${stats.busiestDay.hours}h total`, colRightX, rY);

  rY += 84;
  ctx.fillStyle = theme.hexMuted;
  ctx.font = '800 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('MARATHON', colRightX, rY);
  rY += 42;
  ctx.fillStyle = theme.hexText;
  ctx.font = '800 34px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(stats.longestMeeting.durationFormatted, colRightX, rY);

  // Card Footer
  const footY = cy + ch - 68;
  ctx.fillStyle = theme.hexMuted;
  ctx.globalAlpha = 0.25;
  ctx.fillRect(x0, footY - 46, cw - pad * 2, 2);
  ctx.globalAlpha = 1;

  ctx.fillStyle = theme.hexText;
  ctx.font = '800 28px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(stats.userName, x0, footY);
  ctx.textAlign = 'right';
  ctx.fillStyle = theme.hexMuted;
  ctx.font = '700 24px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('#TEAMSWRAPPEDHAKA', cx + cw - pad, footY);
  ctx.textAlign = 'left';

  // Bottom story watermark
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.font = '700 28px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`Teams Wrapped HAKA • ${stats.year}`, W / 2, H - 120);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Failed to export PNG'));
    }, 'image/png');
  });
}

export const SummarySlide: React.FC<SummarySlideProps> = ({ stats, onReplay, isDemo = false }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [statusLabel, setStatusLabel] = useState<string | null>(null);
  const [showSocialLinks, setShowSocialLinks] = useState(false);
  const [busy, setBusy] = useState(false);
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

  const shareText = `My ${stats.year} Teams Wrapped HAKA!\n\nPersona: ${stats.persona.title} ${stats.persona.badgeEmoji}\nTime in Calls: ${stats.totalMinutes.toLocaleString()} min (${stats.totalHours} hrs / ${stats.totalMeetings} meetings)\n#1 Work Bestie: ${bestie}\nPeak Day: ${stats.busiestDay.dayName}\nMarathon: ${stats.longestMeeting.durationFormatted}\n#TeamsWrappedHAKA`;

  const flashStatus = (msg: string) => {
    setStatusLabel(msg);
    setTimeout(() => setStatusLabel(null), 2500);
  };

  const triggerPngDownload = (blob: Blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `teams-wrapped-haka-${stats.year}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleDownloadPng = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const blob = await buildStoryPngBlob(stats, topList, activeTheme);
      triggerPngDownload(blob);
      flashStatus('Saved .PNG!');
    } catch {
      flashStatus('Export failed');
    } finally {
      setBusy(false);
    }
  };

  const handleShareStory = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const blob = await buildStoryPngBlob(stats, topList, activeTheme);
      const file = new File([blob], `teams-wrapped-haka-${stats.year}.png`, { type: 'image/png' });

      // Prefer native OS Share Sheet so mobile opens Instagram/WhatsApp/TikTok Story directly with the 9:16 PNG
      if (typeof navigator !== 'undefined' && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `Teams Wrapped HAKA ${stats.year}`,
          text: shareText,
        });
        flashStatus('Shared!');
        return;
      }

      // Desktop fallback: reveal direct social story/share links + copy caption
      setShowSocialLinks((prev) => !prev);
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
      }
      flashStatus('Pilih sosmed / unduh PNG');
    } catch (err) {
      // Ignore user dismissing the native share sheet
      if (err instanceof Error && err.name === 'AbortError') return;
      setShowSocialLinks(true);
    } finally {
      setBusy(false);
    }
  };

  const encodedText = encodeURIComponent(shareText);
  const socialLinks = [
    { label: 'Instagram', href: 'https://www.instagram.com/create/story/' },
    { label: 'WhatsApp', href: `https://wa.me/?text=${encodedText}` },
    { label: 'X', href: `https://twitter.com/intent/tweet?text=${encodedText}` },
    { label: 'LinkedIn', href: `https://www.linkedin.com/feed/?shareActive=true&text=${encodedText}` },
  ];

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
        {showSocialLinks && (
          <div className="grid grid-cols-4 gap-1.5 bg-[#161724]/90 backdrop-blur-sm p-1.5 rounded-2xl ring-1 ring-white/15">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="py-1.5 px-1 rounded-xl bg-white/10 hover:bg-[#5B5FC7] text-white text-[10px] font-bold flex items-center justify-center gap-1 transition-colors"
              >
                <span>{s.label}</span>
                <ExternalLink className="w-2.5 h-2.5 opacity-75" />
              </a>
            ))}
          </div>
        )}

        <div className="summary-action flex items-center gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={(e) => {
              e.stopPropagation();
              void handleShareStory();
            }}
            className="flex-1 py-3 px-4 rounded-full bg-white hover:bg-[#ECEEFB] disabled:opacity-70 text-[#14151F] font-extrabold text-xs tracking-wide shadow-xl flex items-center justify-center gap-2 transition-colors"
          >
            {statusLabel ? <Check className="w-4 h-4 text-[#007F6B]" /> : <Share2 className="w-4 h-4 text-[#5B5FC7]" />}
            <span>{statusLabel ?? 'Share this story'}</span>
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={(e) => {
              e.stopPropagation();
              void handleDownloadPng();
            }}
            title="Download Story PNG (1080x1920)"
            aria-label="Download Story PNG"
            className="py-3 px-4 rounded-full bg-[#161724] hover:bg-[#23253a] disabled:opacity-70 text-white font-extrabold text-xs shadow-xl flex items-center justify-center gap-1.5 transition-colors shrink-0"
          >
            <Download className="w-4 h-4 text-[#5BD400]" />
            <span>.PNG</span>
          </button>
        </div>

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
