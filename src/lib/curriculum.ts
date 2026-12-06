import type { LevelCode } from './types';

export interface LevelMeta {
  code: LevelCode;
  short: string;
}

export interface CurriculumAspectItem {
  idx?: number;
  no?: number;
  key: string;
  short?: string;
  title: string;
  desc: string;
}

export interface IntrakurikulerGroup {
  key: 'nab' | 'jd' | 'ls';
  tabLabel: string;
  defaultTitle: string;
  items: CurriculumAspectItem[];
}

export interface G7Item {
  no: number;
  key: string;
  title: string;
}

export const LEVELS: LevelCode[] = ['BB', 'MB', 'BSH', 'BSB'];

export const LEVEL_META: Record<LevelCode, LevelMeta> = {
  BB: { code: 'BB', short: 'Belum Berkembang' },
  MB: { code: 'MB', short: 'Mulai Berkembang' },
  BSH: { code: 'BSH', short: 'Berkembang Sesuai Harapan' },
  BSB: { code: 'BSB', short: 'Berkembang Sangat Baik' },
};

export const INTRAKURIKULER_GROUPS: IntrakurikulerGroup[] = [
  {
    key: 'nab',
    tabLabel: 'Nilai Agama & Budi Pekerti',
    defaultTitle: 'Elemen Nilai Agama dan Budi Pekerti',
    items: [
      {
        idx: 1,
        key: 'Nilai Agama',
        title: 'Nilai Agama',
        desc: 'Nilai Agama pada konteks PAUD meliputi kemampuan murid dalam mengenal konsep hubungan dengan Tuhan Yang Maha Esa serta kebiasaan praktik ibadah agama atau kepercayaannya.',
      },
      {
        idx: 2,
        key: 'Budi Pekerti',
        title: 'Budi Pekerti',
        desc: 'Budi Pekerti pada konteks PAUD meliputi karakter dan perilaku akhlak mulia melalui sikap kasih sayang, kejujuran, keadilan, dan tanggung jawab dalam kehidupan sehari-hari, dan ditunjukkan saat murid berinteraksi dan menghargai sesama manusia termasuk perbedaan agama dan kepercayaan, serta lingkungan sekitar sebagai ciptaan Tuhan Yang Maha Esa.',
      },
      {
        idx: 3,
        key: 'Rasa Syukur',
        title: 'Rasa Syukur terhadap Tuhan Yang Maha Esa',
        desc: 'Rasa syukur terhadap Tuhan Yang Maha Esa dalam konteks PAUD diwujudkan dengan sikap menghargai diri yang ditunjukkan saat murid mampu menjaga diri, kebersihan, dan kesehatan diri.',
      },
    ],
  },
  {
    key: 'jd',
    tabLabel: 'Jati Diri',
    defaultTitle: 'Elemen Jati Diri',
    items: [
      {
        idx: 4,
        key: 'Identitas Diri',
        title: 'Identitas Diri',
        desc: 'Identitas diri pada konteks di PAUD meliputi mengenali diri (gender, agama, dan sosial budaya) dan menyadari dirinya bagian dari keluarga, negara, dan dunia.',
      },
      {
        idx: 5,
        key: 'Sosial Emosional',
        title: 'Sosial Emosional',
        desc: 'Sosial emosional pada konteks PAUD meliputi memiliki kematangan emosi dan sosial untuk berkegiatan di lingkungan belajar.',
      },
      {
        idx: 6,
        key: 'Fisik Motorik',
        title: 'Fisik Motorik',
        desc: 'Fisik motorik pada konteks PAUD meliputi kemampuan motorik kasar, halus, dan taktil sehingga dapat mendukung kemudahan dan kemandiriannya dalam berkegiatan sehari-hari.',
      },
    ],
  },
  {
    key: 'ls',
    tabLabel: 'Dasar Literasi & STEAM',
    defaultTitle: 'Elemen Dasar-Dasar Literasi, Matematika, Sains, Teknologi, Rekayasa, dan Seni',
    items: [
      {
        idx: 7,
        key: 'Literasi',
        title: 'Literasi',
        desc: 'Literasi pada konteks PAUD meliputi kemampuan dasar yang diperlukan murid untuk berkomunikasi dengan lingkungan sekitarnya baik secara lisan dan/atau tertulis melalui pengalaman dan praktik yang menyenangkan dan bermakna. Kemampuan dasar literasi meliputi kemampuan bertutur, pengetahuan latar, kosakata, kesadaran teks, kesadaran fonemik dan keaksaraan, kemampuan dalam menyimak, memahami pesan sederhana, dan mengekspresikan gagasan maupun pertanyaan untuk berkomunikasi dan bekerja sama.',
      },
      {
        idx: 8,
        key: 'Matematika',
        title: 'Matematika',
        desc: 'Matematika pada konteks PAUD meliputi kemampuan menyatakan hubungan antar bilangan dengan berbagai cara (kesadaran bilangan), mengidentifikasi pola, mengenali bentuk dan karakteristik benda di sekitar yang dapat dibandingkan dan diukur, analisis data, mengklasifikasi objek, dan kesadaran mengenai waktu.',
      },
      {
        idx: 9,
        key: 'Sains',
        title: 'Sains',
        desc: 'Sains pada konteks PAUD meliputi kemampuan dasar murid untuk memahami dunia sekitarnya dengan membangun pemahaman akan hubungan sebab akibat yang dipengaruhi oleh hukum alam dan pengenalan strategi pemecahan masalah sehari-hari.',
      },
      {
        idx: 10,
        key: 'Teknologi',
        title: 'Teknologi',
        desc: 'Teknologi dalam konteks PAUD meliputi kemampuan awal untuk mengenali bentuk dan fungsi benda buatan manusia yang digunakan dalam kehidupan sehari-hari serta memahami penggunaannya secara aman dan bertanggung jawab.',
      },
      {
        idx: 11,
        key: 'Rekayasa',
        title: 'Rekayasa',
        desc: 'Rekayasa dalam konteks PAUD meliputi kemampuan merencanakan dan merancang sesuatu untuk menyelesaikan masalah dalam kehidupan sehari-hari.',
      },
      {
        idx: 12,
        key: 'Seni',
        title: 'Seni',
        desc: 'Seni pada konteks PAUD meliputi berbagai kegiatan sederhana yang ditujukan untuk mengembangkan daya imajinasi dan kreativitas melalui eksplorasi, ekspresi, dan apresiasi karya seni.',
      },
    ],
  },
];

