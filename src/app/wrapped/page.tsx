'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { WrappedStats } from '@/types';
import { WrappedStory } from '@/components/WrappedStory';
import { Sparkles, AlertCircle, RefreshCw, Home } from 'lucide-react';
import Link from 'next/link';

function WrappedPageContent() {
  const searchParams = useSearchParams();
  const source = searchParams.get('source') || 'demo';
  const year = searchParams.get('year') || '2026';

  const [stats, setStats] = useState<WrappedStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loadingMessageIdx, setLoadingMessageIdx] = useState(0);

  const loadingMessages = [
    'Connecting to Microsoft Graph...',
    'Scanning calendar events across the year...',
    'Calculating total minutes spent on mute...',
    'Finding your #1 Work Bestie...',
    'Determining your official Meeting Persona...',
    'Preparing your Spotify-style story deck...',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingMessageIdx((prev) => (prev + 1) % loadingMessages.length);
    }, 1200);
    return () => clearInterval(interval);
  }, [loadingMessages.length]);

  useEffect(() => {
    async function loadStats() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(`/api/calendar/stats?source=${source}&year=${year}`);
        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.error || 'Failed to load Teams meeting data');
        }

        setStats(data.stats);
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Unknown error';
        setError(msg);
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, [source, year]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#07060B] flex flex-col items-center justify-center p-6 text-center text-white relative overflow-hidden select-none">
        {/* Glow */}
        <div className="w-80 h-80 rounded-full bg-[#5B5FC7]/20 blur-3xl absolute animate-pulse-glow" />

        <div className="z-10 flex flex-col items-center max-w-sm animate-pop-in">
          {/* Animated Spinner with Teams colors */}
          <div className="relative mb-6">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#464775] via-[#5B5FC7] to-[#7F85F5] flex items-center justify-center animate-spin duration-3000 shadow-2xl shadow-[#5B5FC7]/40">
              <Sparkles className="w-8 h-8 text-white animate-pulse" />
            </div>
          </div>

          <h2 className="text-xl md:text-2xl font-black text-white mb-2">
            Unwrapping Your {year}
          </h2>

          <p className="text-sm text-cyan-300 font-medium h-6 transition-all duration-300">
            {loadingMessages[loadingMessageIdx]}
          </p>

          <div className="w-48 h-1.5 rounded-full bg-white/10 overflow-hidden mt-6">
            <div className="h-full bg-gradient-to-r from-cyan-400 via-[#7F85F5] to-fuchsia-500 w-full animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="min-h-screen bg-[#07060B] flex flex-col items-center justify-center p-6 text-center text-white relative select-none">
        <div className="p-6 max-w-md w-full rounded-3xl bg-rose-950/40 border border-rose-500/30 backdrop-blur-xl shadow-2xl">
          <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-6 h-6" />
          </div>

          <h2 className="text-lg font-bold text-white mb-2">Gagal Memuat Data Teams</h2>
          <p className="text-xs text-rose-200/80 mb-6 leading-relaxed">
            {error || 'Tidak dapat mengambil kalender. Sesi mungkin telah kedaluwarsa atau token tidak valid.'}
          </p>

          <div className="space-y-2">
            <Link
              href="/wrapped?source=demo"
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#5B5FC7] to-[#7F85F5] text-white font-bold text-xs flex items-center justify-center gap-2 hover:opacity-95"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Gunakan Data Demo Interaktif</span>
            </Link>

            <Link
              href="/"
              className="w-full py-2 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 font-semibold text-xs flex items-center justify-center gap-1.5 border border-white/5"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Kembali ke Beranda</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <WrappedStory stats={stats} isDemo={source === 'demo'} />;
}

export default function WrappedPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#07060B] flex items-center justify-center text-white">
          Loading Teams Wrapped...
        </div>
      }
    >
      <WrappedPageContent />
    </Suspense>
  );
}
