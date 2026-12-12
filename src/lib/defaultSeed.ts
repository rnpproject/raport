import { DEFAULT_BANK } from './bankData';
import type { RaportState, SekolahData } from './types';

export const DEMO_SEED: RaportState = {
  version: 1,
  sekolah: {
  "nama": "PAUD AN-NURHIKMAH",
  "npsn": "32083244792",
  "alamat": "Dusun V ( Lima ) RT 026/RW 011",
  "desa": "Mampir",
  "kecamatan": "Cileungsi",
  "kabupaten": "Bogor",
  "provinsi": "Jawa Barat",
  "kodePos": "16820",
  "telp": "0851-3558-7584",
  "email": "paudalmuttaqien@gmail.com",
  "web": "",
  "kepsek": "INDRI LESTARI S.Pd",
  "nip": "",
  "guru": "IPAH",
  "kelompok": "A",
  "tahunAjaran": "2026/2027",
  "semester": "1 (Ganjil)",
  "tempat": "Cileungsi",
  "tanggal": "2026-12-18",
  "fase": "Fondasi",
  "namaProjek": "",
  "autoG7": true,
  "logoDataUrl": "",
  "tampil": {
    "nab": true,
    "jd": true,
    "ls": true,
    "projek": true,
    "g7": true
  },
  "label": {
    "nab": "Elemen Nilai Agama dan Budi Pekerti",
    "jd": "Elemen Jati Diri",
    "ls": "Elemen Dasar-Dasar Literasi, Matematika, Sains, Teknologi, Rekayasa, dan Seni",
    "projek": "a. Delapan Dimensi Profil Lulusan",
    "g7": "b. Tujuh Kebiasaan Murid Indonesia Hebat"
  },
  "skala": {
    "BB": "Belum Berkembang",
    "MB": "Mulai Berkembang",
    "BSH": "Berkembang Sesuai Harapan",
    "BSB": "Berkembang Sangat Baik"
  },
  "g7Label": {
    "BB": "Belum Terbiasa",
    "MB": "Sudah Cukup Terbiasa",
    "BSH": "Sudah Terbiasa",
    "BSB": "Sangat Terbiasa"
  }
},
  murid: [
  {
    "id": "m_1",
    "nama": "KHUSNUL KHOTIMAH",
    "panggilan": "",
    "nisn": "3201071107",
    "nik": "3201071107040005",
    "jk": "Perempuan",
    "tempatLahir": "Bogor",
    "tanggalLahir": "2000-11-07",
    "agama": "Islam",
    "anakKe": "",
    "namaAyah": "Tester",
    "namaIbu": "Tester",
    "kerjaAyah": "Tester",
    "kerjaIbu": "Tester",
    "hpOrtu": "0823982842",
    "alamat": "Tester",
    "kodePos": "16820",
    "kecamatan": "Cileungsi",
    "kabupaten": "Bogor",
    "provinsi": "Jawa barat",
    "fotoDataUrl": "",
    "nilai": {
      "bbKg": "",
      "tbCm": "",
      "sakit": "2",
      "izin": "2",
      "alpa": "1",
      "refleksi": "",
      "level": {
        "Nilai Agama": "BB",
        "Budi Pekerti": "BB",
        "Rasa Syukur": "BB",
        "Identitas Diri": "BB",
        "Sosial Emosional": "BB",
        "Fisik Motorik": "BB",
        "Literasi": "BB",
        "Matematika": "BB",
        "Sains": "BB",
        "Teknologi": "BB",
        "Rekayasa": "BB",
        "Seni": "BB",
        "DPL Keimanan": "BB",
        "DPL Kewargaan": "BB",
        "DPL Penalaran Kritis": "BB",
        "DPL Kreativitas": "BB",
        "DPL Kolaborasi": "BB",
        "DPL Kemandirian": "BB",
        "DPL Kesehatan": "BB",
        "DPL Komunikasi": "BB",
        "G7 Bangun Pagi": "BB",
        "G7 Taat Beribadah": "BB",
        "G7 Berolahraga": "BB",
        "G7 Makan Sehat dan Bergizi": "BB",
        "G7 Gemar Belajar": "BB",
        "G7 Aktif Bermasyarakat": "BB",
        "G7 Tidur Cepat": "BB"
      },
      "catatan": {}
    }
  }
],
  bank: DEFAULT_BANK.map((b) => ({ ...b })),
};

export function createDemoState(): RaportState {
  return JSON.parse(JSON.stringify(DEMO_SEED)) as RaportState;
}

export function createFreshSchoolState(npsn: string): RaportState {
  const cleanNpsn = String(npsn || '').trim();
  const baseSekolah: SekolahData = {
    ...(JSON.parse(JSON.stringify(DEMO_SEED.sekolah)) as SekolahData),
    nama: '',
    npsn: cleanNpsn,
    alamat: '',
    desa: '',
    kecamatan: '',
    kabupaten: '',
    provinsi: '',
    kodePos: '',
    telp: '',
    email: '',
    web: '',
    tempat: '',
    kepsek: '',
    nip: '',
    guru: '',
  };
  return {
    version: 1,
    sekolah: baseSekolah,
    murid: [],
    bank: DEFAULT_BANK.map((b) => ({ ...b })),
  };
}

export function normalizeState(raw: unknown, fallbackNpsn = ''): RaportState {
  const base = fallbackNpsn ? createFreshSchoolState(fallbackNpsn) : createDemoState();
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Partial<RaportState>;
  const mergedSekolah: SekolahData = {
    ...base.sekolah,
    ...(obj.sekolah || {}),
    tampil: { ...base.sekolah.tampil, ...(obj.sekolah?.tampil || {}) },
    label: { ...base.sekolah.label, ...(obj.sekolah?.label || {}) },
    skala: { ...base.sekolah.skala, ...(obj.sekolah?.skala || {}) },
    g7Label: { ...base.sekolah.g7Label, ...(obj.sekolah?.g7Label || {}) },
  };
  if (fallbackNpsn && !mergedSekolah.npsn) {
    mergedSekolah.npsn = fallbackNpsn;
  }
  const murid = Array.isArray(obj.murid) ? obj.murid : base.murid;
  const bank = Array.isArray(obj.bank) && obj.bank.length > 0 ? obj.bank : base.bank;
  return {
    version: typeof obj.version === 'number' ? obj.version : 1,
    sekolah: mergedSekolah,
    murid,
    bank,
  };
}