export const DPL_ITEMS: CurriculumAspectItem[] = [
  {
    no: 1,
    key: 'DPL Keimanan',
    short: 'Keimanan',
    title: 'Keimanan dan Ketakwaan terhadap Tuhan YME',
    desc: 'Dimensi keimanan dan ketakwaan terhadap Tuhan Yang Maha Esa mengacu pada individu yang memiliki keyakinan dan mengamalkan ajaran agama/kepercayaannya, berakhlak mulia, serta menjaga hubungan dengan Tuhan Yang Maha Esa, sesama manusia, dan lingkungan.',
  },
  {
    no: 2,
    key: 'DPL Kewargaan',
    short: 'Kewargaan',
    title: 'Kewargaan',
    desc: 'Dimensi kewargaan mengacu pada individu yang bangga akan identitas dan budayanya, menghargai keberagaman, menjaga persatuan bangsa, menaati aturan bernegara dan bermasyarakat, serta menjaga keberlanjutan kehidupan, lingkungan, dan harmoni antar bangsa.',
  },
  {
    no: 3,
    key: 'DPL Penalaran Kritis',
    short: 'Penalaran Kritis',
    title: 'Penalaran Kritis',
    desc: 'Dimensi penalaran kritis mengacu pada individu yang memiliki rasa ingin tahu, mampu berpikir logis dan analitis, serta mampu menganalisis dan menyelesaikan permasalahan, berargumentasi logis, dan memanfaatkan literasi dan numerasi untuk memecahkan masalah.',
  },
  {
    no: 4,
    key: 'DPL Kreativitas',
    short: 'Kreativitas',
    title: 'Kreativitas',
    desc: 'Dimensi kreativitas mengacu pada individu yang mampu berperilaku produktif, menciptakan inovasi, dan merumuskan solusi bagi permasalahan di sekitarnya.',
  },
  {
    no: 5,
    key: 'DPL Kolaborasi',
    short: 'Kolaborasi',
    title: 'Kolaborasi',
    desc: 'Dimensi kolaborasi mengacu pada individu yang membiasakan diri untuk peduli dan berbagi, serta membangun kerja sama dengan berbagai kalangan di lingkungan sekitar.',
  },
  {
    no: 6,
    key: 'DPL Kemandirian',
    short: 'Kemandirian',
    title: 'Kemandirian',
    desc: 'Dimensi kemandirian mengacu pada individu yang mampu bertanggung jawab, berinisiatif, dan beradaptasi dalam pembelajaran dan pengembangan diri.',
  },
  {
    no: 7,
    key: 'DPL Kesehatan',
    short: 'Kesehatan',
    title: 'Kesehatan',
    desc: 'Dimensi kesehatan mengacu pada individu yang menjalankan pola hidup bersih dan sehat berdasarkan pemahaman tentang kebugaran, kesehatan fisik dan mental, dan berkontribusi secara positif terhadap lingkungannya.',
  },
  {
    no: 8,
    key: 'DPL Komunikasi',
    short: 'Komunikasi',
    title: 'Komunikasi',
    desc: 'Dimensi komunikasi mengacu pada individu yang memiliki kemampuan menyimak, membaca, berbicara, dan menulis dengan baik dan benar, sesuai etika dalam beragam konteks dan moda.',
  },
];

export const G7_ITEMS: G7Item[] = [
  { no: 1, key: 'G7 Bangun Pagi', title: 'Bangun Pagi' },
  { no: 2, key: 'G7 Taat Beribadah', title: 'Taat Beribadah' },
  { no: 3, key: 'G7 Berolahraga', title: 'Berolahraga' },
  { no: 4, key: 'G7 Makan Sehat dan Bergizi', title: 'Makan Sehat dan Bergizi' },
  { no: 5, key: 'G7 Gemar Belajar', title: 'Gemar Belajar' },
  { no: 6, key: 'G7 Aktif Bermasyarakat', title: 'Aktif Bermasyarakat' },
  { no: 7, key: 'G7 Tidur Cepat', title: 'Tidur Cepat' },
];

export const ALL_NARRATIVE_ITEMS: CurriculumAspectItem[] = [
  ...INTRAKURIKULER_GROUPS.flatMap((g) => g.items),
  ...DPL_ITEMS,
];

export const ALL_ASPECT_LIST: string[] = [
  ...ALL_NARRATIVE_ITEMS.map((x) => x.key),
  ...G7_ITEMS.map((x) => x.key),
];

export const CURRICULUM = {
  levels: LEVELS,
  levelMeta: LEVEL_META,
  intrakurikulerGroups: INTRAKURIKULER_GROUPS,
  dplItems: DPL_ITEMS,
  g7Items: G7_ITEMS,
  allNarrativeKeys: ALL_NARRATIVE_ITEMS,
  allAspectList: ALL_ASPECT_LIST,
};
