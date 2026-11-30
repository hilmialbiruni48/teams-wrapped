'use client';

import React, { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { LandingHero } from '@/components/LandingHero';
import { X, ShieldAlert } from 'lucide-react';
import Link from 'next/link';

function formatAuthError(err: string | null): string | null {
  if (!err) return null;
  if (err === 'missing_azure_config') {
    return 'Azure Client ID belum dikonfigurasi di environment variables. Pastikan sudah menambahkan AZURE_CLIENT_ID di Vercel atau .env.local!';
  }
  if (err === 'invalid_state') {
    return 'Sesi login kedaluwarsa atau cookie terblokir. Silakan klik tombol Connect Microsoft Teams sekali lagi.';
  }
  if (err.includes('AADSTS50011') || err.includes('redirect_uri') || err.includes('reply URL')) {
    return 'Redirect URI di Azure Portal tidak cocok. Pastikan di Azure Portal (App Registration -> Authentication -> Web) terdaftar: https://teams-wrapped.vercel.app/api/auth/callback';
  }
  if (err.includes('AADSTS90094') || err.includes('admin') || err.includes('consent')) {
    return 'Kebijakan IT organisasi kantor Anda memblokir izin aplikasi otomatis (Butuh Admin Approval). Anda tetap bisa mencoba fitur lengkap menggunakan Interactive Demo!';
  }
  return err;
}

function HomeContent() {
  const searchParams = useSearchParams();
  const [dismissed, setDismissed] = useState(false);
  const errorMsg = dismissed ? null : formatAuthError(searchParams.get('error'));

  return (
    <div className="relative min-h-screen">
      {/* Error Banner if Azure Auth was triggered without setup */}
      {errorMsg && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-lg px-4 animate-pop-in">
          <div className="p-4 rounded-2xl bg-rose-950/90 border border-rose-500/40 text-rose-200 text-xs backdrop-blur-xl shadow-2xl flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white font-bold mb-0.5">Konfigurasi Azure Diperlukan</strong>
                <p className="leading-relaxed">{errorMsg}</p>
                <div className="mt-2.5 flex items-center gap-3">
                  <Link
                    href="/wrapped?source=demo"
                    className="px-3 py-1 rounded-lg bg-rose-600/40 hover:bg-rose-600/60 text-white font-semibold text-[11px] border border-rose-400/30"
                  >
                    Coba Demo Dulu
                  </Link>
                </div>
              </div>
            </div>
            <button
              onClick={() => setDismissed(true)}
              className="text-rose-400 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <LandingHero />
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0A0912]" />}>
      <HomeContent />
    </Suspense>
  );
}
