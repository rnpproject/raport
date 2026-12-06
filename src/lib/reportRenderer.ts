import { CURRICULUM, type CurriculumAspectItem } from './curriculum';
import {
  escapeHtml,
  formatTitimangsa,
  formatTTL,
  getDeskripsiAspek,
  getG7Item,
  getKelompokMurid,
  hitungUsia,
  kodeSemester,
} from './engine';
import type { RaportState } from './types';

function buildWavePatternDataUrl(schoolName: string): string {
  const cleanName = String(schoolName || 'SATUAN PAUD')
    .toUpperCase()
    .trim()
    .replace(/[&<>'"]/g, '');
  const unit = `${cleanName}  •  `;
  const repeatCount = Math.max(8, Math.ceil(160 / Math.max(unit.length, 6)));
  const lineText = unit.repeat(repeatCount);

  const defs: string[] = [];
  const texts: string[] = [];
  const stepY = 30;
  let idx = 0;

  for (let y = 18; y <= 1130; y += stepY) {
    const id = `w${idx}`;
    const amp = idx % 2 === 0 ? 7 : -7;
    const xStart = idx % 2 === 0 ? -40 : -110;
    const d =
      `M ${xStart} ${y} ` +
      `Q ${xStart + 90} ${y - amp} ${xStart + 180} ${y} ` +
      `T ${xStart + 360} ${y} ` +
      `T ${xStart + 540} ${y} ` +
      `T ${xStart + 720} ${y} ` +
      `T ${xStart + 900} ${y} ` +
      `T ${xStart + 1080} ${y}`;
    defs.push(`<path id="${id}" d="${d}"/>`);
    texts.push(
      `<text font-family="Arial, Helvetica, sans-serif" font-size="8.2" font-weight="600" letter-spacing="1.2" fill="#475569" fill-opacity="0.11">` +
        `<textPath href="#${id}">${lineText}</textPath>` +
        `</text>`
    );
    idx++;
  }

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="794" height="1123" viewBox="0 0 794 1123">` +
    `<defs>${defs.join('')}</defs>` +
    `${texts.join('')}` +
    `</svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function renderPageFooter(studentName: string, sekolahName: string, pageNum: number): string {
  return (
    `<div class="rp-footer">` +
    `<span>${escapeHtml(studentName)} &nbsp;|&nbsp; ${escapeHtml(sekolahName)}</span>` +
    `<span>Halaman ${pageNum}</span>` +
    `</div>`
  );
}

function renderKopAndInfo(state: RaportState, studentIndex: number): string {
  const sk = state.sekolah;
  const m = state.murid[studentIndex];
  const logoHtml = sk.logoDataUrl
    ? `<img src="${sk.logoDataUrl}" alt="Logo" class="rp-kop-logo">`
    : '';
  const usia = hitungUsia(m.tanggalLahir, sk.tanggal);
  const kelMurid = getKelompokMurid(m, sk);
  const kelUsia = kelMurid + (usia ? ` / ${usia}` : '');

  return (
    `<div class="rp-kop">` +
    `<div class="rp-kop-side">${logoHtml}</div>` +
    `<div class="rp-kop-center">` +
    `<div class="rp-kop-l1">LAPORAN HASIL BELAJAR MURID</div>` +
    `<div class="rp-kop-l2">${escapeHtml(String(sk.nama || '').toUpperCase())}</div>` +
    `<div class="rp-kop-l3">Tahun Pelajaran ${escapeHtml(sk.tahunAjaran || '')}</div>` +
    `</div>` +
    `<div class="rp-kop-side"></div>` +
    `</div>` +
    `<table class="rp-info-table">` +
    `<tbody>` +
    `<tr>` +
    `<td class="rp-it-lbl">Nama Murid</td><td class="rp-it-sep">:</td><td class="rp-it-val"><strong>${escapeHtml(String(m.nama || '').toUpperCase())}</strong></td>` +
    `<td class="rp-it-lbl2">Kelompok/Usia</td><td class="rp-it-sep">:</td><td class="rp-it-val2"><strong>${escapeHtml(kelUsia)}</strong></td>` +
    `</tr>` +
    `<tr>` +
    `<td class="rp-it-lbl">Tahun Pelajaran</td><td class="rp-it-sep">:</td><td class="rp-it-val"><strong>${escapeHtml(sk.tahunAjaran || '')}</strong></td>` +
    `<td class="rp-it-lbl2">Fase</td><td class="rp-it-sep">:</td><td class="rp-it-val2"><strong>${escapeHtml(sk.fase || '')}</strong></td>` +
    `</tr>` +
    `<tr>` +
    `<td class="rp-it-lbl">Semester</td><td class="rp-it-sep">:</td><td class="rp-it-val"><strong>${escapeHtml(sk.semester || '')}</strong></td>` +
    `<td class="rp-it-lbl2">NIK</td><td class="rp-it-sep">:</td><td class="rp-it-val2"><strong>${escapeHtml(m.nik || '')}</strong></td>` +
    `</tr>` +
    `</tbody>` +
    `</table>`
  );
}

function renderIntraTable(
  state: RaportState,
  studentIndex: number,
  title: string,
  items: CurriculumAspectItem[],
  rowClass: string
): string {
  const rowsHtml = items
    .map((it) => {
      const cap = getDeskripsiAspek(state, studentIndex, it.key);
      return (
        `<tr class="${rowClass || 'rp-row-intra'}">` +
        `<td class="rp-col-lingkup"><strong>${escapeHtml(it.title)}</strong></td>` +
        `<td class="rp-col-ref">${escapeHtml(it.desc)}</td>` +
        `<td class="rp-col-cap">${escapeHtml(cap)}</td>` +
        `</tr>`
      );
    })
    .join('');

  return (
    `<table class="rp-table rp-table-compact rp-table-fill">` +
    `<colgroup>` +
    `<col style="width:19%">` +
    `<col style="width:41%">` +
    `<col style="width:40%">` +
    `</colgroup>` +
    `<thead>` +
    `<tr class="rp-th-banner"><th colspan="3">${escapeHtml(title)}</th></tr>` +
    `<tr class="rp-th-sub">` +
    `<th>Lingkup Capaian Pembelajaran</th>` +
    `<th>Deskripsi Lingkup Capaian Pembelajaran</th>` +
    `<th>Hasil Capaian Murid</th>` +
    `</tr>` +
    `</thead>` +
    `<tbody>${rowsHtml}</tbody>` +
    `</table>`
  );
}

export interface RenderReportOptions {
  showBadges?: boolean;
}

export function renderStudentReportHtml(
  state: RaportState,
  studentIndex: number,
  options?: RenderReportOptions
): string {
  const showBadges = options?.showBadges !== false;
  const sk = state.sekolah;
  const m = state.murid[studentIndex];
  if (!m) return '';

  const tampil = sk.tampil;
  const label = sk.label;
  const sekNamaTampil = String(sk.nama || '').trim() || 'sekolah';

  const addr1 = [sk.alamat, sk.desa ? `Desa ${sk.desa}` : ''].filter(Boolean).join(', ');
  const addr2 = [
    sk.kecamatan ? `Kec. ${sk.kecamatan}` : '',
    sk.kabupaten || '',
    sk.provinsi ? `${sk.provinsi}${sk.kodePos ? ` ${sk.kodePos}` : ''}` : sk.kodePos || '',
  ]
    .filter(Boolean)
    .join(', ');
  const kontak = [
    sk.telp ? `Telp. ${sk.telp}` : '',
    sk.email ? `Email: ${sk.email}` : '',
    sk.web || '',
  ]
    .filter(Boolean)
    .join('   ');

  const logoCoverHtml = sk.logoDataUrl
    ? `<img src="${sk.logoDataUrl}" alt="Logo Sekolah" class="rp-cover-logo-img">`
    : '<div class="rp-cover-logo-empty">Logo Sekolah</div>';

  const pages: string[] = [];
  const isSemester2 = kodeSemester(sk.semester || '') === '2';
  const sem1TotalPages =
    2 + // Sampul + Identitas
    1 + // Kop + NAB + Jati Diri
    (tampil?.ls !== false ? 1 : 0) +
    (tampil?.projek !== false ? 1 : 0) +
    (tampil?.g7 !== false ? 1 : 0) +
    1; // Pertumbuhan, Kehadiran, Refleksi, TTD

  // Pada Semester 2 (Genap), hanya tampilkan Laporan Hasil Belajar
  // dan nomor halaman meneruskan halaman akhir Semester 1 (mulai Hal 8 jika semua bagian aktif)
  let pageCounter = isSemester2 ? sem1TotalPages : 0;
  const waveBgUrl = buildWavePatternDataUrl(sk.nama || 'SATUAN PAUD');

  function wrapPage(innerHtml: string, halNum: number, extraClass = ''): string {
    const pageLabel = showBadges ? `<div class="rp-page-label">Hal ${halNum}</div>` : '';
    const isCover = extraClass.includes('rp-page-cover');
    const waveBgHtml = !isCover
      ? `<img src="${waveBgUrl}" alt="" class="rp-bg-wave" aria-hidden="true">`
      : '';
    const watermarkHtml =
      !isCover && sk.logoDataUrl
        ? `<img src="${sk.logoDataUrl}" alt="" class="rp-watermark" aria-hidden="true">`
        : '';
    return (
      `<div class="rp-page-wrap">` +
      pageLabel +
      `<section class="a4-page ${extraClass}">${waveBgHtml}${watermarkHtml}${innerHtml}</section>` +
      `</div>`
    );
  }

  // ===== HAL 1 & HAL 2 (HANYA SEMESTER 1 / GANJIL) =====
  if (!isSemester2) {
    // ===== HAL 1: SAMPUL =====
    pageCounter++;
    const hal1 =
      `<div class="rp-cover">` +
      `<div class="rp-cover-top">` +
      `<div class="rp-cover-title">LAPORAN</div>` +
      `<div class="rp-cover-title">HASIL BELAJAR MURID</div>` +
      `<div class="rp-cover-sub">PENDIDIKAN ANAK USIA DINI (PAUD)</div>` +
      `</div>` +
      `<div class="rp-cover-logo-box">${logoCoverHtml}</div>` +
      `<div class="rp-cover-mid">` +
      `<div class="rp-cover-field-lbl">NAMA ANAK DIDIK</div>` +
      `<div class="rp-cover-box rp-cover-box-nama">${escapeHtml(String(m.nama || '').toUpperCase())}</div>` +
      `<div class="rp-cover-field-lbl" style="margin-top:16pt;">NOMOR INDUK SISWA NASIONAL (NISN)</div>` +
      `<div class="rp-cover-box rp-cover-box-nisn">${escapeHtml(m.nisn || '-')}</div>` +
      `<div class="rp-cover-meta">` +
      `<div>TAHUN PELAJARAN &nbsp;${escapeHtml(sk.tahunAjaran || '')}</div>` +
      `<div>KELOMPOK &nbsp;${escapeHtml(getKelompokMurid(m, sk))}</div>` +
      `</div>` +
      `</div>` +
      `<div class="rp-cover-bottom">` +
      `<div class="rp-cover-sek">${escapeHtml(String(sk.nama || '').toUpperCase())}</div>` +
      (addr1 ? `<div>${escapeHtml(addr1)}</div>` : '') +
      (addr2 ? `<div>${escapeHtml(addr2)}</div>` : '') +
      (kontak ? `<div>${escapeHtml(kontak)}</div>` : '') +
      `</div>` +
      `</div>`;
    pages.push(wrapPage(hal1, pageCounter, 'rp-page-cover'));

    // ===== HAL 2: IDENTITAS SATUAN PAUD & DATA DIRI =====
    pageCounter++;
    const idSekRows: [string, string, boolean][] = [
      ['Nama Satuan PAUD', sk.nama || '', true],
      ['NPSN', sk.npsn || '', false],
      ['Alamat (jalan / dusun)', sk.alamat || '', false],
      ['Desa / Kelurahan', sk.desa || '', false],
      ['Kecamatan', sk.kecamatan || '', false],
      ['Kabupaten / Kota', sk.kabupaten || '', false],
      ['Provinsi', sk.provinsi || '', false],
      ['Kode Pos', sk.kodePos || '', false],
      ['Telepon / HP', sk.telp || '', false],
      ['Email', sk.email || '', false],
    ];
    const idAnakRows: [string, string, boolean][] = [
      ['Nama Lengkap', m.nama || '', true],
      ['Nama Panggilan', m.panggilan || '', false],
      ['NISN / NIS', m.nisn || '', false],
      ['NIK', m.nik || '', false],
      ['Jenis Kelamin', m.jk || '', false],
      ['Tempat, Tanggal Lahir', formatTTL(m), false],
      ['Agama', m.agama || '', false],
      ['Anak ke', m.anakKe || '', false],
      ['Nama Ayah', m.namaAyah || '', false],
      ['Nama Ibu', m.namaIbu || '', false],
      ['Pekerjaan Ayah', m.kerjaAyah || '', false],
      ['Pekerjaan Ibu', m.kerjaIbu || '', false],
      ['No. HP Orang Tua', m.hpOrtu || '', false],
      ['Alamat', m.alamat || '', false],
      ['Desa / Kelurahan', m.desa || '', false],
      ['Kode Pos', m.kodePos || '', false],
      ['Kecamatan', m.kecamatan || '', false],
      ['Kabupaten / Kota', m.kabupaten || '', false],
      ['Provinsi', m.provinsi || '', false],
    ];
    const pasFotoHtml = m.fotoDataUrl
      ? `<img src="${m.fotoDataUrl}" alt="Pas Foto" class="rp-pasfoto-img">`
      : '<div>Pas Foto<br>3 x 4</div>';

    const renderKvRows = (rows: [string, string, boolean][]) =>
      rows
        .map(
          (r) =>
            `<tr>` +
            `<td class="rp-kv-k">${escapeHtml(r[0])}</td>` +
            `<td class="rp-kv-sep">:</td>` +
            `<td class="rp-kv-v">${r[2] ? `<strong>${escapeHtml(r[1])}</strong>` : escapeHtml(r[1])}</td>` +
            `</tr>`
        )
        .join('');

    const hal2 =
      `<div class="rp-page-content rp-p2-body">` +
      `<div class="rp-sec-bar">IDENTITAS SATUAN PAUD</div>` +
      `<table class="rp-kv-table"><tbody>${renderKvRows(idSekRows)}</tbody></table>` +
      `<div class="rp-sec-bar" style="margin-top:8pt;">DATA DIRI ANAK DIDIK</div>` +
      `<div class="rp-p2-anak-wrap">` +
      `<table class="rp-kv-table rp-kv-table-anak"><tbody>${renderKvRows(idAnakRows)}</tbody></table>` +
      `<div class="rp-pasfoto-box">${pasFotoHtml}</div>` +
      `</div>` +
      `<div class="rp-p2-ttd">` +
      `<div class="rp-p2-ttd-box">` +
      `<div>${escapeHtml(formatTitimangsa(sk))}</div>` +
      `<div>Kepala ${escapeHtml(sk.nama || 'PAUD')}</div>` +
      `<div class="rp-ttd-space"></div>` +
      `<div><strong>${escapeHtml(sk.kepsek || '')}</strong></div>` +
      (sk.nip ? `<div>NIP. ${escapeHtml(sk.nip)}</div>` : '') +
      `</div>` +
      `</div>` +
      `</div>` +
      renderPageFooter(m.nama || '', sekNamaTampil, pageCounter);
    pages.push(wrapPage(hal2, pageCounter));
  }

  // ===== HAL 3: KOP + INFO + 1. INTRAKURIKULER (NAB + JATI DIRI) =====
  pageCounter++;
  const nabContent =
    tampil?.nab !== false
      ? `<div class="rp-table-flex-slot">` +
        renderIntraTable(
          state,
          studentIndex,
          label?.nab || CURRICULUM.intrakurikulerGroups[0].defaultTitle,
          CURRICULUM.intrakurikulerGroups[0].items,
          'rp-row-nab'
        ) +
        `</div>`
      : '';
  const jdContent =
    tampil?.jd !== false
      ? `<div class="rp-table-flex-slot">` +
        renderIntraTable(
          state,
          studentIndex,
          label?.jd || CURRICULUM.intrakurikulerGroups[1].defaultTitle,
          CURRICULUM.intrakurikulerGroups[1].items,
          'rp-row-jd'
        ) +
        `</div>`
      : '';
  const intraTitle =
    tampil?.nab !== false || tampil?.jd !== false
      ? '<div class="rp-part-title">1. Intrakurikuler</div>'
      : '';
  const hal3 =
    `<div class="rp-page-content">` +
    renderKopAndInfo(state, studentIndex) +
    intraTitle +
    `<div class="rp-dual-tables">${nabContent}${jdContent}</div>` +
    `</div>` +
    renderPageFooter(m.nama || '', sekNamaTampil, pageCounter);
  pages.push(wrapPage(hal3, pageCounter));

  // ===== HAL 4: DASAR-DASAR LITERASI & STEAM (6 LINGKUP) =====
  if (tampil?.ls !== false) {
    pageCounter++;
    const hal4 =
      `<div class="rp-page-content">` +
      renderIntraTable(
        state,
        studentIndex,
        label?.ls || CURRICULUM.intrakurikulerGroups[2].defaultTitle,
        CURRICULUM.intrakurikulerGroups[2].items,
        'rp-row-ls'
      ) +
      `</div>` +
      renderPageFooter(m.nama || '', sekNamaTampil, pageCounter);
    pages.push(wrapPage(hal4, pageCounter));
  }

  // ===== HAL 5: 2. KOKURIKULER - a. 8 DIMENSI PROFIL LULUSAN =====
  if (tampil?.projek !== false) {
    pageCounter++;
    const dplRows = CURRICULUM.dplItems
      .map((d) => {
        const cap = getDeskripsiAspek(state, studentIndex, d.key);
        return (
          `<tr class="rp-row-dpl">` +
          `<td class="rp-col-no">${d.no}</td>` +
          `<td class="rp-col-dim"><strong>${escapeHtml(d.title)}</strong></td>` +
          `<td class="rp-col-dref">${escapeHtml(d.desc)}</td>` +
          `<td class="rp-col-dcap">${escapeHtml(cap)}</td>` +
          `</tr>`
        );
      })
      .join('');
    const hal5 =
      `<div class="rp-page-content">` +
      `<div class="rp-part-title">2. Kokurikuler</div>` +
      `<div class="rp-sub-title">${escapeHtml(label?.projek || 'a. Delapan Dimensi Profil Lulusan')}</div>` +
      `<div class="rp-keg-line"><strong>Nama Kegiatan :</strong> &nbsp;<strong>${escapeHtml(
        sk.namaProjek || 'kokurikuler semester ini'
      )}</strong></div>` +
      `<table class="rp-table rp-table-dpl rp-table-fill">` +
      `<colgroup>` +
      `<col style="width:5%">` +
      `<col style="width:17%">` +
      `<col style="width:37%">` +
      `<col style="width:41%">` +
      `</colgroup>` +
      `<thead>` +
      `<tr class="rp-th-banner">` +
      `<th>No</th>` +
      `<th>Dimensi</th>` +
      `<th>Deskripsi Dimensi</th>` +
      `<th>Capaian Dimensi</th>` +
      `</tr>` +
      `</thead>` +
      `<tbody>${dplRows}</tbody>` +
      `</table>` +
      `</div>` +
      renderPageFooter(m.nama || '', sekNamaTampil, pageCounter);
    pages.push(wrapPage(hal5, pageCounter));
  }

  // ===== HAL 6: b. 7 KEBIASAAN MURID INDONESIA HEBAT =====
  if (tampil?.g7 !== false) {
    pageCounter++;
    const g7Prefix = tampil?.projek === false ? '2. Kokurikuler - ' : '';
    const g7Rows = CURRICULUM.g7Items
      .map((g) => {
        const res = getG7Item(state, studentIndex, g.key);
        return (
          `<tr class="rp-row-g7">` +
          `<td class="rp-col-no">${g.no}</td>` +
          `<td class="rp-col-g7n"><strong>${escapeHtml(g.title)}</strong></td>` +
          `<td class="rp-col-g7c">${escapeHtml(res.capaian)}</td>` +
          `<td class="rp-col-g7r">${escapeHtml(res.refleksi)}</td>` +
          `<td class="rp-col-g7t">${escapeHtml(res.tindakLanjut)}</td>` +
          `</tr>`
        );
      })
      .join('');
    const hal6 =
      `<div class="rp-page-content">` +
      `<div class="rp-part-title">${escapeHtml(
        g7Prefix + (label?.g7 || 'b. Tujuh Kebiasaan Murid Indonesia Hebat')
      )}</div>` +
      `<table class="rp-table rp-table-g7 rp-table-fill">` +
      `<colgroup>` +
      `<col style="width:5%">` +
      `<col style="width:18%">` +
      `<col style="width:15%">` +
      `<col style="width:31%">` +
      `<col style="width:31%">` +
      `</colgroup>` +
      `<thead>` +
      `<tr class="rp-th-banner">` +
      `<th>No</th>` +
      `<th>Pembiasaan</th>` +
      `<th>Capaian</th>` +
      `<th>Refleksi</th>` +
      `<th>Tindak Lanjut</th>` +
      `</tr>` +
      `</thead>` +
      `<tbody>${g7Rows}</tbody>` +
      `</table>` +
      `</div>` +
      renderPageFooter(m.nama || '', sekNamaTampil, pageCounter);
    pages.push(wrapPage(hal6, pageCounter));
  }

  // ===== HAL 7: PERTUMBUHAN, KEHADIRAN, REFLEKSI ORTU, TTD =====
  pageCounter++;
  const n = m.nilai;
  const tbText = n?.tbCm !== '' && n?.tbCm != null ? `${n.tbCm} cm` : '-';
  const bbText = n?.bbKg !== '' && n?.bbKg != null ? `${n.bbKg} kg` : '-';
  const sText = n?.sakit !== '' && n?.sakit != null ? `${n.sakit} hari` : '-';
  const iText = n?.izin !== '' && n?.izin != null ? `${n.izin} hari` : '-';
  const aText = n?.alpa !== '' && n?.alpa != null ? `${n.alpa} hari` : '-';
  const skala = sk.skala;
  const ketText = `Keterangan: BB = ${skala?.BB || ''};  MB = ${skala?.MB || ''};  BSH = ${
    skala?.BSH || ''
  };  BSB = ${skala?.BSB || ''}`;

  const hal7 =
    `<div class="rp-page-content">` +
    `<div class="rp-sec-bar">DATA PERTUMBUHAN DAN KEHADIRAN</div>` +
    `<table class="rp-table rp-table-box" style="margin-top:8pt;">` +
    `<thead><tr class="rp-th-banner"><th colspan="2" style="text-align:left;padding-left:8pt;">PERTUMBUHAN ANAK</th></tr></thead>` +
    `<tbody><tr class="rp-box-row">` +
    `<td style="width:50%;text-align:center;">Tinggi Badan : &nbsp;<strong>${escapeHtml(tbText)}</strong></td>` +
    `<td style="width:50%;text-align:center;">Berat Badan : &nbsp;<strong>${escapeHtml(bbText)}</strong></td>` +
    `</tr></tbody>` +
    `</table>` +
    `<table class="rp-table rp-table-box" style="margin-top:10pt;">` +
    `<thead><tr class="rp-th-banner"><th colspan="3" style="text-align:left;padding-left:8pt;">KEHADIRAN</th></tr></thead>` +
    `<tbody><tr class="rp-box-row">` +
    `<td style="width:33.3%;text-align:center;">Sakit : &nbsp;<strong>${escapeHtml(sText)}</strong></td>` +
    `<td style="width:33.3%;text-align:center;">Izin : &nbsp;<strong>${escapeHtml(iText)}</strong></td>` +
    `<td style="width:33.4%;text-align:center;">Tanpa Keterangan : &nbsp;<strong>${escapeHtml(aText)}</strong></td>` +
    `</tr></tbody>` +
    `</table>` +
    `<table class="rp-table rp-table-box rp-table-refleksi" style="margin-top:12pt;">` +
    `<thead><tr class="rp-th-banner"><th style="text-align:left;padding-left:8pt;">REFLEKSI ORANG TUA / WALI</th></tr></thead>` +
    `<tbody><tr><td class="rp-refleksi-cell">${escapeHtml(n?.refleksi || '')}</td></tr></tbody>` +
    `</table>` +
    `<div class="rp-ket">${escapeHtml(ketText)}</div>` +
    `<div class="rp-ttd-grid">` +
    `<div class="rp-ttd-date-row">` +
    `<div></div><div></div><div>${escapeHtml(formatTitimangsa(sk))}</div>` +
    `</div>` +
    `<div class="rp-ttd-cols">` +
    `<div class="rp-ttd-col">` +
    `<div>Orang Tua / Wali</div>` +
    `<div class="rp-ttd-gap"></div>` +
    `<div>(____________________)</div>` +
    `</div>` +
    `<div class="rp-ttd-col">` +
    `<div>Kepala ${escapeHtml(sk.nama || 'PAUD')}</div>` +
    `<div class="rp-ttd-gap"></div>` +
    `<div><strong>${escapeHtml(sk.kepsek || '')}</strong></div>` +
    (sk.nip ? `<div>NIP. ${escapeHtml(sk.nip)}</div>` : '') +
    `</div>` +
    `<div class="rp-ttd-col">` +
    `<div>Guru Kelompok</div>` +
    `<div class="rp-ttd-gap"></div>` +
    `<div><strong>${escapeHtml(sk.guru || '')}</strong></div>` +
    `</div>` +
    `</div>` +
    `</div>` +
    `</div>` +
    renderPageFooter(m.nama || '', sekNamaTampil, pageCounter);
  pages.push(wrapPage(hal7, pageCounter));

  return pages.join('');
}

export function renderAllStudentsHtml(
  state: RaportState,
  options?: RenderReportOptions,
  studentIndices?: number[]
): string {
  const indices =
    Array.isArray(studentIndices) && studentIndices.length > 0
      ? studentIndices
      : (state.murid || []).map((_, idx) => idx);
  return indices
    .map((idx) => `<div class="rp-student-bundle">${renderStudentReportHtml(state, idx, options)}</div>`)
    .join('');
}
