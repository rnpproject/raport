'use client';

import React, { useEffect, useState } from 'react';
import type { RaportState } from '@/lib/types';

// Mencegah double-POST dari React StrictMode dalam 1 kali muat halaman,
// namun tetap menghitung ulang setiap kali halaman dibuka/dimuat ulang.
let visitPostPromise: Promise<{ ok?: boolean; visits?: number | null; accounts?: number }> | null = null;

interface LoginViewProps {
  supabaseConfigured: boolean;
  onLoginSuccess: (npsn: string, state: RaportState, created: boolean) => void;
  onEnterDemo: () => void;
}

export function LoginView({
  supabaseConfigured,
  onLoginSuccess,
  onEnterDemo,
}: LoginViewProps) {
  const [npsn, setNpsn] = useState('');
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [stats, setStats] = useState<{ visits: number | null; accounts: number } | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function loadStats() {
      try {
        if (!visitPostPromise) {
          visitPostPromise = fetch('/api/stats', {
            method: 'POST',
            cache: 'no-store',
          }).then((res) => res.json());
        }
        const data = await visitPostPromise;
        if (!cancelled && data?.ok) {
          setStats({
            visits: typeof data.visits === 'number' ? data.visits : null,
            accounts: typeof data.accounts === 'number' ? data.accounts : 0,
          });
        }
      } catch {
        visitPostPromise = null;
      }
    }
    void loadStats();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanNpsn = npsn.trim().replace(/\s+/g, '');
    const cleanPin = pin.trim();

    if (!cleanNpsn) {
      setErrorMsg('Masukkan NPSN satuan PAUD terlebih dahulu.');
      return;
    }
    if (!cleanPin || cleanPin.length < 4) {
      setErrorMsg('Masukkan PIN minimal 4 karakter.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ npsn: cleanNpsn, pin: cleanPin }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        created?: boolean;
        npsn?: string;
        state?: RaportState;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.state || !data.npsn) {
        setErrorMsg(data.error || 'Gagal masuk. Periksa kembali NPSN dan PIN Anda.');
        setLoading(false);
        return;
      }

      onLoginSuccess(data.npsn, data.state, Boolean(data.created));
    } catch {
      setErrorMsg('Tidak dapat terhubung ke server. Periksa koneksi internet Anda.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-shell">
      <div className="login-card">
        <div className="login-brand">
          <img
            src="/logo-default.png"
            alt="Logo PAUD"
            className="login-logo"
          />
          <h1 className="login-title">Aplikasi Raport PAUD</h1>
          <p className="login-sub">
            Kurikulum Merdeka &bull; 27 Penilaian &bull; 7 Halaman A4 Siap Cetak
          </p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label className="form-label" htmlFor="login-npsn">
              NPSN Satuan PAUD
            </label>
            <input
              id="login-npsn"
              className="input"
              type="text"
              inputMode="numeric"
              autoComplete="username"
              placeholder="Contoh: 20265432"
              value={npsn}
              onChange={(e) => setNpsn(e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="login-pin">
              PIN Akses
            </label>
            <input
              id="login-pin"
              className="input"
              type="password"
              autoComplete="current-password"
              placeholder="Minimal 4 angka/karakter"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              disabled={loading}
            />
          </div>

          <p className="login-note">
            Tanpa pendaftaran terpisah: jika NPSN belum tersimpan di database, ruang kerja sekolah Anda akan dibuat otomatis menggunakan PIN yang Anda masukkan.
          </p>

          {errorMsg && (
            <div className="login-alert" role="alert">
              {errorMsg}
            </div>
          )}

          {!supabaseConfigured && !errorMsg && (
            <div className="login-info">
              Database Supabase belum terhubung di environment server ini. Anda tetap dapat mencoba seluruh fitur aplikasi melalui Mode Demo di bawah.
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary login-btn-full"
            disabled={loading}
          >
            {loading ? 'Memeriksa NPSN & PIN...' : 'Masuk dengan NPSN'}
          </button>
        </form>

        <div className="login-divider">
          <span>atau</span>
        </div>

        <button
          type="button"
          className="btn btn-outline login-btn-full"
          onClick={onEnterDemo}
          disabled={loading}
        >
          Coba Mode Demo (Tanpa Login)
        </button>

        <p className="login-demo-hint">
          Mode Demo memuat data contoh siap pakai dan tersimpan lokal di browser tanpa perlu akun Supabase.
        </p>

        {stats && (
          <div className="login-stats" aria-label="Statistik penggunaan">
            <span>
              Diakses <strong>{(stats.visits ?? 0).toLocaleString('id-ID')}</strong> kali
            </span>
            <span className="login-stats-sep">&bull;</span>
            <span>
              <strong>{stats.accounts.toLocaleString('id-ID')}</strong> akun terdaftar
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
