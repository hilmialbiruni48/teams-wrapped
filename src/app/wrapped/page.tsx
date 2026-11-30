'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { WrappedStats } from '@/types';
import { WrappedStory } from '@/components/WrappedStory';
import { AlertCircle, RefreshCw, Home } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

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
    'Scanning calendar events across 2026...',
    'Counting every minute spent on mute...',
    'Finding your #1 Work Bestie...',
    'Classifying your official Meeting Persona...',
    'Building your Teams Wrapped HAKA deck...',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingMessageIdx((prev) => (prev + 1) % loadingMessages.length);
    }, 1100);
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
      <div className="min-h-screen bg-[#161724] flex flex-col items-center justify-center p-6 text-center text-white relative overflow-hidden select-none">
        {/* Crisp op-art rotating ring in Teams Iris & Paper */}
        <svg
          aria-hidden="true"
          viewBox="0 0 240 240"
          className="w-72 h-72 absolute opacity-25 animate-spin-slow"
        >
          <circle cx="120" cy="120" r="102" fill="none" stroke="#5B5FC7" strokeWidth="8" strokeDasharray="18 14" />
          <circle cx="120" cy="120" r="78" fill="none" stroke="#8E93F8" strokeWidth="5" strokeDasharray="12 12" />
        </svg>

        <div className="z-10 flex flex-col items-center max-w-sm">
          <div className="bg-white px-4 py-2 rounded-full mb-6 shadow-xl flex items-center gap-2">
            <Image src="/haka-logo.png" alt="HAKA" width={1024} height={282} className="h-5 w-auto object-contain" />
            <span className="text-xs font-extrabold text-[#14151F]">Teams Wrapped HAKA</span>
          </div>

          <h2 className="font-display text-3xl text-white tracking-tight mb-2">
            Unwrapping {year}
          </h2>

          <p className="text-sm text-[#8E93F8] font-semibold h-6 transition-all duration-300">
            {loadingMessages[loadingMessageIdx]}
          </p>

          <div className="w-44 h-1.5 rounded-full bg-white/15 overflow-hidden mt-6">
            <div className="h-full bg-[#5B5FC7] w-full animate-pulse rounded-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="min-h-screen bg-[#161724] flex flex-col items-center justify-center p-6 text-center text-white relative select-none">
        <div className="p-6 max-w-md w-full rounded-3xl bg-[#202236] border border-white/10 shadow-2xl">
          <div className="w-12 h-12 rounded-full bg-[#E82538]/20 text-[#E82538] flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-6 h-6" />
          </div>

          <h2 className="text-lg font-bold text-white mb-2">Gagal Memuat Data Teams</h2>
          <p className="text-xs text-white/70 mb-6 leading-relaxed">
            {error || 'Tidak dapat mengambil kalender. Sesi mungkin telah kedaluwarsa atau token tidak valid.'}
          </p>

          <div className="space-y-2.5">
            <Link
              href="/wrapped?source=demo"
              className="w-full py-3 px-4 rounded-full bg-[#5B5FC7] hover:bg-[#464EB8] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Gunakan Data Demo Interaktif</span>
            </Link>

            <Link
              href="/"
              className="w-full py-2.5 px-4 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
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
        <div className="min-h-screen bg-[#161724] flex items-center justify-center text-white text-sm font-bold">
          Loading Teams Wrapped HAKA...
        </div>
      }
    >
      <WrappedPageContent />
    </Suspense>
  );
}
