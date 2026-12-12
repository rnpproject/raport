import { CURRICULUM } from './curriculum';
import type { BankEntry, LevelCode, MuridData, OptionalLevelCode, RaportState, SekolahData } from './types';

const BULAN_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

const MONTH_MAP: Record<string, number> = {
  jan: 1, januari: 1, january: 1,
  feb: 2, februari: 2, february: 2,
  mar: 3, maret: 3, march: 3,
  apr: 4, april: 4,
  mei: 5, may: 5,
  jun: 6, juni: 6, june: 6,
  jul: 7, juli: 7, july: 7,
  agu: 8, ags: 8, agustus: 8, aug: 8, august: 8,
  sep: 9, sept: 9, september: 9,
  okt: 10, oktober: 10, oct: 10, october: 10,
  nov: 11, november: 11,
  des: 12, desember: 12, dec: 12, december: 12,
};

export interface ParsedDate {
  y: number;
  m: number;
  d: number;
  dateObj: Date;
}

export function escapeHtml(str: unknown): string {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function toProper(word: string): string {
  const s = String(word || '').trim();
  if (!s) return '';
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

export function parseFlexDate(val: unknown): ParsedDate | null {
  const s = String(val == null ? '' : val).trim();
  if (!s) return null;

  const m1 = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
  if (m1) {
    const y = parseInt(m1[1], 10);
    const m = parseInt(m1[2], 10);
    const d = parseInt(m1[3], 10);
    if (m >= 1 && m <= 12 && d >= 1 && d <= 31) {
      return { y, m, d, dateObj: new Date(y, m - 1, d) };
    }
  }

  const m2 = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
  if (m2) {
    const d = parseInt(m2[1], 10);
    const m = parseInt(m2[2], 10);
    const y = parseInt(m2[3], 10);
    if (m >= 1 && m <= 12 && d >= 1 && d <= 31) {
      return { y, m, d, dateObj: new Date(y, m - 1, d) };
    }
  }

  const m3 = s.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (m3) {
    const m = MONTH_MAP[m3[2].toLowerCase()] || 0;
    const d = parseInt(m3[1], 10);
    const y = parseInt(m3[3], 10);
    if (m >= 1 && d >= 1 && d <= 31) {
      return { y, m, d, dateObj: new Date(y, m - 1, d) };
    }
  }
  return null;
}

export function formatTanggalIndo(val: unknown): string {
  const p = parseFlexDate(val);
  if (!p) return String(val || '').trim();
  return `${p.d} ${BULAN_ID[p.m - 1]} ${p.y}`;
}

export function formatTitimangsa(sekolah?: Partial<SekolahData>): string {
  const tempat = String(sekolah?.tempat || '').trim();
  const tgl = formatTanggalIndo(sekolah?.tanggal || '');
  if (!tempat && !tgl) return '';
  if (!tempat) return tgl;
  if (!tgl) return tempat;
  return `${tempat}, ${tgl}`;
}

export function formatTTL(murid?: Partial<MuridData>): string {
  const tempat = String(murid?.tempatLahir || '').trim();
  const tgl = formatTanggalIndo(murid?.tanggalLahir || '');
  if (!tempat && !tgl) return '';
  if (!tempat) return tgl;
  if (!tgl) return tempat;
  return `${tempat}, ${tgl}`;
}

export function hitungUsia(tanggalLahir: string, tanggalRaport: string): string {
  const dob = parseFlexDate(tanggalLahir);
  if (!dob) return '';
  const refParsed = parseFlexDate(tanggalRaport);
  const ref = refParsed ? refParsed.dateObj : new Date();
  let age = ref.getFullYear() - dob.y;
  const mDiff = ref.getMonth() + 1 - dob.m;
  if (mDiff < 0 || (mDiff === 0 && ref.getDate() < dob.d)) {
    age--;
  }
  return age >= 0 ? `${age} Thn` : '';
}

export function namaPanggilan(murid?: Partial<MuridData>): string {
  if (!murid) return '';
  const p = String(murid.panggilan || '').trim();
  if (p) return toProper(p);
  const n = String(murid.nama || '').trim();
  if (!n) return '';
  const firstWord = n.split(/\s+/)[0];
  return toProper(firstWord);
}

export function kodeSemester(semStr: string): string {
  const s = String(semStr || '').toUpperCase().trim();
  if (s.startsWith('II') || s.startsWith('2') || s.includes('GENAP')) {
    return '2';
  }
  return '1';
}

export function getKelompokMurid(murid?: Partial<MuridData>, sekolah?: Partial<SekolahData>): string {
  const mk = String(murid?.kelompok || '').trim();
  if (mk) return mk;
  return String(sekolah?.kelompok || '').trim();
}

export function substitusiKalimat(tpl: string, sekolah?: Partial<SekolahData>, murid?: Partial<MuridData>): string {
  const s = String(tpl || '');
  if (!s) return '';
  const nama = String(murid?.nama || '').trim();
  const panggilanInput = String(murid?.panggilan || '').trim();
  const pang =
    panggilanInput && panggilanInput !== '-' ? namaPanggilan(murid) : nama;
  const sekTampil = String(sekolah?.nama || '').trim() || 'sekolah';
  const kel = getKelompokMurid(murid, sekolah);
  const projTampil = String(sekolah?.namaProjek || '').trim() || 'kokurikuler semester ini';
  return s
    .replace(/\{panggilan\}/g, pang ? `Ananda ${pang}` : '')
    .replace(/\{nama\}/g, nama)
    .replace(/\{sekolah\}/g, sekTampil)
    .replace(/\{kelompok\}/g, kel)
    .replace(/\{projek\}/g, projTampil);
}

export function getBankMatch(
  bankList: BankEntry[],
  aspekKey: string,
  level: OptionalLevelCode,
  studentIndex: number
): BankEntry | null {
  if (!level) return null;
  const matches = (bankList || []).filter((row) => row.aspek === aspekKey && row.level === level);
  if (matches.length === 0) return null;
  const idx = (((studentIndex || 0) % matches.length) + matches.length) % matches.length;
  return matches[idx];
}

export function getDeskripsiAspek(state: RaportState, studentIndex: number, aspekKey: string): string {
  const murid = state.murid[studentIndex];
  if (!murid) return '';
  const catatan = String(murid.nilai?.catatan?.[aspekKey] || '').trim();
  if (catatan) return catatan;
  const level = (murid.nilai?.level?.[aspekKey] || '') as OptionalLevelCode;
  if (!level) return '';
  const entry = getBankMatch(state.bank, aspekKey, level, studentIndex);
  if (!entry) return '';
  return substitusiKalimat(entry.kalimat, state.sekolah, murid);
}

export interface G7Result {
  level: OptionalLevelCode;
  capaian: string;
  refleksi: string;
  tindakLanjut: string;
}

export function getG7Item(state: RaportState, studentIndex: number, g7Key: string): G7Result {
  const murid = state.murid[studentIndex];
  if (!murid) return { level: '', capaian: '', refleksi: '', tindakLanjut: '' };
  const level = (murid.nilai?.level?.[g7Key] || '') as OptionalLevelCode;
  if (!level) return { level: '', capaian: '', refleksi: '', tindakLanjut: '' };
  const capaian = state.sekolah?.g7Label?.[level as LevelCode] || level;
  let refleksi = '';
  let tindakLanjut = '';
  if (state.sekolah?.autoG7 !== false) {
    const entry = getBankMatch(state.bank, g7Key, level, studentIndex);
    if (entry) {
      refleksi = substitusiKalimat(entry.kalimat, state.sekolah, murid);
      tindakLanjut = substitusiKalimat(entry.tindakLanjut || '', state.sekolah, murid);
    }
  }
  return { level, capaian, refleksi, tindakLanjut };
}

export function hitungStatusMurid(state: RaportState, studentIndex: number): 'Lengkap' | 'Belum' {
  const m = state.murid[studentIndex];
  if (!m || !String(m.nama || '').trim()) return 'Belum';
  const n = m.nilai;
  const lv = n?.level || {};
  if (String(n?.bbKg ?? '').trim() === '' || String(n?.tbCm ?? '').trim() === '') {
    return 'Belum';
  }
  const tampil = state.sekolah?.tampil;
  for (const grp of CURRICULUM.intrakurikulerGroups) {
    if (tampil?.[grp.key] !== false) {
      for (const item of grp.items) {
        if (!lv[item.key]) return 'Belum';
      }
    }
  }
  if (tampil?.projek !== false) {
    for (const d of CURRICULUM.dplItems) {
      if (!lv[d.key]) return 'Belum';
    }
  }
  if (tampil?.g7 !== false) {
    for (const g of CURRICULUM.g7Items) {
      if (!lv[g.key]) return 'Belum';
    }
  }
  return 'Lengkap';
}

export function periksaSemuaData(state: RaportState): string[] {
  const issues: string[] = [];
  const murid = state.murid || [];
  const sekolah = state.sekolah;
  const tampil = sekolah?.tampil;

  if (murid.length === 0) {
    issues.push('Belum ada data murid.');
  }

  const nameCounts: Record<string, number> = {};
  murid.forEach((m) => {
    const nm = String(m.nama || '').trim().toUpperCase();
    if (nm) nameCounts[nm] = (nameCounts[nm] || 0) + 1;
  });

  for (let i = 0; i < murid.length; i++) {
    const m = murid[i];
    const nama = String(m.nama || '').trim();
    if (!nama) {
      issues.push(`Baris murid #${i + 1}: nama lengkap masih kosong.`);
      continue;
    }
    if (nameCounts[nama.toUpperCase()] > 1) {
      issues.push(`Nama ganda di data murid: ${nama} (beri pembeda, mis. tambah nama belakang).`);
    }
    if (hitungStatusMurid(state, i) !== 'Lengkap') {
      issues.push(`${nama}: belum dinilai penuh (berat/tinggi badan atau sebagian level masih kosong).`);
    }

    const activeNarr = [
      ...CURRICULUM.intrakurikulerGroups.flatMap((g) => (tampil?.[g.key] !== false ? g.items : [])),
      ...(tampil?.projek !== false ? CURRICULUM.dplItems : []),
    ];

    const pangSelf = namaPanggilan(m).toLowerCase();
    activeNarr.forEach((item) => {
      const desk = getDeskripsiAspek(state, i, item.key);
      if (!desk) return;
      if (desk.includes('{') || desk.includes('(tulis')) {
        issues.push(`${nama} (${item.key}): masih ada tulisan placeholder.`);
      }
      if (desk.length > 450) {
        issues.push(`${nama} (${item.key}): deskripsi terlalu panjang (${desk.length} karakter, maks 450).`);
      }
      for (let j = 0; j < murid.length; j++) {
        if (j === i) continue;
        const pangOther = namaPanggilan(murid[j]);
        if (pangOther.length >= 3 && pangOther.toLowerCase() !== pangSelf) {
          const escaped = pangOther.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const re = new RegExp(`(?:^|\\s)${escaped}(?:\\s|,|\\.|$)`, 'i');
          if (re.test(desk)) {
            issues.push(`${nama} (${item.key}): terdeteksi nama anak lain (${pangOther}).`);
          }
        }
      }
    });
  }

  if (!String(sekolah?.nama || '').trim()) {
    issues.push('Nama satuan PAUD di tab Sekolah belum diisi.');
  }
  if (tampil?.projek !== false && !String(sekolah?.namaProjek || '').trim()) {
    issues.push('Nama kegiatan kokurikuler di tab Sekolah belum diisi.');
  }
  const tg = parseFlexDate(sekolah?.tanggal);
  if (!tg) {
    issues.push('Tanggal penulisan raport belum diisi dengan format tanggal yang benar.');
  } else if (String(sekolah?.tahunAjaran || '').length >= 4) {
    const y1 = parseInt(String(sekolah.tahunAjaran).slice(0, 4), 10);
    if (!Number.isNaN(y1)) {
      const minD = new Date(y1, 6, 1);
      const maxD = new Date(y1 + 1, 7, 31);
      if (tg.dateObj < minD || tg.dateObj > maxD) {
        issues.push(
          `Tanggal raport (${formatTanggalIndo(sekolah.tanggal)}) berada di luar tahun pelajaran ${sekolah.tahunAjaran}.`
        );
      }
    }
  }
  return issues;
}

export function createEmptyMurid(defaultKelompok = ''): MuridData {
  return {
    id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    nama: '',
    panggilan: '',
    kelompok: defaultKelompok,
    nisn: '',
    nik: '',
    jk: 'Perempuan',
    tempatLahir: '',
    tanggalLahir: '',
    agama: 'Islam',
    anakKe: '',
    namaAyah: '',
    namaIbu: '',
    kerjaAyah: '',
    kerjaIbu: '',
    hpOrtu: '',
    alamat: '',
    desa: '',
    kodePos: '',
    kecamatan: '',
    kabupaten: '',
    provinsi: '',
    fotoDataUrl: '',
    nilai: {
      bbKg: '',
      tbCm: '',
      sakit: 0,
      izin: 0,
      alpa: 0,
      refleksi: '',
      level: {},
      catatan: {},
    },
  };
}

function normalizeIdKey(val: unknown): string {
  return String(val ?? '')
    .trim()
    .replace(/[\s.-]+/g, '')
    .toUpperCase();
}

type BulkFieldKey =
  | 'nama'
  | 'panggilan'
  | 'nisn'
  | 'nik'
  | 'jk'
  | 'tempatLahir'
  | 'tanggalLahir'
  | 'agama'
  | 'anakKe'
  | 'namaAyah'
  | 'namaIbu'
  | 'kerjaAyah'
  | 'kerjaIbu'
  | 'hpOrtu'
  | 'alamat'
  | 'desa'
  | 'kecamatan'
  | 'kabupaten'
  | 'provinsi'
  | 'kodePos'
  | 'kelompok';

function detectHeaderColumn(headerCell: string): BulkFieldKey | null {
  const h = headerCell.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  if (!h) return null;
  if (h === 'nisn' || h === 'nis' || h.includes('nisn')) return 'nisn';
  if (h === 'nik' || h.includes('nomor induk kependudukan')) return 'nik';
  if (h.includes('panggilan')) return 'panggilan';
  if (h === 'nama' || h.includes('nama lengkap') || h.includes('nama murid') || h.includes('nama siswa') || h.includes('nama anak')) return 'nama';
  if (h === 'jk' || h === 'l p' || h.includes('jenis kelamin') || h.includes('kelamin')) return 'jk';
  if (h.includes('tempat lahir') || h === 'tmp lahir') return 'tempatLahir';
  if (h.includes('tanggal lahir') || h.includes('tgl lahir')) return 'tanggalLahir';
  if (h.includes('agama')) return 'agama';
  if (h.includes('anak ke')) return 'anakKe';
  if (h.includes('kerja ayah') || h.includes('pekerjaan ayah')) return 'kerjaAyah';
  if (h.includes('kerja ibu') || h.includes('pekerjaan ibu')) return 'kerjaIbu';
  if (h.includes('ayah')) return 'namaAyah';
  if (h.includes('ibu')) return 'namaIbu';
  if (h.includes('hp') || h.includes('telp') || h.includes('wa') || h.includes('telepon')) return 'hpOrtu';
  if (h.includes('kode pos') || h === 'kodepos') return 'kodePos';
  if (h.includes('desa') || h.includes('kelurahan')) return 'desa';
  if (h.includes('kecamatan') || h === 'kec') return 'kecamatan';
  if (h.includes('kabupaten') || h.includes('kota') || h === 'kab') return 'kabupaten';
  if (h.includes('provinsi') || h === 'prov') return 'provinsi';
  if (h.includes('alamat') || h.includes('jalan') || h.includes('dusun')) return 'alamat';
  if (h.includes('kelas') || h.includes('kelompok') || h.includes('rombel')) return 'kelompok';
  return null;
}

export function parseBulkStudentsText(text: string, defaultKelompok = ''): MuridData[] {
  const lines = String(text || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length === 0) return [];

  const splitRow = (line: string) => (line.includes('\t') ? line.split('\t') : line.split(';'));
  const firstCols = splitRow(lines[0]).map((c) => c.trim());
  const detectedHeaders = firstCols.map(detectHeaderColumn);
  const headerHitCount = detectedHeaders.filter(Boolean).length;
  const hasHeaderRow = headerHitCount >= 2 && detectedHeaders.includes('nama');

  const startIdx = hasHeaderRow ? 1 : 0;
  const results: MuridData[] = [];

  for (let i = startIdx; i < lines.length; i++) {
    const cols = splitRow(lines[i]).map((c) => c.trim());
    if (cols.length === 0) continue;
    const hasLegacyParentColumns =
      !hasHeaderRow && (cols.length === 18 || cols.length >= 20) && Boolean(cols[17]);

    const getVal = (field: BulkFieldKey, fallbackPos: number): string => {
      if (hasHeaderRow) {
        const colIdx = detectedHeaders.indexOf(field);
        return colIdx >= 0 ? cols[colIdx] || '' : '';
      }
      return cols[fallbackPos] || '';
    };

    const nama = getVal('nama', 0);
    if (!nama || (!hasHeaderRow && /^nama\b/i.test(nama))) continue;

    const m = createEmptyMurid(defaultKelompok);
    m.nama = nama;
    m.panggilan = getVal('panggilan', 1);
    m.nisn = getVal('nisn', 2);
    m.nik = getVal('nik', 3);

    const jkRaw = getVal('jk', 4);
    if (/^l/i.test(jkRaw)) m.jk = 'Laki-laki';
    else if (/^p/i.test(jkRaw)) m.jk = 'Perempuan';

    m.tempatLahir = getVal('tempatLahir', 5);
    m.tanggalLahir = getVal('tanggalLahir', 6);
    m.agama = getVal('agama', 7) || 'Islam';
    m.namaAyah = getVal('namaAyah', hasLegacyParentColumns ? 8 : -1);
    m.namaIbu = getVal('namaIbu', hasLegacyParentColumns ? 9 : 8);
    m.hpOrtu = getVal('hpOrtu', hasLegacyParentColumns ? 10 : 9);

    m.alamat = getVal('alamat', hasLegacyParentColumns ? 11 : 10);
    m.desa = getVal('desa', hasLegacyParentColumns ? 12 : 11);
    m.kecamatan = getVal('kecamatan', hasLegacyParentColumns ? 13 : 12);
    m.kabupaten = getVal('kabupaten', hasLegacyParentColumns ? 14 : 13);
    m.provinsi = getVal('provinsi', hasLegacyParentColumns ? 15 : 14);
    m.kodePos = getVal('kodePos', hasLegacyParentColumns ? 16 : 15);

    const kelVal = getVal('kelompok', hasLegacyParentColumns ? 17 : 16);
    if (kelVal) m.kelompok = kelVal;

    const anakKe = getVal('anakKe', hasLegacyParentColumns ? (cols.length >= 20 ? 18 : -1) : 17);
    const kerjaAyah = getVal('kerjaAyah', -1);
    const kerjaIbu = getVal(
      'kerjaIbu',
      hasLegacyParentColumns ? (cols.length >= 20 ? 19 : -1) : 18
    );
    if (anakKe) m.anakKe = anakKe;
    if (kerjaAyah) m.kerjaAyah = kerjaAyah;
    if (kerjaIbu) m.kerjaIbu = kerjaIbu;

    results.push(m);
  }
  return results;
}

export interface MergeStudentsResult {
  murid: MuridData[];
  added: number;
  updated: number;
}

export function mergeImportedStudents(
  existing: MuridData[],
  imported: MuridData[]
): MergeStudentsResult {
  const next = existing.map((m) => ({ ...m }));
  let added = 0;
  let updated = 0;

  for (const inc of imported) {
    const incNik = normalizeIdKey(inc.nik);
    const incNisn = normalizeIdKey(inc.nisn);

    const matchIdx = next.findIndex((cur) => {
      const curNik = normalizeIdKey(cur.nik);
      const curNisn = normalizeIdKey(cur.nisn);
      if (incNik && curNik && incNik === curNik) return true;
      if (incNisn && curNisn && incNisn === curNisn) return true;
      return false;
    });

    if (matchIdx >= 0) {
      const cur = next[matchIdx];
      next[matchIdx] = {
        ...cur,
        nama: inc.nama || cur.nama,
        panggilan: inc.panggilan || cur.panggilan,
        kelompok: inc.kelompok || cur.kelompok,
        nisn: inc.nisn || cur.nisn,
        nik: inc.nik || cur.nik,
        jk: inc.jk || cur.jk,
        tempatLahir: inc.tempatLahir || cur.tempatLahir,
        tanggalLahir: inc.tanggalLahir || cur.tanggalLahir,
        agama: inc.agama || cur.agama,
        anakKe: inc.anakKe || cur.anakKe,
        namaAyah: inc.namaAyah || cur.namaAyah,
        namaIbu: inc.namaIbu || cur.namaIbu,
        kerjaAyah: inc.kerjaAyah || cur.kerjaAyah,
        kerjaIbu: inc.kerjaIbu || cur.kerjaIbu,
        hpOrtu: inc.hpOrtu || cur.hpOrtu,
        alamat: inc.alamat || cur.alamat,
        desa: inc.desa || cur.desa,
        kodePos: inc.kodePos || cur.kodePos,
        kecamatan: inc.kecamatan || cur.kecamatan,
        kabupaten: inc.kabupaten || cur.kabupaten,
        provinsi: inc.provinsi || cur.provinsi,
        // Pertahankan foto & nilai yang sudah ada
        fotoDataUrl: cur.fotoDataUrl,
        nilai: cur.nilai,
      };
      updated++;
    } else {
      next.push(inc);
      added++;
    }
  }

  return { murid: next, added, updated };
}
