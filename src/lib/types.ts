export type LevelCode = 'BB' | 'MB' | 'BSH' | 'BSB';
export type OptionalLevelCode = LevelCode | '';

export interface TampilConfig {
  nab: boolean;
  jd: boolean;
  ls: boolean;
  projek: boolean;
  g7: boolean;
}

export interface LabelConfig {
  nab: string;
  jd: string;
  ls: string;
  projek: string;
  g7: string;
}

export interface SekolahData {
  nama: string;
  npsn: string;
  alamat: string;
  desa: string;
  kecamatan: string;
  kabupaten: string;
  provinsi: string;
  kodePos: string;
  telp: string;
  email: string;
  web: string;
  tahunAjaran: string;
  semester: string;
  fase: string;
  kelompok: string;
  tempat: string;
  tanggal: string;
  kepsek: string;
  nip: string;
  guru: string;
  namaProjek: string;
  autoG7: boolean;
  tampil: TampilConfig;
  label: LabelConfig;
  skala: Record<LevelCode, string>;
  g7Label: Record<LevelCode, string>;
  logoDataUrl: string;
}

export interface NilaiData {
  bbKg: string | number;
  tbCm: string | number;
  sakit: string | number;
  izin: string | number;
  alpa: string | number;
  refleksi: string;
  level: Record<string, OptionalLevelCode>;
  catatan: Record<string, string>;
}

export interface MuridData {
  id: string;
  nama: string;
  panggilan: string;
  kelompok?: string;
  nisn: string;
  nik: string;
  jk: string;
  tempatLahir: string;
  tanggalLahir: string;
  agama: string;
  anakKe: string;
  namaAyah: string;
  namaIbu: string;
  kerjaAyah: string;
  kerjaIbu: string;
  hpOrtu: string;
  alamat: string;
  desa?: string;
  kodePos: string;
  kecamatan: string;
  kabupaten: string;
  provinsi: string;
  fotoDataUrl: string;
  nilai: NilaiData;
}

export interface BankEntry {
  aspek: string;
  level: LevelCode;
  kalimat: string;
  tindakLanjut: string;
}

export interface RaportState {
  version: number;
  sekolah: SekolahData;
  murid: MuridData[];
  bank: BankEntry[];
}

export interface SessionInfo {
  authenticated: boolean;
  npsn?: string;
  supabaseConfigured: boolean;
  state?: RaportState;
}
