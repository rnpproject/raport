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
  "logoDataUrl": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAWgAAAFoCAMAAABNO5HnAAABelBMVEUAAABqOiIzLCszLCszLCszLCszLCszLCszLCszLCsyLCsyLCsyLCsyLCsyLCsxLCsyLCs1LSw/KCdIJyZUJCNhIiFvHh1+GxqNGBimDQ25DAzJCgrXBgaXFhXnAwPyAgL4AQH/AAD/CAj/Dw//Hh7/PT3/XV3/dHT/jIz/oaH/rq7/v7//19f08fH+/v7////7+vcvKSgxKShHQ0KBgIC6ubhhYGBSTk6Vk5PY1tbl5eRZVlappqWysLDOzs7KyclNSUmcm5s/OjmMiorDwsI5MzJybm7MzMxoZ2d6d3dmZWWZmZkzMzNNTU1lk5J3ubiH19eV9/dwq6uZ//+Y//9Xd3be/v7L//+4//+s//+i///2/v7t//8eHR0DAwMMDAz/ZQD+ZgD/ZwD/bQH/ZgD/ZgD/ZwD/ZgD/ZgD/ZgD/ZgD/ZAD/awD/ewD/hwD/kQD/nwD/tAD/0gL/9AD//wD/4gD/tw3//y3//1P/cQD//4v//9///8GZAAABhx3sAAAAd3RSTlMABRMnNkdcbX6Xr7/K3O75//////////////////////////////////////////////////////////////////////////////////////////////////////////8XOFJkeZax6Pb/z///////////////utBsR/QAACWrSURBVHja7NAFFUMxFMDQMqN/s2vPBIzx5z4QEAEAAAAAAAAAAAAAAAAAAAAAAPCz5CLwgq5KaWOd8yHELW1xCcF7Z63RSpH+AVJp60JMudTWeh9nc23fb83We2u15BSD28kJfmviEHNtfcw5x7X6Kp6iNwKXSWVcTCd26uqIgRgGwnCYYY/IOmbqv74ozPzqb1zB7x1xYgB3jRVFvfTkD2Zy1W90ecfcGIByEVfVdMO0bMcRgojcMyIhhOPZlmnomqriaNHrSC+WvI28vlgxBzZtR5DrB2H0Whj4LgnHtgxdAZYy9DO9wXgX+TRiTizID6Jvhb4JrPod6QGe8nx1isyNPeFy4h9ZHHrQke4rTxdrHCMbluP60V88YD3sSLdb5srHJVsOD/lvDoBRRzrr9sfz1WnKHr1echwnO3EcvSYAjDvSxclYYk8zn085SbMsL8qqbpq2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",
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
