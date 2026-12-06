'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CURRICULUM, LEVELS } from '@/lib/curriculum';
import { DEFAULT_BANK } from '@/lib/bankData';
import { createDemoState, normalizeState } from '@/lib/defaultSeed';
import {
  createEmptyMurid,
  getDeskripsiAspek,
  getG7Item,
  getKelompokMurid,
  hitungStatusMurid,
  hitungUsia,
  kodeSemester,
  mergeImportedStudents,
  parseBulkStudentsText,
  periksaSemuaData,
} from '@/lib/engine';
import { renderAllStudentsHtml, renderStudentReportHtml } from '@/lib/reportRenderer';
import { downloadReportPdf } from '@/lib/pdfExport';
import type { BankEntry, LevelCode, MuridData, OptionalLevelCode, RaportState, SekolahData } from '@/lib/types';
import { downloadWordFile } from '@/lib/wordExport';
import { CustomDialog, type CustomDialogConfig } from './CustomDialog';
import { CustomSelect } from './CustomSelect';
import { CustomSwitch } from './CustomSwitch';
import { LoginView } from './LoginView';

type AppMode = 'loading' | 'login' | 'cloud' | 'demo';
type TabKey = 'beranda' | 'sekolah' | 'murid' | 'nilai' | 'bank' | 'pratinjau';
type NilaiViewMode = 'fokus' | 'tabel';
type NilaiGroupKey = 'nab' | 'jd' | 'ls' | 'dpl' | 'g7';

const DEMO_STORAGE_KEY = 'raport_paud_demo_v1';

function readImageResized(file: File, maxDim: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar tidak didukung.'));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result || ''));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/png'));
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
}

