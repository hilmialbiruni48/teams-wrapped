'use client';

import React, { useState } from 'react';
import { ShieldCheck, Lock, Key, Server, Copy, Check, X, ExternalLink, ChevronRight } from 'lucide-react';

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-3xl bg-[#141322] border border-[#7F85F5]/30 shadow-2xl overflow-hidden animate-pop-in">
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-[#1A182F] to-[#121120]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Security Architecture & Azure Guide</h3>
              <p className="text-xs text-gray-400">Cara aman menghubungkan Microsoft 365 tanpa risiko kebocoran key</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 pt-3 border-b border-white/10 bg-[#12111E]">
          <button
            onClick={() => setActiveTab('security')}
            className={`pb-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'security'
                ? 'border-[#7F85F5] text-white'
                : 'border-transparent text-gray-400 hover:text-gray-200'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Prinsip Keamanan (Zero-Leakage)</span>
          </button>

          <button
            onClick={() => setActiveTab('azure_tutorial')}
            className={`pb-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'azure_tutorial'
                ? 'border-[#7F85F5] text-white'
                : 'border-transparent text-gray-400 hover:text-gray-200'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span>Tutorial Azure Entra ID</span>
          </button>

          <button
            onClick={() => setActiveTab('vercel')}
            className={`pb-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'vercel'
                ? 'border-[#7F85F5] text-white'
                : 'border-transparent text-gray-400 hover:text-gray-200'
            }`}
          >
            <Server className="w-3.5 h-3.5" />
            <span>Deploy ke Vercel Serverless</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-gray-300 text-sm">
          {/* TAB 1: SECURITY PRINCIPLES */}
          {activeTab === 'security' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-200 text-xs leading-relaxed">
                <strong className="text-emerald-300 block mb-1">Mengapa Aplikasi Ini Dijamin Aman?</strong>
                Aplikasi dirancang dengan arsitektur <em>Least Privilege</em> dan <em>Zero Client Exposure</em>. Pengguna tidak perlu khawatir kredensial kantor atau data email/chat bocor ke pihak luar.
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2 text-white font-bold text-xs mb-1.5">
                    <Lock className="w-4 h-4 text-cyan-400" />
                    <span>1. Secret Hanya di Server</span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    <code>AZURE_CLIENT_SECRET</code> tidak pernah dikirim ke browser / frontend. Proses penukaran kode dilakukan secara tertutup di dalam Next.js Serverless Route Handler.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2 text-white font-bold text-xs mb-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>2. Hak Akses Minimal (Read-Only)</span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Hanya meminta scope <code>Calendars.Read</code>. Aplikasi <strong>TIDAK BISA</strong> membaca email pribadi, pesan chat Teams, mengubah kalender, maupun mengakses data user lain.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2 text-white font-bold text-xs mb-1.5">
                    <Server className="w-4 h-4 text-violet-400" />
                    <span>3. Zero Data Retention (Ephemeral)</span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Data kalender hanya dihitung <em>in-memory</em> saat itu juga untuk membuat slide Wrapped. Tidak ada database tempat menyimpan agenda, subjek, atau file meeting Anda.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2 text-white font-bold text-xs mb-1.5">
                    <Key className="w-4 h-4 text-amber-400" />
                    <span>4. HttpOnly Secure Session</span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Token otentikasi disimpan dalam cookie dengan atribut <code>HttpOnly; Secure; SameSite=Lax</code> sehingga aman dari pencurian script injeksi (XSS).
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: AZURE TUTORIAL */}
          {activeTab === 'azure_tutorial' && (
            <div className="space-y-4">
              <p className="text-xs text-gray-300 leading-relaxed">
                Ikuti langkah berikut di portal Azure resmi untuk mendapatkan <strong>Client ID</strong> dan <strong>Client Secret</strong>:
              </p>

              <ol className="space-y-3 text-xs">
                <li className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="font-bold text-white mb-1 flex items-center justify-between">
                    <span>Langkah 1: Daftar Aplikasi di Azure Portal</span>
                    <a
                      href="https://portal.azure.com/#blade/Microsoft_AAD_IAM/ActiveDirectoryMenuBlade/RegisteredApps"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 hover:underline inline-flex items-center gap-1"
                    >
                      Buka Azure Portal <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <p className="text-gray-400">
                    Buka <strong>Microsoft Entra ID</strong> &rarr; <strong>App registrations</strong> &rarr; Klik <strong>New registration</strong>. Beri nama: <code>Teams Wrapped</code>.
                  </p>
                </li>

                <li className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="font-bold text-white mb-1">
                    Langkah 2: Pilih Tipe Akun (Supported Account Types)
                  </div>
                  <p className="text-gray-400">
                    Pilih opsi: <em>&ldquo;Accounts in any organizational directory (Any Microsoft Entra ID tenant - Multitenant) and personal Microsoft accounts&rdquo;</em> agar user dari domain kantor mana saja bisa login.
                  </p>
                </li>

                <li className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="font-bold text-white mb-1">
                    Langkah 3: Atur Redirect URI (Web)
                  </div>
                  <p className="text-gray-400 mb-2">
                    Pilih platform <strong>Web</strong> dan masukkan callback URL:
                  </p>
                  <div className="flex items-center justify-between bg-black/50 px-3 py-1.5 rounded-xl border border-white/10 font-mono text-[11px] text-gray-200">
                    <span>http://localhost:3000/api/auth/callback</span>
                    <button
                      onClick={() => copyText('http://localhost:3000/api/auth/callback', 'local_uri')}
                      className="text-xs text-[#7F85F5] hover:text-white"
                    >
                      {copiedKey === 'local_uri' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </li>

                <li className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="font-bold text-white mb-1">
                    Langkah 4: Tambahkan Izin Delegated API
                  </div>
                  <p className="text-gray-400">
                    Klik menu <strong>API permissions</strong> &rarr; <strong>Add a permission</strong> &rarr; <strong>Microsoft Graph</strong> &rarr; <strong>Delegated permissions</strong> &rarr; Centang <code>Calendars.Read</code> dan <code>User.Read</code>.
                  </p>
                </li>

                <li className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="font-bold text-white mb-1">
                    Langkah 5: Buat Client Secret
                  </div>
                  <p className="text-gray-400">
                    Klik <strong>Certificates & secrets</strong> &rarr; <strong>New client secret</strong> &rarr; Copy kolom <strong>Value</strong> (bukan Secret ID).
                  </p>
                </li>
              </ol>
            </div>
          )}

          {/* TAB 3: VERCEL DEPLOYMENT */}
          {activeTab === 'vercel' && (
            <div className="space-y-4 text-xs">
              <p className="text-gray-300 leading-relaxed">
                Karena arsitektur aplikasi ini berbasis <strong>Next.js App Router Serverless</strong>, aplikasi dapat langsung di-deploy ke Vercel dengan kecepatan tinggi dan tanpa server fisik.
              </p>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <span className="font-bold text-white block">Environment Variables di Vercel:</span>
                <p className="text-gray-400">
                  Buka project Anda di <strong>Vercel Dashboard</strong> &rarr; <strong>Settings</strong> &rarr; <strong>Environment Variables</strong>, lalu tambahkan:
                </p>

                <div className="space-y-2 font-mono text-[11px]">
                  <div className="p-2.5 rounded-xl bg-black/60 border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-violet-300">AZURE_CLIENT_ID</span>=<span>[Client ID dari Azure]</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-black/60 border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-violet-300">AZURE_CLIENT_SECRET</span>=<span>[Client Secret Value]</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-black/60 border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-violet-300">AZURE_TENANT_ID</span>=<span>common</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-black/60 border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-violet-300">NEXT_PUBLIC_APP_URL</span>=<span>https://your-domain.vercel.app</span>
                    </div>
                  </div>
                </div>

                <div className="text-[11px] text-amber-300/90 pt-1">
                  💡 Jangan lupa tambahkan URL Vercel produksi Anda ke <strong>Redirect URIs</strong> di Azure Portal (contoh: <code>https://your-app.vercel.app/api/auth/callback</code>).
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between bg-[#100F1C]">
          <span className="text-xs text-gray-500">Teams Wrapped • Safe & Secure</span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#5B5FC7] to-[#7F85F5] text-white font-bold text-xs hover:opacity-90 transition-opacity"
          >
            Mengerti & Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
