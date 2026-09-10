'use client';

import React, { useState } from 'react';
import { ShieldCheck, Lock, Key, Server, Copy, Check, X, ExternalLink } from 'lucide-react';

interface SecurityGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SecurityGuideModal: React.FC<SecurityGuideModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'security' | 'azure_tutorial' | 'vercel'>('security');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyText = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm select-none">
      <div className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-3xl bg-white border-[4px] border-black shadow-[10px_10px_0px_0px_#000000] overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b-[3px] border-black flex items-center justify-between bg-[#5B5FC7] text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FFE600] text-black border-[2.5px] border-black flex items-center justify-center shadow-[2px_2px_0px_0px_#000]">
              <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-base md:text-lg font-black uppercase tracking-tight leading-tight">
                Security Architecture &amp; Azure Guide
              </h3>
              <p className="text-[11px] font-bold text-white/80">
                Cara aman menghubungkan Microsoft 365 tanpa celah kebocoran
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-white border-[2px] border-black text-black hover:bg-[#FFE600] flex items-center justify-center shadow-[2px_2px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
          >
            <X className="w-5 h-5 stroke-[3]" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 pt-3 border-b-[2.5px] border-black bg-[#ECEEFE]">
          <button
            onClick={() => setActiveTab('security')}
            className={`pb-2.5 text-xs font-black uppercase border-b-[3px] transition-all flex items-center gap-1.5 ${
              activeTab === 'security'
                ? 'border-black text-black'
                : 'border-transparent text-gray-500 hover:text-black'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Prinsip Keamanan</span>
          </button>

          <button
            onClick={() => setActiveTab('azure_tutorial')}
            className={`pb-2.5 text-xs font-black uppercase border-b-[3px] transition-all flex items-center gap-1.5 ${
              activeTab === 'azure_tutorial'
                ? 'border-black text-black'
                : 'border-transparent text-gray-500 hover:text-black'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span>Tutorial Azure Portal</span>
          </button>

          <button
            onClick={() => setActiveTab('vercel')}
            className={`pb-2.5 text-xs font-black uppercase border-b-[3px] transition-all flex items-center gap-1.5 ${
              activeTab === 'vercel'
                ? 'border-black text-black'
                : 'border-transparent text-gray-500 hover:text-black'
            }`}
          >
            <Server className="w-3.5 h-3.5" />
            <span>Deploy Vercel</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 text-black text-xs">
          {/* TAB 1: SECURITY PRINCIPLES */}
          {activeTab === 'security' && (
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-[#FFE600] border-[2.5px] border-black text-black font-bold shadow-[3px_3px_0px_0px_#000]">
                <strong className="block text-sm font-black uppercase mb-1">
                  100% Zero-Leakage Guarantee
                </strong>
                Arsitektur ini didesain sesuai standar keamanan OAuth 2.0 PKCE. Data kalender hanya diolah sesaat dalam memori dan tidak disimpan ke server mana pun.
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-[#ECEEFE] border-[2.5px] border-black shadow-[3px_3px_0px_0px_#000]">
                  <div className="font-black uppercase mb-1 flex items-center gap-1.5">
                    <Lock className="w-4 h-4 text-[#5B5FC7]" />
                    <span>1. Secret Hanya di Server</span>
                  </div>
                  <p className="font-medium text-gray-700">
                    <code>AZURE_CLIENT_SECRET</code> tidak pernah dikirim ke browser / frontend. Proses penukaran token terjadi di dalam Serverless Route Handler.
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#ECEEFE] border-[2.5px] border-black shadow-[3px_3px_0px_0px_#000]">
                  <div className="font-black uppercase mb-1 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#00D2A0]" />
                    <span>2. Read-Only Calendars</span>
                  </div>
                  <p className="font-medium text-gray-700">
                    Hanya meminta scope <code>Calendars.Read</code>. Aplikasi tidak bisa membaca email, pesan chat, maupun mengubah agenda.
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#ECEEFE] border-[2.5px] border-black shadow-[3px_3px_0px_0px_#000]">
                  <div className="font-black uppercase mb-1 flex items-center gap-1.5">
                    <Server className="w-4 h-4 text-[#FF4757]" />
                    <span>3. Zero Data Retention</span>
                  </div>
                  <p className="font-medium text-gray-700">
                    Data kalender hanya ditarik secara <em>in-memory</em> saat render slide, tanpa database penyimpanan riwayat.
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#ECEEFE] border-[2.5px] border-black shadow-[3px_3px_0px_0px_#000]">
                  <div className="font-black uppercase mb-1 flex items-center gap-1.5">
                    <Key className="w-4 h-4 text-amber-500" />
                    <span>4. HttpOnly Cookies</span>
                  </div>
                  <p className="font-medium text-gray-700">
                    Token otentikasi diamankan menggunakan atribut <code>HttpOnly; Secure; SameSite=Lax</code> yang kebal injeksi skrip (XSS).
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: AZURE TUTORIAL */}
          {activeTab === 'azure_tutorial' && (
            <div className="space-y-3">
              <ol className="space-y-2.5">
                <li className="p-3 rounded-2xl bg-white border-[2.5px] border-black shadow-[3px_3px_0px_0px_#000]">
                  <div className="font-black uppercase mb-1 flex items-center justify-between">
                    <span>Langkah 1: Daftar Aplikasi di Azure</span>
                    <a
                      href="https://portal.azure.com/#blade/Microsoft_AAD_IAM/ActiveDirectoryMenuBlade/RegisteredApps"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#5B5FC7] hover:underline inline-flex items-center gap-1 text-[11px]"
                    >
                      Buka Azure Portal <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <p className="text-gray-700 font-medium">
                    Buka <strong>Microsoft Entra ID</strong> &rarr; <strong>App registrations</strong> &rarr; Klik <strong>New registration</strong>. Beri nama: <code>Teams Wrapped</code>.
                  </p>
                </li>

                <li className="p-3 rounded-2xl bg-white border-[2.5px] border-black shadow-[3px_3px_0px_0px_#000]">
                  <div className="font-black uppercase mb-1">
                    Langkah 2: Redirect URI (Web Platform)
                  </div>
                  <p className="text-gray-700 font-medium mb-1.5">
                    Pilih platform <strong>Web</strong> (Bukan SPA) dan daftarkan URL berikut:
                  </p>
                  <div className="flex items-center justify-between bg-gray-100 border-[2px] border-black px-3 py-1 rounded-xl font-mono text-[11px]">
                    <span>https://teams-wrapped.vercel.app/api/auth/callback</span>
                    <button
                      onClick={() => copyText('https://teams-wrapped.vercel.app/api/auth/callback', 'uri')}
                      className="text-[#5B5FC7] hover:text-black font-bold"
                    >
                      {copiedKey === 'uri' ? <Check className="w-3.5 h-3.5 text-[#00D2A0]" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </li>

                <li className="p-3 rounded-2xl bg-white border-[2.5px] border-black shadow-[3px_3px_0px_0px_#000]">
                  <div className="font-black uppercase mb-1">
                    Langkah 3: Izin API (Delegated)
                  </div>
                  <p className="text-gray-700 font-medium">
                    Di menu <strong>API permissions</strong> &rarr; <strong>Add a permission</strong> &rarr; <strong>Microsoft Graph</strong> &rarr; <strong>Delegated permissions</strong> &rarr; Centang <code>Calendars.Read</code> dan <code>User.Read</code>.
                  </p>
                </li>
              </ol>
            </div>
          )}

          {/* TAB 3: VERCEL DEPLOYMENT */}
          {activeTab === 'vercel' && (
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-[#ECEEFE] border-[2.5px] border-black shadow-[3px_3px_0px_0px_#000] space-y-2">
                <span className="font-black uppercase block">Environment Variables di Vercel:</span>
                <p className="font-medium text-gray-700">
                  Buka Vercel Dashboard &rarr; Settings &rarr; Environment Variables, pastikan keempat variabel ini terisi:
                </p>

                <div className="space-y-1.5 font-mono text-[11px]">
                  <div className="p-2 rounded-xl bg-white border-[2px] border-black">
                    <span className="font-black text-[#5B5FC7]">AZURE_CLIENT_ID</span>=<span>[Client ID dari Azure]</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white border-[2px] border-black">
                    <span className="font-black text-[#5B5FC7]">AZURE_CLIENT_SECRET</span>=<span>[Value dari Client Secret]</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white border-[2px] border-black">
                    <span className="font-black text-[#5B5FC7]">AZURE_TENANT_ID</span>=<span>common</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white border-[2px] border-black">
                    <span className="font-black text-[#5B5FC7]">NEXT_PUBLIC_APP_URL</span>=<span>https://teams-wrapped.vercel.app</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t-[2.5px] border-black flex items-center justify-between bg-[#ECEEFE]">
          <span className="text-[11px] font-black uppercase text-gray-600">Teams Wrapped 2026</span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#FFE600] text-black border-[2px] border-black shadow-[2px_2px_0px_0px_#000] font-black text-xs uppercase active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
          >
            Tutup Panduan
          </button>
        </div>
      </div>
    </div>
  );
};