function nowHHMM(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export function RaportApp() {
  const [mode, setMode] = useState<AppMode>('loading');
  const [supabaseConfigured, setSupabaseConfigured] = useState(true);
  const [activeNpsn, setActiveNpsn] = useState('');
  const [state, setState] = useState<RaportState>(() => createDemoState());

  const [tab, setTab] = useState<TabKey>('beranda');
  const [filterKelompok, setFilterKelompok] = useState('ALL');
  const [selectedStudentIdx, setSelectedStudentIdx] = useState(0);
  const [nilaiMode, setNilaiMode] = useState<NilaiViewMode>('fokus');
  const [nilaiGroup, setNilaiGroup] = useState<NilaiGroupKey>('nab');
  const [previewZoom, setPreviewZoom] = useState('auto');
  const [autoScale, setAutoScale] = useState(0.9);
  const [pdfBusy, setPdfBusy] = useState('');
  const previewCanvasRef = useRef<HTMLDivElement>(null);

  const [bankFilterAspek, setBankFilterAspek] = useState('ALL');
  const [bankFilterLevel, setBankFilterLevel] = useState('ALL');
  const [bankSearch, setBankSearch] = useState('');

  const [saveLabel, setSaveLabel] = useState('Siap');
  const [toastMsg, setToastMsg] = useState('');
  const [printHtml, setPrintHtml] = useState('');

  // Modals
  const [studentModal, setStudentModal] = useState<{ idx: number; draft: MuridData } | null>(null);
  const [bulkModalOpen, setBulkModalOpen] = useState(false);
  const [bulkText, setBulkText] = useState('');
  const [bankModal, setBankModal] = useState<{ idx: number; draft: BankEntry } | null>(null);
  const [checkIssues, setCheckIssues] = useState<string[] | null>(null);
  const [customDialog, setCustomDialog] = useState<CustomDialogConfig | null>(null);

  const importInputRef = useRef<HTMLInputElement>(null);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isDirtyRef = useRef(false);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 3200);
  }, []);

  // Cek sesi login aktif saat pertama kali dibuka
  useEffect(() => {
    let cancelled = false;
    async function checkSession() {
      try {
        const res = await fetch('/api/auth/me', {
          cache: 'no-store',
          credentials: 'same-origin',
        });
        const data = (await res.json()) as {
          authenticated?: boolean;
          npsn?: string;
          supabaseConfigured?: boolean;
          state?: RaportState;
        };
        if (cancelled) return;
        setSupabaseConfigured(data.supabaseConfigured !== false);
        if (data.authenticated && data.npsn && data.state) {
          setActiveNpsn(data.npsn);
          setState(normalizeState(data.state, data.npsn));
          setMode('cloud');
          setSaveLabel('Tersimpan di Cloud');
        } else {
          setMode('login');
        }
      } catch {
        if (!cancelled) {
          setMode('login');
        }
      }
    }
    checkSession();
    return () => {
      cancelled = true;
    };
  }, []);

  // Daftar kelas/kelompok unik dari semua murid + default sekolah
  const kelompokList = useMemo(() => {
    const set = new Set<string>();
    const defKel = String(state.sekolah.kelompok || '').trim();
    if (defKel) set.add(defKel);
    state.murid.forEach((m) => {
      const k = getKelompokMurid(m, state.sekolah);
      if (k) set.add(k);
    });
    return Array.from(set).sort((a, b) =>
      a.localeCompare(b, 'id', { numeric: true, sensitivity: 'base' })
    );
  }, [state.murid, state.sekolah]);

  const kelompokFilterOptions = useMemo(
    () => [
      { value: 'ALL', label: `Semua Kelas (${state.murid.length})` },
      ...kelompokList.map((k) => {
        const count = state.murid.filter((m) => getKelompokMurid(m, state.sekolah) === k).length;
        return { value: k, label: `Kelas ${k} (${count})` };
      }),
    ],
    [kelompokList, state.murid, state.sekolah]
  );

  const filteredStudents = useMemo(() => {
    return state.murid
      .map((murid, idx) => ({ murid, idx, kelompok: getKelompokMurid(murid, state.sekolah) }))
      .filter((item) => filterKelompok === 'ALL' || item.kelompok === filterKelompok);
  }, [state.murid, state.sekolah, filterKelompok]);

  const filteredIndices = useMemo(
    () => filteredStudents.map((item) => item.idx),
    [filteredStudents]
  );

  const activeFilterPos = useMemo(
    () => filteredStudents.findIndex((item) => item.idx === selectedStudentIdx),
    [filteredStudents, selectedStudentIdx]
  );

  // Pastikan indeks murid selalu valid & masuk dalam filter kelas aktif
  useEffect(() => {
    if (filteredStudents.length === 0) return;
    const stillVisible = filteredStudents.some((item) => item.idx === selectedStudentIdx);
    if (!stillVisible) {
      setSelectedStudentIdx(filteredStudents[0].idx);
    }
  }, [filteredStudents, selectedStudentIdx]);

  // Reset filter jika kelas yang dipilih sudah tidak ada muridnya sama sekali
  useEffect(() => {
    if (filterKelompok !== 'ALL' && !kelompokList.includes(filterKelompok)) {
      setFilterKelompok('ALL');
    }
  }, [filterKelompok, kelompokList]);

  // Hitung skala otomatis agar halaman A4 (794px) pas di semua ukuran layar (HP/Tablet/Desktop)
  useEffect(() => {
    if (tab !== 'pratinjau') return;
    const el = previewCanvasRef.current;
    if (!el) return;

    const recompute = () => {
      const avail = el.clientWidth - 28;
      if (avail > 0) {
        const nextScale = Math.min(1, Math.max(0.34, avail / 794));
        setAutoScale(Number(nextScale.toFixed(3)));
      }
    };

    recompute();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(recompute);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', recompute);
    return () => window.removeEventListener('resize', recompute);
  }, [tab, state.murid.length]);

  const saveToCloudNow = useCallback(async (targetState: RaportState) => {
    setSaveLabel('Menyimpan ke Cloud...');
    try {
      const res = await fetch('/api/state', {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ state: targetState }),
      });
      if (res.status === 401) {
        setSaveLabel('Sesi berakhir');
        setMode('login');
        showToast('Sesi login telah berakhir. Silakan masuk kembali dengan NPSN & PIN.');
        return;
      }
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setSaveLabel('Gagal simpan Cloud');
        showToast(data.error || 'Gagal menyimpan data ke Supabase.');
        return;
      }
      isDirtyRef.current = false;
      setSaveLabel(`Tersimpan di Cloud ${nowHHMM()}`);
    } catch {
      setSaveLabel('Koneksi terputus');
    }
  }, [showToast]);

  const updateState = useCallback(
    (updater: (prev: RaportState) => RaportState) => {
      setState((prev) => {
        const next = updater(prev);
        isDirtyRef.current = true;

        if (mode === 'demo') {
          try {
            localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(next));
            setSaveLabel(`Tersimpan lokal ${nowHHMM()}`);
          } catch {
            setSaveLabel('Gagal simpan lokal');
          }
        } else if (mode === 'cloud') {
          setSaveLabel('Menyimpan ke Cloud...');
          if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
          saveTimerRef.current = setTimeout(() => {
            void saveToCloudNow(next);
          }, 800);
        }
        return next;
      });
    },
    [mode, saveToCloudNow]
  );

  const handleLoginSuccess = (npsn: string, loadedState: RaportState, created: boolean) => {
    setActiveNpsn(npsn);
    setState(normalizeState(loadedState, npsn));
    setSelectedStudentIdx(0);
    setTab('beranda');
    setMode('cloud');
    setSaveLabel('Tersimpan di Cloud');
    showToast(
      created
        ? `Ruang kerja NPSN ${npsn} berhasil dibuat otomatis di Supabase.`
        : `Selamat datang kembali (NPSN ${npsn}).`
    );
  };

  const handleEnterDemo = () => {
    try {
      const saved = localStorage.getItem(DEMO_STORAGE_KEY);
      if (saved) {
        setState(normalizeState(JSON.parse(saved)));
      } else {
        const freshDemo = createDemoState();
        localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(freshDemo));
        setState(freshDemo);
      }
    } catch {
      setState(createDemoState());
    }
    setActiveNpsn('');
    setSelectedStudentIdx(0);
    setTab('beranda');
    setMode('demo');
    setSaveLabel('Mode Demo (Lokal)');
    showToast('Masuk ke Mode Demo tanpa login.');
  };

  const handleLogout = async () => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    if (mode === 'cloud') {
      await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
    }
    setActiveNpsn('');
    setMode('login');
    showToast(mode === 'cloud' ? 'Anda telah keluar dari akun NPSN.' : 'Kembali ke halaman login.');
  };

  const handleResetDemo = () => {
    setCustomDialog({
      mode: 'confirm',
      title: 'Reset Data Mode Demo',
      message:
        'Semua perubahan di Mode Demo akan dikembalikan ke data contoh awal. Lanjutkan?',
      confirmText: 'Ya, Reset Demo',
      cancelText: 'Batal',
      tone: 'danger',
      onConfirm: () => {
        const fresh = createDemoState();
        try {
          localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(fresh));
        } catch {
          // ignore
        }
        setState(fresh);
        setSelectedStudentIdx(0);
        setSaveLabel('Mode Demo direset');
        showToast('Data Mode Demo berhasil dikembalikan ke awal.');
      },
    });
  };

  const updateSekolah = (patch: Partial<SekolahData>) => {
    updateState((prev) => ({
      ...prev,
      sekolah: { ...prev.sekolah, ...patch },
    }));
  };

  const handleBackupJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const slug = (state.sekolah.nama || activeNpsn || 'raport-paud')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    a.href = url;
    a.download = `backup-${slug}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('File backup JSON berhasil diunduh.');
  };

  const handleImportJsonFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        const next = normalizeState(parsed, mode === 'cloud' ? activeNpsn : '');
        updateState(() => next);
        setSelectedStudentIdx(0);
        showToast(`Data JSON berhasil diimpor (${next.murid.length} murid).`);
      } catch {
        showToast('File JSON tidak valid.');
      }
    };
    reader.readAsText(file);
  };

  const triggerPrint = (html: string) => {
    setPrintHtml(html);
    setTimeout(() => {
      window.print();
    }, 80);
  };

  const handlePrintCurrent = () => {
    if (!state.murid[selectedStudentIdx]) {
      showToast('Belum ada data murid untuk dicetak.');
      return;
    }
    triggerPrint(renderStudentReportHtml(state, selectedStudentIdx, { showBadges: false }));
  };

  const handlePrintAll = () => {
    if (filteredIndices.length === 0) {
      showToast('Belum ada data murid pada kelas ini untuk dicetak.');
      return;
    }
    triggerPrint(renderAllStudentsHtml(state, { showBadges: false }, filteredIndices));
  };

  const handleDownloadPdfCurrent = async () => {
    const m = state.murid[selectedStudentIdx];
    if (!m) {
      showToast('Belum ada data murid untuk diunduh.');
      return;
    }
    if (pdfBusy) return;
    const sem = kodeSemester(state.sekolah.semester);
    const safeName = (m.nama || 'Murid').replace(/[^A-Za-z0-9 _-]/g, '').trim() || 'Murid';
    setPdfBusy('Menyiapkan PDF...');
    try {
      await downloadReportPdf(state, {
        studentIndex: selectedStudentIdx,
        filename: `Raport_${safeName}_Sem${sem}.pdf`,
        onProgress: (cur, tot) => setPdfBusy(`Membuat PDF (${cur}/${tot})...`),
      });
      showToast(`PDF raport untuk ${m.nama || 'murid'} berhasil diunduh.`);
    } catch {
      showToast('Gagal membuat file PDF. Coba lagi atau gunakan tombol Cetak.');
    } finally {
      setPdfBusy('');
    }
  };

  const handleDownloadPdfAll = async () => {
    if (filteredIndices.length === 0) {
      showToast('Belum ada data murid pada kelas ini untuk diunduh.');
      return;
    }
    if (pdfBusy) return;
    const sem = kodeSemester(state.sekolah.semester);
    const kelasTag =
      filterKelompok === 'ALL'
        ? 'Semua_Murid'
        : `Kelas_${filterKelompok.replace(/[^A-Za-z0-9_-]/g, '')}`;
    setPdfBusy('Menyiapkan PDF...');
    try {
      await downloadReportPdf(state, {
        studentIndices: filteredIndices,
        filename: `Raport_${kelasTag}_Sem${sem}.pdf`,
        onProgress: (cur, tot) => setPdfBusy(`Membuat PDF (${cur}/${tot})...`),
      });
      showToast(`PDF raport (${filteredIndices.length} murid) berhasil diunduh.`);
    } catch {
      showToast('Gagal membuat file PDF. Coba lagi atau gunakan tombol Cetak.');
    } finally {
      setPdfBusy('');
    }
  };

  const handleWordCurrent = () => {
    const m = state.murid[selectedStudentIdx];
    if (!m) {
      showToast('Belum ada data murid untuk diunduh.');
      return;
    }
    const sem = kodeSemester(state.sekolah.semester);
    const safeName = (m.nama || 'Murid').replace(/[^A-Za-z0-9 _-]/g, '').trim() || 'Murid';
    downloadWordFile(state, [selectedStudentIdx], `Raport_${safeName}_Sem${sem}.doc`);
    showToast(`File Word untuk ${m.nama || 'murid'} diunduh.`);
  };

  const handleWordAll = () => {
    if (filteredIndices.length === 0) {
      showToast('Belum ada data murid pada kelas ini untuk diunduh.');
      return;
    }
    const sem = kodeSemester(state.sekolah.semester);
    const kelasTag =
      filterKelompok === 'ALL'
        ? 'Semua_Murid'
        : `Kelas_${filterKelompok.replace(/[^A-Za-z0-9_-]/g, '')}`;
    downloadWordFile(state, filteredIndices, `Raport_${kelasTag}_Sem${sem}.doc`);
    showToast(`File Word (${filteredIndices.length} murid) diunduh.`);
  };

  const lengkapCount = useMemo(
    () => filteredStudents.filter((item) => hitungStatusMurid(state, item.idx) === 'Lengkap').length,
    [state, filteredStudents]
  );

  const previewHtml = useMemo(() => {
    if (tab !== 'pratinjau' || !state.murid[selectedStudentIdx]) return '';
    return renderStudentReportHtml(state, selectedStudentIdx, { showBadges: true });
  }, [tab, state, selectedStudentIdx]);

  const filteredBank = useMemo(() => {
    const q = bankSearch.trim().toLowerCase();
    return state.bank
      .map((entry, idx) => ({ entry, idx }))
      .filter(({ entry }) => {
        if (bankFilterAspek !== 'ALL' && entry.aspek !== bankFilterAspek) return false;
        if (bankFilterLevel !== 'ALL' && entry.level !== bankFilterLevel) return false;
        if (q) {
          const hay = `${entry.aspek} ${entry.level} ${entry.kalimat} ${entry.tindakLanjut}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
  }, [state.bank, bankFilterAspek, bankFilterLevel, bankSearch]);

  if (mode === 'loading') {
    return (
      <div className="loading-shell">
        <div className="login-card" style={{ textAlign: 'center', maxWidth: 360 }}>
          <img src="/logo-default.png" alt="Logo PAUD" className="login-logo" />
          <h2 className="login-title" style={{ fontSize: 18 }}>
            Memuat Aplikasi Raport PAUD...
          </h2>
          <p className="login-sub">Memeriksa sesi sekolah Anda</p>
        </div>
      </div>
    );
  }

  if (mode === 'login') {
    return (
      <LoginView
        supabaseConfigured={supabaseConfigured}
        onLoginSuccess={handleLoginSuccess}
        onEnterDemo={handleEnterDemo}
      />
    );
  }

  const currentMurid = state.murid[selectedStudentIdx] || null;

  const setMuridField = (idx: number, updater: (m: MuridData) => MuridData) => {
    updateState((prev) => ({
      ...prev,
      murid: prev.murid.map((m, i) => (i === idx ? updater(m) : m)),
    }));
  };

  const setMuridLevel = (idx: number, aspekKey: string, lvl: OptionalLevelCode) => {
    setMuridField(idx, (m) => ({
      ...m,
      nilai: {
        ...m.nilai,
        level: { ...m.nilai.level, [aspekKey]: lvl },
      },
    }));
  };

  const setMuridCatatan = (idx: number, aspekKey: string, text: string) => {
    setMuridField(idx, (m) => ({
      ...m,
      nilai: {
        ...m.nilai,
        catatan: { ...m.nilai.catatan, [aspekKey]: text },
      },
    }));
  };

  const fillAllBshForStudent = (idx: number) => {
    setMuridField(idx, (m) => {
      const nextLv = { ...m.nilai.level };
      CURRICULUM.allAspectList.forEach((k) => {
        if (!nextLv[k]) nextLv[k] = 'BSH';
      });
      return {
        ...m,
        nilai: { ...m.nilai, level: nextLv },
      };
    });
    showToast('Semua aspek yang masih kosong telah diisi BSH.');
  };

  const studentSelectOptions = filteredStudents.map((item, pos) => ({
    value: String(item.idx),
    label: `${pos + 1}. ${item.murid.nama || '(Tanpa Nama)'}${
      item.kelompok ? ` (${item.kelompok})` : ''
    }`,
  }));

  const defaultNewKelompok =
    filterKelompok !== 'ALL' ? filterKelompok : state.sekolah.kelompok || '';

  const batchLabel =
    filterKelompok === 'ALL'
      ? `Semua (${filteredIndices.length})`
      : `Kelas ${filterKelompok} (${filteredIndices.length})`;

  const currentNilaiItems =
    nilaiGroup === 'nab'
      ? CURRICULUM.intrakurikulerGroups[0].items
      : nilaiGroup === 'jd'
      ? CURRICULUM.intrakurikulerGroups[1].items
      : nilaiGroup === 'ls'
      ? CURRICULUM.intrakurikulerGroups[2].items
      : nilaiGroup === 'dpl'
      ? CURRICULUM.dplItems
      : [];

  return (
    <>
      <header className="app-topbar">
        <div className="topbar-inner">
          <div className="brand-row">
            <div className="brand-left">
              <img
                src={state.sekolah.logoDataUrl || '/logo-default.png'}
                alt="Logo Sekolah"
                className="brand-logo"
              />
              <div>
                <h1 className="brand-title">
                  {state.sekolah.nama || 'Aplikasi Raport PAUD'}{' '}
                  <span className="brand-tag">
                    {mode === 'cloud' ? `• NPSN ${activeNpsn}` : '• Mode Demo'}
                  </span>
                </h1>
                <div className="brand-sub">
                  Kurikulum Merdeka &bull; Tahun Pelajaran {state.sekolah.tahunAjaran || '-'} &bull;{' '}
                  Semester {state.sekolah.semester || '-'}
                </div>
              </div>
            </div>

            <div className="brand-actions">
              <span className="save-status">{saveLabel}</span>
              {mode === 'cloud' && (
                <button
                  type="button"
                  className="btn btn-soft btn-sm"
                  onClick={() => void saveToCloudNow(state)}
                >
                  Simpan Cloud
                </button>
              )}
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setCheckIssues(periksaSemuaData(state))}
              >
                Periksa Data
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={handleBackupJson}>
                Backup JSON
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => importInputRef.current?.click()}
              >
                Impor JSON
              </button>
              <input
                ref={importInputRef}
                type="file"
                accept="application/json"
                style={{ display: 'none' }}
                onChange={handleImportJsonFile}
              />
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => void handleLogout()}
              >
                {mode === 'cloud' ? 'Keluar' : 'Masuk NPSN'}
              </button>
            </div>
          </div>

          <nav className="nav-tabs" aria-label="Menu Utama">
            {(
              [
                ['beranda', '1. Beranda'],
                ['sekolah', '2. Sekolah'],
                ['murid', '3. Murid'],
                ['nilai', '4. Nilai'],
                ['bank', '5. Bank Kalimat'],
                ['pratinjau', '6. Pratinjau & Cetak'],
              ] as [TabKey, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`nav-tab${tab === key ? ' active' : ''}`}
                onClick={() => setTab(key)}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {mode === 'demo' && (
        <div className="demo-strip">
          <div className="demo-strip-inner">
            <span>
              <strong>Mode Demo Aktif</strong> — Data contoh tersimpan lokal di browser ini. Untuk
              menyimpan ke database Cloud Supabase per sekolah, masuk menggunakan NPSN &amp; PIN.
            </span>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-outline btn-sm" onClick={handleResetDemo}>
                Reset Demo
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => void handleLogout()}
              >
                Masuk dengan NPSN
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="app-main">
        {/* ==================== 1. BERANDA ==================== */}
        {tab === 'beranda' && (
          <>
            <div className="grid-4" style={{ marginBottom: 18 }}>
              <div className="kpi-card">
                <div className="kpi-label">Jumlah Murid</div>
                <div className="kpi-val">{filteredStudents.length}</div>
                <div className="kpi-sub">
                  {filterKelompok === 'ALL'
                    ? `${kelompokList.length || 1} kelas / kelompok`
                    : `Filter: Kelas ${filterKelompok}`}
                </div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Nilai Lengkap</div>
                <div className="kpi-val">
                  {lengkapCount} / {filteredStudents.length}
                </div>
                <div className="kpi-sub">27 aspek + pertumbuhan</div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Bank Kalimat</div>
                <div className="kpi-val">{state.bank.length}</div>
                <div className="kpi-sub">Template deskripsi otomatis</div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Penyimpanan</div>
                <div className="kpi-val" style={{ fontSize: 19 }}>
                  {mode === 'cloud' ? 'Cloud Supabase' : 'Demo Lokal'}
                </div>
                <div className="kpi-sub">
                  {mode === 'cloud' ? `NPSN ${activeNpsn}` : 'Tersimpan di browser'}
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Langkah Cepat</h2>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                  <div className="toolbar-select-zoom">
                    <CustomSelect
                      value={filterKelompok}
                      options={kelompokFilterOptions}
                      onChange={setFilterKelompok}
                    />
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() =>
                      setStudentModal({ idx: -1, draft: createEmptyMurid(defaultNewKelompok) })
                    }
                  >
                    + Tambah Murid
                  </button>
                  <button
                    type="button"
                    className="btn btn-soft btn-sm"
                    onClick={() => setTab('nilai')}
                  >
                    Input Nilai
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setTab('sekolah')}
                  >
                    Atur Identitas Sekolah
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setTab('pratinjau')}
                  >
                    Pratinjau &amp; Cetak 7 Halaman
                  </button>
                </div>
              </div>

              {filteredStudents.length === 0 ? (
                <p style={{ margin: 0, color: 'var(--muted)' }}>
                  Belum ada data murid pada filter ini. Klik <strong>+ Tambah Murid</strong> atau
                  buka tab <strong>3. Murid</strong>.
                </p>
              ) : (
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>No</th>
                        <th>Nama Murid</th>
                        <th>Kelas</th>
                        <th>Panggilan</th>
                        <th>NISN</th>
                        <th>Usia</th>
                        <th>Status Nilai</th>
                        <th>Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredStudents.map(({ murid: m, idx, kelompok }, pos) => {
                        const status = hitungStatusMurid(state, idx);
                        return (
                          <tr key={m.id || idx}>
                            <td>{pos + 1}</td>
                            <td>
                              <strong>{m.nama || '(Tanpa Nama)'}</strong>
                            </td>
                            <td>{kelompok || '-'}</td>
                            <td>{m.panggilan || '-'}</td>
                            <td>{m.nisn || '-'}</td>
                            <td>{hitungUsia(m.tanggalLahir, state.sekolah.tanggal) || '-'}</td>
                            <td>
                              <span
                                className={`status-text ${
                                  status === 'Lengkap' ? 'status-ok' : 'status-warn'
                                }`}
                              >
                                {status}
                              </span>
                            </td>
                            <td>
                              <div style={{ display: 'flex', gap: 6 }}>
                                <button
                                  type="button"
                                  className="btn btn-soft btn-sm"
                                  onClick={() => {
                                    setSelectedStudentIdx(idx);
                                    setTab('nilai');
                                  }}
                                >
                                  Nilai
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-outline btn-sm"
                                  onClick={() => {
                                    setSelectedStudentIdx(idx);
                                    setTab('pratinjau');
                                  }}
                                >
                                  Pratinjau
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}

        {/* ==================== 2. SEKOLAH ==================== */}
        {tab === 'sekolah' && (
          <>
            <div className="grid-2">
              <div className="card">
                <div className="card-header">
                  <h2 className="card-title">Identitas Satuan PAUD</h2>
                </div>
                <div className="form-group">
                  <label className="form-label">Nama Satuan PAUD</label>
                  <input
                    className="input"
                    value={state.sekolah.nama}
                    onChange={(e) => updateSekolah({ nama: e.target.value })}
                    placeholder="Contoh: PAUD AN-NURHIKMAH"
                  />
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">NPSN</label>
                    <input
                      className={`input${mode === 'cloud' ? ' input-readonly' : ''}`}
                      value={state.sekolah.npsn}
                      readOnly={mode === 'cloud'}
                      onChange={(e) => updateSekolah({ npsn: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Kode Pos</label>
                    <input
                      className="input"
                      value={state.sekolah.kodePos}
                      onChange={(e) => updateSekolah({ kodePos: e.target.value })}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Alamat (Jalan / Dusun)</label>
                  <input
                    className="input"
                    value={state.sekolah.alamat}
                    onChange={(e) => updateSekolah({ alamat: e.target.value })}
                  />
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Desa / Kelurahan</label>
                    <input
                      className="input"
                      value={state.sekolah.desa}
                      onChange={(e) => updateSekolah({ desa: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Kecamatan</label>
                    <input
                      className="input"
                      value={state.sekolah.kecamatan}
                      onChange={(e) => updateSekolah({ kecamatan: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Kabupaten / Kota</label>
                    <input
                      className="input"
                      value={state.sekolah.kabupaten}
                      onChange={(e) => updateSekolah({ kabupaten: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Provinsi</label>
                    <input
                      className="input"
                      value={state.sekolah.provinsi}
                      onChange={(e) => updateSekolah({ provinsi: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid-3">
                  <div className="form-group">
                    <label className="form-label">Telepon / HP</label>
                    <input
                      className="input"
                      value={state.sekolah.telp}
                      onChange={(e) => updateSekolah({ telp: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input
                      className="input"
                      value={state.sekolah.email}
                      onChange={(e) => updateSekolah({ email: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Website</label>
                    <input
                      className="input"
                      value={state.sekolah.web}
                      onChange={(e) => updateSekolah({ web: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div>
                <div className="card">
                  <div className="card-header">
                    <h2 className="card-title">Periode Raport &amp; Pejabat</h2>
                  </div>
                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">Tahun Pelajaran</label>
                      <input
                        className="input"
                        value={state.sekolah.tahunAjaran}
                        onChange={(e) => updateSekolah({ tahunAjaran: e.target.value })}
                        placeholder="2026/2027"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Semester</label>
                      <CustomSelect
                        value={state.sekolah.semester}
                        options={[
                          { value: '1 (Ganjil)', label: '1 (Ganjil)' },
                          { value: '2 (Genap)', label: '2 (Genap)' },
                        ]}
                        onChange={(v) => updateSekolah({ semester: v })}
                      />
                    </div>
                  </div>
                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">Fase</label>
                      <input
                        className="input"
                        value={state.sekolah.fase}
                        onChange={(e) => updateSekolah({ fase: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Kelompok / Kelas Default</label>
                      <input
                        className="input"
                        value={state.sekolah.kelompok}
                        onChange={(e) => updateSekolah({ kelompok: e.target.value })}
                        placeholder="Contoh: A"
                      />
                      <div className="form-hint">
                        Kelas masing-masing murid (A, B, C, A-1, B-1, dsb.) dapat diatur per murid di tab 3. Murid.
                      </div>
                    </div>
                  </div>
                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">Tempat Penulisan</label>
                      <input
                        className="input"
                        value={state.sekolah.tempat}
                        onChange={(e) => updateSekolah({ tempat: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Tanggal Raport</label>
                      <input
                        type="date"
                        className="input"
                        value={state.sekolah.tanggal}
                        onChange={(e) => updateSekolah({ tanggal: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">Kepala PAUD</label>
                      <input
                        className="input"
                        value={state.sekolah.kepsek}
                        onChange={(e) => updateSekolah({ kepsek: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">NIP Kepala (opsional)</label>
                      <input
                        className="input"
                        value={state.sekolah.nip}
                        onChange={(e) => updateSekolah({ nip: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Guru Kelompok</label>
                    <input
                      className="input"
                      value={state.sekolah.guru}
                      onChange={(e) => updateSekolah({ guru: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Nama Kegiatan Kokurikuler (8 DPL)</label>
                    <input
                      className="input"
                      value={state.sekolah.namaProjek}
                      onChange={(e) => updateSekolah({ namaProjek: e.target.value })}
                      placeholder="Contoh: Proyek Aku Cinta Lingkungan"
                    />
                  </div>
                </div>

                <div className="card">
                  <div className="card-header">
                    <h2 className="card-title">Logo Satuan PAUD</h2>
                  </div>
                  <div className="logo-box">
                    {state.sekolah.logoDataUrl ? (
                      <img
                        src={state.sekolah.logoDataUrl}
                        alt="Logo Sekolah"
                        className="logo-preview"
                      />
                    ) : (
                      <p style={{ margin: '0 0 12px', color: 'var(--muted)' }}>
                        Belum ada logo sekolah.
                      </p>
                    )}
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <label className="btn btn-soft btn-sm" style={{ cursor: 'pointer' }}>
                        Unggah Logo Baru
                        <input
                          type="file"
                          accept="image/*"
                          style={{ display: 'none' }}
                          onChange={async (e) => {
                            const f = e.target.files?.[0];
                            e.target.value = '';
                            if (!f) return;
                            try {
                              const dataUrl = await readImageResized(f, 360);
                              updateSekolah({ logoDataUrl: dataUrl });
                              showToast('Logo sekolah berhasil diperbarui.');
                            } catch {
                              showToast('Gagal memproses file gambar.');
                            }
                          }}
                        />
                      </label>
                      {state.sekolah.logoDataUrl && (
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => updateSekolah({ logoDataUrl: '' })}
                        >
                          Hapus Logo
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Bagian Raport yang Ditampilkan &amp; Judul Tabel</h2>
              </div>
              {(
                [
                  ['nab', 'Elemen Nilai Agama dan Budi Pekerti'],
                  ['jd', 'Elemen Jati Diri'],
                  ['ls', 'Elemen Dasar-Dasar Literasi & STEAM'],
                  ['projek', 'Kokurikuler: 8 Dimensi Profil Lulusan'],
                  ['g7', 'Kokurikuler: 7 Kebiasaan Murid Indonesia Hebat'],
                ] as [keyof SekolahData['tampil'], string][]
              ).map(([k, desc]) => (
                <div className="switch-row" key={k}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 220 }}>
                    <CustomSwitch
                      checked={state.sekolah.tampil[k] !== false}
                      onChange={(checked) =>
                        updateSekolah({ tampil: { ...state.sekolah.tampil, [k]: checked } })
                      }
                      ariaLabel={desc}
                    />
                    <strong>{desc}</strong>
                  </div>
                  <input
                    className="input switch-title-input"
                    value={state.sekolah.label[k] || ''}
                    onChange={(e) =>
                      updateSekolah({ label: { ...state.sekolah.label, [k]: e.target.value } })
                    }
                  />
                </div>
              ))}

              <div className="switch-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <CustomSwitch
                    checked={state.sekolah.autoG7 !== false}
                    onChange={(checked) => updateSekolah({ autoG7: checked })}
                    ariaLabel="Isi otomatis refleksi dan tindak lanjut 7 Kebiasaan"
                  />
                  <span>
                    <strong>Isi Otomatis Refleksi &amp; Tindak Lanjut 7 Kebiasaan</strong> dari Bank
                    Kalimat
                  </span>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Keterangan Skala &amp; Label Capaian 7 Kebiasaan</h2>
              </div>
              <div className="grid-2">
                <div>
                  <h3 style={{ margin: '0 0 10px', fontSize: 13.5 }}>Keterangan Skala (Hal 7)</h3>
                  {LEVELS.map((lv) => (
                    <div className="form-group" key={`skala-${lv}`}>
                      <label className="form-label">{lv}</label>
                      <input
                        className="input"
                        value={state.sekolah.skala[lv] || ''}
                        onChange={(e) =>
                          updateSekolah({
                            skala: { ...state.sekolah.skala, [lv]: e.target.value },
                          })
                        }
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <h3 style={{ margin: '0 0 10px', fontSize: 13.5 }}>
                    Label Capaian 7 Kebiasaan (Hal 6)
                  </h3>
                  {LEVELS.map((lv) => (
                    <div className="form-group" key={`g7-${lv}`}>
                      <label className="form-label">Level {lv}</label>
                      <input
                        className="input"
                        value={state.sekolah.g7Label[lv] || ''}
                        onChange={(e) =>
                          updateSekolah({
                            g7Label: { ...state.sekolah.g7Label, [lv]: e.target.value },
                          })
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* ==================== 3. MURID ==================== */}
        {tab === 'murid' && (
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">
                Daftar Murid ({filteredStudents.length}
                {filterKelompok !== 'ALL' ? ` dari ${state.murid.length}` : ''})
              </h2>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                <div className="toolbar-select-zoom">
                  <CustomSelect
                    value={filterKelompok}
                    options={kelompokFilterOptions}
                    onChange={setFilterKelompok}
                  />
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() =>
                    setStudentModal({ idx: -1, draft: createEmptyMurid(defaultNewKelompok) })
                  }
                >
                  + Tambah Murid
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    setBulkText('');
                    setBulkModalOpen(true);
                  }}
                >
                  Tempel dari Excel
                </button>
              </div>
            </div>

            {filteredStudents.length === 0 ? (
              <p style={{ margin: 0, color: 'var(--muted)' }}>
                Belum ada murid pada kelas ini. Tambahkan murid satu per satu atau tempel langsung
                dari Excel.
              </p>
            ) : (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>No</th>
                      <th>Nama Lengkap</th>
                      <th>Kelas / Kelompok</th>
                      <th>Panggilan</th>
                      <th>NISN</th>
                      <th>JK</th>
                      <th>Orang Tua</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map(({ murid: m, idx, kelompok }, pos) => {
                      const status = hitungStatusMurid(state, idx);
                      return (
                        <tr key={m.id || idx}>
                          <td>{pos + 1}</td>
                          <td>
                            <strong>{m.nama || '(Tanpa Nama)'}</strong>
                          </td>
                          <td>{kelompok || '-'}</td>
                          <td>{m.panggilan || '-'}</td>
                          <td>{m.nisn || '-'}</td>
                          <td>{m.jk || '-'}</td>
                          <td>{[m.namaAyah, m.namaIbu].filter(Boolean).join(' / ') || '-'}</td>
                          <td>
                            <span
                              className={`status-text ${
                                status === 'Lengkap' ? 'status-ok' : 'status-warn'
                              }`}
                            >
                              {status}
                            </span>
                          </td>
                          <td>
                            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                              <button
                                type="button"
                                className="btn btn-outline btn-sm"
                                onClick={() =>
                                  setStudentModal({
                                    idx,
                                    draft: {
                                      ...(JSON.parse(JSON.stringify(m)) as MuridData),
                                      kelompok: kelompok,
                                    },
                                  })
                                }
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="btn btn-soft btn-sm"
                                onClick={() => {
                                  setSelectedStudentIdx(idx);
                                  setTab('nilai');
                                }}
                              >
                                Nilai
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                onClick={() => {
                                  setCustomDialog({
                                    mode: 'confirm',
                                    title: 'Hapus Data Murid',
                                    message: `Hapus murid "${m.nama || 'ini'}" beserta seluruh nilai raportnya?`,
                                    confirmText: 'Ya, Hapus',
                                    cancelText: 'Batal',
                                    tone: 'danger',
                                    onConfirm: () => {
                                      updateState((prev) => ({
                                        ...prev,
                                        murid: prev.murid.filter((_, i) => i !== idx),
                                      }));
                                      showToast('Data murid dihapus.');
                                    },
                                  });
                                }}
                              >
                                Hapus
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ==================== 4. NILAI ==================== */}
        {tab === 'nilai' && (
          <>
            {state.murid.length === 0 ? (
              <div className="card">
                <p style={{ margin: 0, color: 'var(--muted)' }}>
                  Tambahkan data murid terlebih dahulu di tab <strong>3. Murid</strong> sebelum
                  mengisi penilaian.
                </p>
              </div>
            ) : (
              <>
                <div className="preview-toolbar">
                  <div className="preview-nav">
                    <div className="lvl-group">
                      <button
                        type="button"
                        className={`lvl-btn${nilaiMode === 'fokus' ? ' active' : ''}`}
                        onClick={() => setNilaiMode('fokus')}
                      >
                        Fokus 1 Anak
                      </button>
                      <button
                        type="button"
                        className={`lvl-btn${nilaiMode === 'tabel' ? ' active' : ''}`}
                        onClick={() => setNilaiMode('tabel')}
                      >
                        Tabel Semua Anak
                      </button>
                    </div>

                    <div className="toolbar-select-zoom">
                      <CustomSelect
                        value={filterKelompok}
                        options={kelompokFilterOptions}
                        onChange={setFilterKelompok}
                      />
                    </div>

                    {nilaiMode === 'fokus' && filteredStudents.length > 0 && (
                      <div className="toolbar-student-group">
                        <div className="toolbar-select-student">
                          <CustomSelect
                            value={String(selectedStudentIdx)}
                            options={studentSelectOptions}
                            onChange={(v) => setSelectedStudentIdx(Number(v))}
                          />
                        </div>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          disabled={activeFilterPos <= 0}
                          onClick={() => {
                            if (activeFilterPos > 0) {
                              setSelectedStudentIdx(filteredStudents[activeFilterPos - 1].idx);
                            }
                          }}
                        >
                          &lsaquo;
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          disabled={activeFilterPos < 0 || activeFilterPos >= filteredStudents.length - 1}
                          onClick={() => {
                            if (activeFilterPos >= 0 && activeFilterPos < filteredStudents.length - 1) {
                              setSelectedStudentIdx(filteredStudents[activeFilterPos + 1].idx);
                            }
                          }}
                        >
                          &rsaquo;
                        </button>
                      </div>
                    )}
                  </div>

                  {nilaiMode === 'fokus' && currentMurid && (
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                      <span
                        className={`status-text ${
                          hitungStatusMurid(state, selectedStudentIdx) === 'Lengkap'
                            ? 'status-ok'
                            : 'status-warn'
                        }`}
                      >
                        Status: {hitungStatusMurid(state, selectedStudentIdx)}
                      </span>
                      <button
                        type="button"
                        className="btn btn-soft btn-sm"
                        onClick={() => fillAllBshForStudent(selectedStudentIdx)}
                      >
                        Isi Kosong = BSH
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => setTab('pratinjau')}
                      >
                        Lihat Raport
                      </button>
                    </div>
                  )}
                </div>

                {/* Keterangan Skala BB, MB, BSH, BSB */}
                <div className="skala-legend">
                  <span className="skala-legend-title">Keterangan:</span>
                  {LEVELS.map((code) => (
                    <span key={code} className="skala-legend-item">
                      <strong className={`lvl-code lvl-code-${code}`}>{code}</strong> ={' '}
                      {state.sekolah.skala?.[code] || CURRICULUM.levelMeta[code].short}
                    </span>
                  ))}
                </div>

                {/* Sub-tab kelompok 27 penilaian */}
                <div style={{ marginBottom: 14 }}>
                  <div className="nav-tabs">
                    {(
                      [
                        ['nab', 'Nilai Agama & Budi Pekerti (3)'],
                        ['jd', 'Jati Diri (3)'],
                        ['ls', 'Literasi & STEAM (6)'],
                        ['dpl', '8 Dimensi Profil Lulusan (8)'],
                        ['g7', '7 Kebiasaan Hebat (7)'],
                      ] as [NilaiGroupKey, string][]
                    ).map(([gKey, gLbl]) => (
                      <button
                        key={gKey}
                        type="button"
                        className={`nav-tab${nilaiGroup === gKey ? ' active' : ''}`}
                        onClick={() => setNilaiGroup(gKey)}
                      >
                        {gLbl}
                      </button>
                    ))}
                  </div>
                </div>

                {nilaiMode === 'fokus' && currentMurid && (
                  <>
                    <div className="card">
                      <div className="card-header">
                        <h2 className="card-title">
                          Pertumbuhan, Kehadiran &amp; Refleksi — {currentMurid.nama || '(Tanpa Nama)'}
                        </h2>
                      </div>
                      <div className="grid-4">
                        <div className="form-group">
                          <label className="form-label">Berat Badan (kg)</label>
                          <input
                            className="input"
                            value={currentMurid.nilai.bbKg}
                            onChange={(e) =>
                              setMuridField(selectedStudentIdx, (m) => ({
                                ...m,
                                nilai: { ...m.nilai, bbKg: e.target.value },
                              }))
                            }
                            placeholder="Contoh: 18"
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Tinggi Badan (cm)</label>
                          <input
                            className="input"
                            value={currentMurid.nilai.tbCm}
                            onChange={(e) =>
                              setMuridField(selectedStudentIdx, (m) => ({
                                ...m,
                                nilai: { ...m.nilai, tbCm: e.target.value },
                              }))
                            }
                            placeholder="Contoh: 108"
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Sakit / Izin (hari)</label>
                          <div style={{ display: 'flex', gap: 6 }}>
                            <input
                              className="input"
                              value={currentMurid.nilai.sakit}
                              onChange={(e) =>
                                setMuridField(selectedStudentIdx, (m) => ({
                                  ...m,
                                  nilai: { ...m.nilai, sakit: e.target.value },
                                }))
                              }
                              placeholder="Sakit"
                            />
                            <input
                              className="input"
                              value={currentMurid.nilai.izin}
                              onChange={(e) =>
                                setMuridField(selectedStudentIdx, (m) => ({
                                  ...m,
                                  nilai: { ...m.nilai, izin: e.target.value },
                                }))
                              }
                              placeholder="Izin"
                            />
                          </div>
                        </div>
                        <div className="form-group">
                          <label className="form-label">Tanpa Keterangan (hari)</label>
                          <input
                            className="input"
                            value={currentMurid.nilai.alpa}
                            onChange={(e) =>
                              setMuridField(selectedStudentIdx, (m) => ({
                                ...m,
                                nilai: { ...m.nilai, alpa: e.target.value },
                              }))
                            }
                            placeholder="0"
                          />
                        </div>
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Refleksi Orang Tua / Wali (opsional)</label>
                        <textarea
                          className="textarea"
                          rows={2}
                          value={currentMurid.nilai.refleksi}
                          onChange={(e) =>
                            setMuridField(selectedStudentIdx, (m) => ({
                              ...m,
                              nilai: { ...m.nilai, refleksi: e.target.value },
                            }))
                          }
                          placeholder="Kosongkan jika diisi tulisan tangan orang tua setelah dicetak."
                        />
                      </div>
                    </div>

                    <div className="card">
                      <div className="card-header">
                        <h2 className="card-title">Penilaian Capaian</h2>
                      </div>

                      {nilaiGroup !== 'g7'
                        ? currentNilaiItems.map((item) => {
                            const lv = (currentMurid.nilai.level[item.key] || '') as OptionalLevelCode;
                            const previewText = getDeskripsiAspek(state, selectedStudentIdx, item.key);
                            const customNote = currentMurid.nilai.catatan[item.key] || '';
                            return (
                              <div className="assess-row" key={item.key}>
                                <div className="assess-top">
                                  <div>
                                    <div className="assess-title">{item.title}</div>
                                    <div className="form-hint" style={{ marginTop: 2 }}>
                                      {item.desc}
                                    </div>
                                  </div>
                                  <div className="lvl-group">
                                    {LEVELS.map((code) => (
                                      <button
                                        key={code}
                                        type="button"
                                        className={`lvl-btn${lv === code ? ' active' : ''}`}
                                        onClick={() => setMuridLevel(selectedStudentIdx, item.key, code)}
                                      >
                                        {code}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                                {previewText && <div className="assess-preview">{previewText}</div>}
                                <input
                                  className="input assess-catatan"
                                  value={customNote}
                                  onChange={(e) =>
                                    setMuridCatatan(selectedStudentIdx, item.key, e.target.value)
                                  }
                                  placeholder="Catatan khusus guru (kosongkan untuk memakai kalimat otomatis dari Bank Kalimat)"
                                />
                              </div>
                            );
                          })
                        : CURRICULUM.g7Items.map((g) => {
                            const lv = (currentMurid.nilai.level[g.key] || '') as OptionalLevelCode;
                            const res = getG7Item(state, selectedStudentIdx, g.key);
                            return (
                              <div className="assess-row" key={g.key}>
                                <div className="assess-top">
                                  <div className="assess-title">
                                    {g.no}. {g.title}
                                  </div>
                                  <div className="lvl-group">
                                    {LEVELS.map((code) => (
                                      <button
                                        key={code}
                                        type="button"
                                        className={`lvl-btn${lv === code ? ' active' : ''}`}
                                        onClick={() => setMuridLevel(selectedStudentIdx, g.key, code)}
                                      >
                                        {code}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                                {lv && (
                                  <div className="assess-preview">
                                    <div>
                                      <strong>Capaian:</strong> {res.capaian}
                                    </div>
                                    {res.refleksi && (
                                      <div style={{ marginTop: 3 }}>
                                        <strong>Refleksi:</strong> {res.refleksi}
                                      </div>
                                    )}
                                    {res.tindakLanjut && (
                                      <div style={{ marginTop: 3 }}>
                                        <strong>Tindak Lanjut:</strong> {res.tindakLanjut}
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                    </div>
                  </>
                )}

                {nilaiMode === 'tabel' && (
                  <div className="card">
                    <div className="card-header">
                      <h2 className="card-title">Input Cepat Tabel Semua Murid</h2>
                    </div>
                    <div className="table-wrap">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>No</th>
                            <th>Nama Murid</th>
                            {(nilaiGroup === 'g7'
                              ? CURRICULUM.g7Items.map((x) => ({ key: x.key, label: x.title }))
                              : currentNilaiItems.map((x) => ({
                                  key: x.key,
                                  label: x.short || x.title,
                                }))
                            ).map((col) => (
                              <th key={col.key}>{col.label}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {filteredStudents.map(({ murid: m, idx: mIdx, kelompok }, pos) => (
                            <tr key={m.id || mIdx}>
                              <td>{pos + 1}</td>
                              <td>
                                <strong>{m.nama || '(Tanpa Nama)'}</strong>
                                {kelompok ? ` (${kelompok})` : ''}
                              </td>
                              {(nilaiGroup === 'g7'
                                ? CURRICULUM.g7Items.map((x) => x.key)
                                : currentNilaiItems.map((x) => x.key)
                              ).map((aspekKey) => {
                                const val = (m.nilai.level[aspekKey] || '') as OptionalLevelCode;
                                return (
                                  <td key={aspekKey} style={{ minWidth: 96 }}>
                                    <CustomSelect
                                      value={val}
                                      options={[
                                        { value: '', label: '-' },
                                        ...LEVELS.map((l) => ({ value: l, label: l })),
                                      ]}
                                      onChange={(v) =>
                                        setMuridLevel(mIdx, aspekKey, v as OptionalLevelCode)
                                      }
                                    />
                                  </td>
                                );
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </>
            )}
          </>
        )}

        {/* ==================== 5. BANK KALIMAT ==================== */}
        {tab === 'bank' && (
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">
                Bank Kalimat ({filteredBank.length} / {state.bank.length})
              </h2>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() =>
                    setBankModal({
                      idx: -1,
                      draft: {
                        aspek: CURRICULUM.allAspectList[0],
                        level: 'BSH',
                        kalimat: '',
                        tindakLanjut: '',
                      },
                    })
                  }
                >
                  + Tambah Kalimat
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    setCustomDialog({
                      mode: 'confirm',
                      title: 'Reset Bank Kalimat',
                      message:
                        'Kembalikan seluruh Bank Kalimat ke 264 template bawaan? Perubahan kustom pada bank kalimat akan diganti.',
                      confirmText: 'Ya, Reset 264 Bawaan',
                      cancelText: 'Batal',
                      tone: 'danger',
                      onConfirm: () => {
                        updateState((prev) => ({
                          ...prev,
                          bank: DEFAULT_BANK.map((b) => ({ ...b })),
                        }));
                        showToast('Bank Kalimat dikembalikan ke 264 template bawaan.');
                      },
                    });
                  }}
                >
                  Reset 264 Bawaan
                </button>
              </div>
            </div>

            <div className="grid-3" style={{ marginBottom: 14 }}>
              <CustomSelect
                value={bankFilterAspek}
                options={[
                  { value: 'ALL', label: 'Semua Aspek (27)' },
                  ...CURRICULUM.allAspectList.map((k) => ({ value: k, label: k })),
                ]}
                onChange={setBankFilterAspek}
              />
              <CustomSelect
                value={bankFilterLevel}
                options={[
                  { value: 'ALL', label: 'Semua Level (BB - BSB)' },
                  ...LEVELS.map((l) => ({ value: l, label: l })),
                ]}
                onChange={setBankFilterLevel}
              />
              <input
                className="input"
                placeholder="Cari kata kunci..."
                value={bankSearch}
                onChange={(e) => setBankSearch(e.target.value)}
              />
            </div>

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Aspek</th>
                    <th>Level</th>
                    <th>Kalimat Deskripsi / Refleksi</th>
                    <th>Tindak Lanjut (G7)</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBank.slice(0, 120).map(({ entry, idx }) => (
                    <tr key={`${entry.aspek}-${entry.level}-${idx}`}>
                      <td style={{ whiteSpace: 'nowrap', fontWeight: 600 }}>{entry.aspek}</td>
                      <td>
                        <span className={`lvl-code lvl-code-${entry.level}`}>{entry.level}</span>
                      </td>
                      <td>{entry.kalimat}</td>
                      <td>{entry.tindakLanjut || '-'}</td>
                      <td style={{ whiteSpace: 'nowrap' }}>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => setBankModal({ idx, draft: { ...entry } })}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => {
                              updateState((prev) => ({
                                ...prev,
                                bank: prev.bank.filter((_, i) => i !== idx),
                              }));
                              showToast('Entri bank kalimat dihapus.');
                            }}
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filteredBank.length > 120 && (
              <p className="form-hint" style={{ marginTop: 8 }}>
                Menampilkan 120 dari {filteredBank.length} kalimat. Gunakan filter Aspek/Level untuk
                menyaring lebih spesifik.
              </p>
            )}
          </div>
        )}

        {/* ==================== 6. PRATINJAU & CETAK ==================== */}
        {tab === 'pratinjau' && (
          <>
            {state.murid.length === 0 ? (
              <div className="card">
                <p style={{ margin: 0, color: 'var(--muted)' }}>
                  Belum ada murid untuk ditampilkan di pratinjau. Tambahkan murid di tab{' '}
                  <strong>3. Murid</strong>.
                </p>
              </div>
            ) : (
              <>
                <div className="preview-toolbar">
                  <div className="preview-nav">
                    <div className="toolbar-select-zoom">
                      <CustomSelect
                        value={filterKelompok}
                        options={kelompokFilterOptions}
                        onChange={setFilterKelompok}
                      />
                    </div>
                    <div className="toolbar-student-group">
                      <div className="toolbar-select-student">
                        <CustomSelect
                          value={String(selectedStudentIdx)}
                          options={studentSelectOptions}
                          onChange={(v) => setSelectedStudentIdx(Number(v))}
                        />
                      </div>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        disabled={activeFilterPos <= 0}
                        onClick={() => {
                          if (activeFilterPos > 0) {
                            setSelectedStudentIdx(filteredStudents[activeFilterPos - 1].idx);
                          }
                        }}
                      >
                        &lsaquo;
                      </button>
                      <span className="preview-counter">
                        {activeFilterPos >= 0 ? activeFilterPos + 1 : 0} / {filteredStudents.length}
                      </span>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        disabled={activeFilterPos < 0 || activeFilterPos >= filteredStudents.length - 1}
                        onClick={() => {
                          if (activeFilterPos >= 0 && activeFilterPos < filteredStudents.length - 1) {
                            setSelectedStudentIdx(filteredStudents[activeFilterPos + 1].idx);
                          }
                        }}
                      >
                        &rsaquo;
                      </button>
                    </div>
                    <div className="toolbar-select-zoom">
                      <CustomSelect
                        value={previewZoom}
                        options={[
                          { value: 'auto', label: `Pas Layar (${Math.round(autoScale * 100)}%)` },
                          { value: '0.65', label: 'Zoom 65%' },
                          { value: '0.8', label: 'Zoom 80%' },
                          { value: '0.9', label: 'Zoom 90%' },
                          { value: '1', label: 'Zoom 100%' },
                          { value: '1.15', label: 'Zoom 115%' },
                        ]}
                        onChange={setPreviewZoom}
                      />
                    </div>
                  </div>

                  <div className="preview-actions">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      disabled={Boolean(pdfBusy)}
                      onClick={() => void handleDownloadPdfCurrent()}
                    >
                      {pdfBusy || 'Download PDF'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-soft btn-sm"
                      disabled={Boolean(pdfBusy)}
                      onClick={() => void handleDownloadPdfAll()}
                    >
                      Download PDF {batchLabel}
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={handlePrintCurrent}
                    >
                      Cetak
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={handlePrintAll}
                    >
                      Cetak {batchLabel}
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={handleWordCurrent}
                    >
                      Word (.doc)
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={handleWordAll}
                    >
                      Word {batchLabel}
                    </button>
                  </div>
                </div>

                <div className="preview-canvas" ref={previewCanvasRef}>
                  <div
                    className="preview-zoom-inner"
                    style={
                      {
                        zoom: previewZoom === 'auto' ? autoScale : Number(previewZoom),
                      } as React.CSSProperties
                    }
                    dangerouslySetInnerHTML={{ __html: previewHtml }}
                  />
                </div>
              </>
            )}
          </>
        )}
      </main>

      {/* ==================== MODAL TAMBAH / EDIT MURID ==================== */}
      {studentModal && (
        <div className="modal-backdrop" onClick={() => setStudentModal(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3 className="modal-title">
                {studentModal.idx === -1 ? 'Tambah Murid Baru' : 'Edit Data Murid'}
              </h3>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setStudentModal(null)}
              >
                Tutup
              </button>
            </div>
            <div className="modal-body">
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Nama Lengkap *</label>
                  <input
                    className="input"
                    value={studentModal.draft.nama}
                    onChange={(e) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, nama: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Nama Panggilan</label>
                  <input
                    className="input"
                    value={studentModal.draft.panggilan}
                    onChange={(e) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, panggilan: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Kelompok / Kelas</label>
                  <input
                    className="input"
                    list="kelompok-suggestions"
                    placeholder="Contoh: A, B, C, A-1, B-1"
                    value={studentModal.draft.kelompok || ''}
                    onChange={(e) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, kelompok: e.target.value },
                      })
                    }
                  />
                  <datalist id="kelompok-suggestions">
                    {Array.from(new Set(['A', 'B', 'C', 'A-1', 'A-2', 'B-1', 'B-2', ...kelompokList])).map(
                      (k) => (
                        <option key={k} value={k} />
                      )
                    )}
                  </datalist>
                </div>
                <div className="form-group">
                  <label className="form-label">NISN / NIS</label>
                  <input
                    className="input"
                    value={studentModal.draft.nisn}
                    onChange={(e) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, nisn: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">NIK</label>
                  <input
                    className="input"
                    value={studentModal.draft.nik}
                    onChange={(e) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, nik: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Jenis Kelamin</label>
                  <CustomSelect
                    value={studentModal.draft.jk}
                    options={[
                      { value: 'Perempuan', label: 'Perempuan' },
                      { value: 'Laki-laki', label: 'Laki-laki' },
                    ]}
                    onChange={(v) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, jk: v },
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Agama</label>
                  <input
                    className="input"
                    value={studentModal.draft.agama}
                    onChange={(e) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, agama: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Tempat Lahir</label>
                  <input
                    className="input"
                    value={studentModal.draft.tempatLahir}
                    onChange={(e) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, tempatLahir: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Tanggal Lahir</label>
                  <input
                    type="date"
                    className="input"
                    value={studentModal.draft.tanggalLahir}
                    onChange={(e) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, tanggalLahir: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Anak ke</label>
                  <input
                    className="input"
                    value={studentModal.draft.anakKe}
                    onChange={(e) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, anakKe: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">No. HP Orang Tua</label>
                  <input
                    className="input"
                    value={studentModal.draft.hpOrtu}
                    onChange={(e) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, hpOrtu: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Nama Ayah</label>
                  <input
                    className="input"
                    value={studentModal.draft.namaAyah}
                    onChange={(e) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, namaAyah: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Nama Ibu</label>
                  <input
                    className="input"
                    value={studentModal.draft.namaIbu}
                    onChange={(e) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, namaIbu: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Pekerjaan Ayah</label>
                  <input
                    className="input"
                    value={studentModal.draft.kerjaAyah}
                    onChange={(e) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, kerjaAyah: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Pekerjaan Ibu</label>
                  <input
                    className="input"
                    value={studentModal.draft.kerjaIbu}
                    onChange={(e) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, kerjaIbu: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Alamat</label>
                  <input
                    className="input"
                    value={studentModal.draft.alamat}
                    onChange={(e) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, alamat: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Desa / Kelurahan</label>
                  <input
                    className="input"
                    value={studentModal.draft.desa || ''}
                    onChange={(e) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, desa: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div className="grid-4">
                <div className="form-group">
                  <label className="form-label">Kode Pos</label>
                  <input
                    className="input"
                    value={studentModal.draft.kodePos}
                    onChange={(e) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, kodePos: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Kecamatan</label>
                  <input
                    className="input"
                    value={studentModal.draft.kecamatan}
                    onChange={(e) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, kecamatan: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Kabupaten / Kota</label>
                  <input
                    className="input"
                    value={studentModal.draft.kabupaten}
                    onChange={(e) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, kabupaten: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Provinsi</label>
                  <input
                    className="input"
                    value={studentModal.draft.provinsi}
                    onChange={(e) =>
                      setStudentModal({
                        ...studentModal,
                        draft: { ...studentModal.draft, provinsi: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Pas Foto 3x4 (opsional)</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  {studentModal.draft.fotoDataUrl && (
                    <img
                      src={studentModal.draft.fotoDataUrl}
                      alt="Pas Foto"
                      style={{ width: 48, height: 64, objectFit: 'cover', borderRadius: 8 }}
                    />
                  )}
                  <label className="btn btn-soft btn-sm" style={{ cursor: 'pointer' }}>
                    Unggah Foto
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        e.target.value = '';
                        if (!f) return;
                        try {
                          const dataUrl = await readImageResized(f, 320);
                          setStudentModal({
                            ...studentModal,
                            draft: { ...studentModal.draft, fotoDataUrl: dataUrl },
                          });
                        } catch {
                          showToast('Gagal memproses foto.');
                        }
                      }}
                    />
                  </label>
                  {studentModal.draft.fotoDataUrl && (
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        setStudentModal({
                          ...studentModal,
                          draft: { ...studentModal.draft, fotoDataUrl: '' },
                        })
                      }
                    >
                      Hapus Foto
                    </button>
                  )}
                </div>
              </div>
            </div>
            <div className="modal-foot">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setStudentModal(null)}
              >
                Batal
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  if (!studentModal.draft.nama.trim()) {
                    showToast('Nama lengkap murid wajib diisi.');
                    return;
                  }
                  if (studentModal.idx === -1) {
                    updateState((prev) => ({
                      ...prev,
                      murid: [...prev.murid, studentModal.draft],
                    }));
                    setSelectedStudentIdx(state.murid.length);
                    showToast('Murid baru ditambahkan.');
                  } else {
                    const targetIdx = studentModal.idx;
                    updateState((prev) => ({
                      ...prev,
                      murid: prev.murid.map((m, i) => (i === targetIdx ? studentModal.draft : m)),
                    }));
                    showToast('Data murid diperbarui.');
                  }
                  setStudentModal(null);
                }}
              >
                Simpan Murid
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL TEMPEL DARI EXCEL ==================== */}
      {bulkModalOpen && (
        <div className="modal-backdrop" onClick={() => setBulkModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3 className="modal-title">Tempel Daftar Murid dari Excel</h3>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setBulkModalOpen(false)}
              >
                Tutup
              </button>
            </div>
            <div className="modal-body">
              <p className="form-hint" style={{ marginTop: 0, lineHeight: 1.55 }}>
                Salin baris dari Excel (pisahkan kolom dengan Tab atau titik koma <code>;</code>).
                Jika baris pertama berupa judul kolom (header), kolom akan dikenali otomatis. Tanpa
                header, gunakan urutan berikut:
                <br />
                <code>
                  Nama Lengkap | Panggilan | NISN | NIK | L/P | Tempat Lahir | Tanggal Lahir |
                  Agama | Ayah | Ibu | HP | Alamat | Desa | Kecamatan | Kabupaten | Provinsi | Kode
                  Pos | Kelas
                </code>
                <br />
                <strong>Pembaruan otomatis:</strong> jika <strong>NIK</strong> atau{' '}
                <strong>NISN</strong> sudah ada, data murid tersebut akan diperbarui (tanpa membuat
                duplikat &amp; nilai yang sudah diisi tetap aman).
              </p>
              <textarea
                className="textarea"
                rows={8}
                value={bulkText}
                onChange={(e) => setBulkText(e.target.value)}
                placeholder="Tempel baris data murid di sini..."
              />
            </div>
            <div className="modal-foot">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setBulkModalOpen(false)}
              >
                Batal
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  const imported = parseBulkStudentsText(bulkText, defaultNewKelompok);
                  if (imported.length === 0) {
                    showToast('Tidak ada baris valid yang terbaca.');
                    return;
                  }
                  const merged = mergeImportedStudents(state.murid, imported);
                  updateState((prev) => ({
                    ...prev,
                    murid: mergeImportedStudents(prev.murid, imported).murid,
                  }));
                  setBulkModalOpen(false);
                  const parts: string[] = [];
                  if (merged.added > 0) parts.push(`${merged.added} murid baru ditambahkan`);
                  if (merged.updated > 0)
                    parts.push(`${merged.updated} murid diperbarui (NIK/NISN cocok)`);
                  showToast(parts.join(', ') || 'Data murid diperbarui.');
                }}
              >
                Impor Murid
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL BANK KALIMAT ==================== */}
      {bankModal && (
        <div className="modal-backdrop" onClick={() => setBankModal(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3 className="modal-title">
                {bankModal.idx === -1 ? 'Tambah Bank Kalimat' : 'Edit Bank Kalimat'}
              </h3>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setBankModal(null)}
              >
                Tutup
              </button>
            </div>
            <div className="modal-body">
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Aspek</label>
                  <CustomSelect
                    value={bankModal.draft.aspek}
                    options={CURRICULUM.allAspectList.map((k) => ({ value: k, label: k }))}
                    onChange={(v) =>
                      setBankModal({ ...bankModal, draft: { ...bankModal.draft, aspek: v } })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Level</label>
                  <CustomSelect
                    value={bankModal.draft.level}
                    options={LEVELS.map((l) => ({ value: l, label: l }))}
                    onChange={(v) =>
                      setBankModal({
                        ...bankModal,
                        draft: { ...bankModal.draft, level: v as LevelCode },
                      })
                    }
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">
                  Kalimat Deskripsi / Refleksi (gunakan {'{panggilan}'}, {'{nama}'}, {'{sekolah}'},{' '}
                  {'{projek}'})
                </label>
                <textarea
                  className="textarea"
                  rows={4}
                  value={bankModal.draft.kalimat}
                  onChange={(e) =>
                    setBankModal({
                      ...bankModal,
                      draft: { ...bankModal.draft, kalimat: e.target.value },
                    })
                  }
                />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Tindak Lanjut (khusus 7 Kebiasaan Hebat)</label>
                <textarea
                  className="textarea"
                  rows={2}
                  value={bankModal.draft.tindakLanjut}
                  onChange={(e) =>
                    setBankModal({
                      ...bankModal,
                      draft: { ...bankModal.draft, tindakLanjut: e.target.value },
                    })
                  }
                />
              </div>
            </div>
            <div className="modal-foot">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setBankModal(null)}
              >
                Batal
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  if (!bankModal.draft.kalimat.trim()) {
                    showToast('Kalimat wajib diisi.');
                    return;
                  }
                  if (bankModal.idx === -1) {
                    updateState((prev) => ({
                      ...prev,
                      bank: [bankModal.draft, ...prev.bank],
                    }));
                    showToast('Kalimat baru ditambahkan.');
                  } else {
                    const targetIdx = bankModal.idx;
                    updateState((prev) => ({
                      ...prev,
                      bank: prev.bank.map((b, i) => (i === targetIdx ? bankModal.draft : b)),
                    }));
                    showToast('Bank kalimat diperbarui.');
                  }
                  setBankModal(null);
                }}
              >
                Simpan Kalimat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL PERIKSA DATA ==================== */}
      {checkIssues !== null && (
        <div className="modal-backdrop" onClick={() => setCheckIssues(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3 className="modal-title">Hasil Pemeriksaan Data Raport</h3>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setCheckIssues(null)}
              >
                Tutup
              </button>
            </div>
            <div className="modal-body">
              {checkIssues.length === 0 ? (
                <p style={{ margin: 0, fontWeight: 600, color: 'var(--accent-dark)' }}>
                  Semua data lengkap dan siap dicetak! Tidak ditemukan masalah.
                </p>
              ) : (
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {checkIssues.map((issue, i) => (
                    <li key={i} style={{ marginBottom: 6 }}>
                      {issue}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="modal-foot">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setCheckIssues(null)}
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== CUSTOM ALERT / CONFIRM DIALOG ==================== */}
      <CustomDialog dialog={customDialog} onClose={() => setCustomDialog(null)} />

      {/* ==================== TOAST & PRINT MOUNT ==================== */}
      {toastMsg && (
        <div className="toast" role="status" aria-live="polite">
          <span className="toast-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="2" />
              <path d="M12 8v4m0 4h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
          <span className="toast-text">{toastMsg}</span>
          <button
            type="button"
            className="toast-close"
            aria-label="Tutup notifikasi"
            onClick={() => setToastMsg('')}
          >
            &times;
          </button>
        </div>
      )}
      <div id="print-mount" dangerouslySetInnerHTML={{ __html: printHtml }} />
    </>
  );
}
