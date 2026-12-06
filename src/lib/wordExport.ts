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

export function buildWordHtml(state: RaportState, studentIndices: number[]): string {
  const sk = state.sekolah;
  const tampil = sk.tampil;
  const label = sk.label;
  const isSemester2 = kodeSemester(sk.semester || '') === '2';

  const sections = (studentIndices || [])
    .map((idx, orderIdx) => {
      const m = state.murid[idx];
      if (!m) return '';
      const breakHtml = orderIdx > 0 ? '<br clear="all" style="page-break-before:always">' : '';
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
      const logoCover = sk.logoDataUrl
        ? `<img src="${sk.logoDataUrl}" width="120" height="120" style="object-fit:contain;">`
        : '';
      const logoKop = sk.logoDataUrl
        ? `<img src="${sk.logoDataUrl}" width="56" height="56" style="object-fit:contain;">`
        : '';
      const usia = hitungUsia(m.tanggalLahir, sk.tanggal);
      const kelMurid = getKelompokMurid(m, sk);
      const kelUsia = kelMurid + (usia ? ` / ${usia}` : '');

      const kopBlock =
        `<table width="100%" cellspacing="0" cellpadding="4" style="border-bottom:3px double #1F2937;margin-bottom:6pt;">` +
        `<tr>` +
        `<td width="16%" align="center" valign="middle">${logoKop}</td>` +
        `<td width="68%" align="center" valign="middle">` +
        `<div style="font-size:13.5pt;font-weight:bold;">LAPORAN HASIL BELAJAR MURID</div>` +
        `<div style="font-size:11.5pt;font-weight:bold;">${escapeHtml(String(sk.nama || '').toUpperCase())}</div>` +
        `<div style="font-size:9.5pt;">Tahun Pelajaran ${escapeHtml(sk.tahunAjaran || '')}</div>` +
        `</td>` +
        `<td width="16%"></td>` +
        `</tr>` +
        `</table>` +
        `<table width="100%" cellspacing="0" cellpadding="2" style="font-size:9.5pt;margin-bottom:6pt;">` +
        `<tr><td width="18%">Nama Murid</td><td width="34%"><b>: ${escapeHtml(String(m.nama || '').toUpperCase())}</b></td><td width="18%">Kelompok/Usia</td><td width="30%"><b>: ${escapeHtml(kelUsia)}</b></td></tr>` +
        `<tr><td>Tahun Pelajaran</td><td><b>: ${escapeHtml(sk.tahunAjaran || '')}</b></td><td>Fase</td><td><b>: ${escapeHtml(sk.fase || '')}</b></td></tr>` +
        `<tr><td>Semester</td><td><b>: ${escapeHtml(sk.semester || '')}</b></td><td>NIK</td><td><b>: ${escapeHtml(m.nik || '')}</b></td></tr>` +
        `</table>`;

      function wordIntra(title: string, items: CurriculumAspectItem[]): string {
        return (
          `<table width="100%" cellspacing="0" cellpadding="4" style="border-collapse:collapse;font-size:8.5pt;margin-bottom:6pt;">` +
          `<tr><th colspan="3" style="background:#E2E8F0;border:1px solid #1F2937;text-align:center;font-size:10pt;">${escapeHtml(title)}</th></tr>` +
          `<tr>` +
          `<th width="19%" style="background:#F1F5F9;border:1px solid #1F2937;">Lingkup Capaian Pembelajaran</th>` +
          `<th width="41%" style="background:#F1F5F9;border:1px solid #1F2937;">Deskripsi Lingkup Capaian Pembelajaran</th>` +
          `<th width="40%" style="background:#F1F5F9;border:1px solid #1F2937;">Hasil Capaian Murid</th>` +
          `</tr>` +
          items
            .map(
              (it) =>
                `<tr>` +
                `<td align="center" valign="top" style="border:1px solid #1F2937;"><b>${escapeHtml(it.title)}</b></td>` +
                `<td valign="top" style="border:1px solid #1F2937;">${escapeHtml(it.desc)}</td>` +
                `<td valign="top" style="border:1px solid #1F2937;">${escapeHtml(getDeskripsiAspek(state, idx, it.key))}</td>` +
                `</tr>`
            )
            .join('') +
          `</table>`
        );
      }

      const idSekRows: [string, string][] = [
        ['Nama Satuan PAUD', sk.nama || ''],
        ['NPSN', sk.npsn || ''],
        ['Alamat (jalan / dusun)', sk.alamat || ''],
        ['Desa / Kelurahan', sk.desa || ''],
        ['Kecamatan', sk.kecamatan || ''],
        ['Kabupaten / Kota', sk.kabupaten || ''],
        ['Provinsi', sk.provinsi || ''],
        ['Kode Pos', sk.kodePos || ''],
        ['Telepon / HP', sk.telp || ''],
        ['Email', sk.email || ''],
      ];
      const idAnakRows: [string, string][] = [
        ['Nama Lengkap', m.nama || ''],
        ['Nama Panggilan', m.panggilan || ''],
        ['NISN / NIS', m.nisn || ''],
        ['NIK', m.nik || ''],
        ['Jenis Kelamin', m.jk || ''],
        ['Tempat, Tanggal Lahir', formatTTL(m)],
        ['Agama', m.agama || ''],
        ['Anak ke', m.anakKe || ''],
        ['Nama Ayah', m.namaAyah || ''],
        ['Nama Ibu', m.namaIbu || ''],
        ['Pekerjaan Ayah', m.kerjaAyah || ''],
        ['Pekerjaan Ibu', m.kerjaIbu || ''],
        ['No. HP Orang Tua', m.hpOrtu || ''],
        ['Alamat', m.alamat || ''],
        ['Desa / Kelurahan', m.desa || ''],
        ['Kode Pos', m.kodePos || ''],
        ['Kecamatan', m.kecamatan || ''],
        ['Kabupaten / Kota', m.kabupaten || ''],
        ['Provinsi', m.provinsi || ''],
      ];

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
      const fotoCell = m.fotoDataUrl
        ? `<img src="${m.fotoDataUrl}" width="85" height="113" style="object-fit:cover;">`
        : 'Pas Foto<br>3 x 4';

      const coverAndIdentityHtml = isSemester2
        ? ''
        : `<div align="center" style="padding-top:20pt;">` +
          `<div style="font-size:22pt;font-weight:bold;">LAPORAN</div>` +
          `<div style="font-size:22pt;font-weight:bold;">HASIL BELAJAR MURID</div>` +
          `<div style="font-size:13pt;font-weight:bold;margin-bottom:24pt;">PENDIDIKAN ANAK USIA DINI (PAUD)</div>` +
          `<div style="margin:24pt 0;">${logoCover}</div>` +
          `<div style="font-size:10pt;font-weight:bold;margin-top:28pt;margin-bottom:4pt;">NAMA ANAK DIDIK</div>` +
          `<table width="72%" cellspacing="0" cellpadding="8" style="border-collapse:collapse;"><tr><td align="center" style="border:2px solid #1F2937;font-size:16pt;font-weight:bold;">${escapeHtml(String(m.nama || '').toUpperCase())}</td></tr></table>` +
          `<div style="font-size:10pt;font-weight:bold;margin-top:16pt;margin-bottom:4pt;">NOMOR INDUK SISWA NASIONAL (NISN)</div>` +
          `<table width="72%" cellspacing="0" cellpadding="6" style="border-collapse:collapse;"><tr><td align="center" style="border:2px solid #1F2937;font-size:14pt;font-weight:bold;">${escapeHtml(m.nisn || '')}</td></tr></table>` +
          `<div style="font-size:11pt;font-weight:bold;margin-top:28pt;">TAHUN PELAJARAN &nbsp;${escapeHtml(sk.tahunAjaran || '')}</div>` +
          `<div style="font-size:11pt;font-weight:bold;margin-top:4pt;">KELOMPOK &nbsp;${escapeHtml(kelMurid)}</div>` +
          `<div style="font-size:16pt;font-weight:bold;margin-top:60pt;">${escapeHtml(String(sk.nama || '').toUpperCase())}</div>` +
          `<div style="font-size:10pt;">${escapeHtml(addr1)}</div>` +
          `<div style="font-size:10pt;">${escapeHtml(addr2)}</div>` +
          `<div style="font-size:10pt;">${escapeHtml(kontak)}</div>` +
          `</div>` +
          `<br clear="all" style="page-break-before:always">` +
          `<div align="center" style="font-size:12pt;font-weight:bold;border-bottom:2px solid #1F2937;padding-bottom:4pt;margin-bottom:6pt;">IDENTITAS SATUAN PAUD</div>` +
          `<table width="100%" cellspacing="0" cellpadding="2" style="font-size:9.5pt;">` +
          idSekRows
            .map(
              (r, k) =>
                `<tr><td width="27%">${escapeHtml(r[0])}</td><td width="73%">${
                  k === 0 ? `<b>: ${escapeHtml(r[1])}</b>` : `: ${escapeHtml(r[1])}`
                }</td></tr>`
            )
            .join('') +
          `</table>` +
          `<div align="center" style="font-size:12pt;font-weight:bold;border-bottom:2px solid #1F2937;padding-bottom:4pt;margin:10pt 0 6pt;">DATA DIRI ANAK DIDIK</div>` +
          `<table width="100%" cellspacing="0" cellpadding="2" style="font-size:9.5pt;">` +
          idAnakRows
            .map((r, k) => {
              const rightTd =
                k === 0
                  ? `<td rowspan="7" width="18%" align="center" valign="middle" style="border:1.5px solid #1F2937;">${fotoCell}</td>`
                  : k >= 7
                  ? '<td></td>'
                  : '';
              const valTd =
                k < 7
                  ? `<td width="55%">${k === 0 ? `<b>: ${escapeHtml(r[1])}</b>` : `: ${escapeHtml(r[1])}`}</td>`
                  : `<td>: ${escapeHtml(r[1])}</td>`;
              return `<tr><td width="27%">${escapeHtml(r[0])}</td>${valTd}${rightTd}</tr>`;
            })
            .join('') +
          `</table>` +
          `<table width="100%" style="margin-top:16pt;font-size:9.5pt;"><tr><td width="58%"></td><td width="42%" align="center">` +
          `${escapeHtml(formatTitimangsa(sk))}<br>Kepala ${escapeHtml(sk.nama || 'PAUD')}<br><br><br><br>` +
          `<b>${escapeHtml(sk.kepsek || '')}</b>${sk.nip ? `<br>NIP. ${escapeHtml(sk.nip)}` : ''}` +
          `</td></tr></table>` +
          `<br clear="all" style="page-break-before:always">`;

      return (
        breakHtml +
        coverAndIdentityHtml +
        kopBlock +
        (tampil?.nab !== false || tampil?.jd !== false
          ? '<div style="font-size:11pt;font-weight:bold;margin-bottom:4pt;">1. Intrakurikuler</div>'
          : '') +
        (tampil?.nab !== false
          ? wordIntra(label?.nab || CURRICULUM.intrakurikulerGroups[0].defaultTitle, CURRICULUM.intrakurikulerGroups[0].items)
          : '') +
        (tampil?.jd !== false
          ? wordIntra(label?.jd || CURRICULUM.intrakurikulerGroups[1].defaultTitle, CURRICULUM.intrakurikulerGroups[1].items)
          : '') +
        (tampil?.ls !== false
          ? '<br clear="all" style="page-break-before:always">' +
            wordIntra(label?.ls || CURRICULUM.intrakurikulerGroups[2].defaultTitle, CURRICULUM.intrakurikulerGroups[2].items)
          : '') +
        (tampil?.projek !== false
          ? `<br clear="all" style="page-break-before:always">` +
            `<div style="font-size:11pt;font-weight:bold;">2. Kokurikuler</div>` +
            `<div style="font-size:10pt;font-weight:bold;">${escapeHtml(label?.projek || 'a. Delapan Dimensi Profil Lulusan')}</div>` +
            `<div style="font-size:9.5pt;font-weight:bold;margin-bottom:5pt;">Nama Kegiatan : ${escapeHtml(sk.namaProjek || 'kokurikuler semester ini')}</div>` +
            `<table width="100%" cellspacing="0" cellpadding="4" style="border-collapse:collapse;font-size:8.5pt;">` +
            `<tr><th width="5%" style="background:#E2E8F0;border:1px solid #1F2937;">No</th><th width="18%" style="background:#E2E8F0;border:1px solid #1F2937;">Dimensi</th><th width="36%" style="background:#E2E8F0;border:1px solid #1F2937;">Deskripsi Dimensi</th><th width="41%" style="background:#E2E8F0;border:1px solid #1F2937;">Capaian Dimensi</th></tr>` +
            CURRICULUM.dplItems
              .map(
                (d) =>
                  `<tr><td align="center" valign="top" style="border:1px solid #1F2937;">${d.no}</td><td align="center" valign="top" style="border:1px solid #1F2937;"><b>${escapeHtml(d.title)}</b></td><td valign="top" style="border:1px solid #1F2937;">${escapeHtml(d.desc)}</td><td valign="top" style="border:1px solid #1F2937;">${escapeHtml(getDeskripsiAspek(state, idx, d.key))}</td></tr>`
              )
              .join('') +
            `</table>`
          : '') +
        (tampil?.g7 !== false
          ? `<br clear="all" style="page-break-before:always">` +
            `<div style="font-size:11pt;font-weight:bold;margin-bottom:6pt;">${escapeHtml(
              (tampil?.projek === false ? '2. Kokurikuler - ' : '') +
                (label?.g7 || 'b. Tujuh Kebiasaan Murid Indonesia Hebat')
            )}</div>` +
            `<table width="100%" cellspacing="0" cellpadding="4" style="border-collapse:collapse;font-size:9pt;">` +
            `<tr><th width="5%" style="background:#E2E8F0;border:1px solid #1F2937;">No</th><th width="18%" style="background:#E2E8F0;border:1px solid #1F2937;">Pembiasaan</th><th width="16%" style="background:#E2E8F0;border:1px solid #1F2937;">Capaian</th><th width="31%" style="background:#E2E8F0;border:1px solid #1F2937;">Refleksi</th><th width="30%" style="background:#E2E8F0;border:1px solid #1F2937;">Tindak Lanjut</th></tr>` +
            CURRICULUM.g7Items
              .map((g) => {
                const res = getG7Item(state, idx, g.key);
                return `<tr><td align="center" valign="top" style="border:1px solid #1F2937;">${g.no}</td><td align="center" valign="top" style="border:1px solid #1F2937;"><b>${escapeHtml(g.title)}</b></td><td align="center" valign="middle" style="border:1px solid #1F2937;">${escapeHtml(res.capaian)}</td><td valign="top" style="border:1px solid #1F2937;">${escapeHtml(res.refleksi)}</td><td valign="top" style="border:1px solid #1F2937;">${escapeHtml(res.tindakLanjut)}</td></tr>`;
              })
              .join('') +
            `</table>`
          : '') +
        `<br clear="all" style="page-break-before:always">` +
        `<div align="center" style="font-size:12pt;font-weight:bold;border-bottom:2px solid #1F2937;padding-bottom:4pt;margin-bottom:10pt;">DATA PERTUMBUHAN DAN KEHADIRAN</div>` +
        `<table width="100%" cellspacing="0" cellpadding="6" style="border-collapse:collapse;font-size:9.5pt;margin-bottom:10pt;">` +
        `<tr><th colspan="2" align="left" style="background:#E2E8F0;border:1px solid #1F2937;">PERTUMBUHAN ANAK</th></tr>` +
        `<tr><td width="50%" align="center" style="border:1px solid #1F2937;">Tinggi Badan : ${escapeHtml(tbText)}</td><td width="50%" align="center" style="border:1px solid #1F2937;">Berat Badan : ${escapeHtml(bbText)}</td></tr>` +
        `</table>` +
        `<table width="100%" cellspacing="0" cellpadding="6" style="border-collapse:collapse;font-size:9.5pt;margin-bottom:10pt;">` +
        `<tr><th colspan="3" align="left" style="background:#E2E8F0;border:1px solid #1F2937;">KEHADIRAN</th></tr>` +
        `<tr><td width="33%" align="center" style="border:1px solid #1F2937;">Sakit : ${escapeHtml(sText)}</td><td width="33%" align="center" style="border:1px solid #1F2937;">Izin : ${escapeHtml(iText)}</td><td width="34%" align="center" style="border:1px solid #1F2937;">Tanpa Keterangan : ${escapeHtml(aText)}</td></tr>` +
        `</table>` +
        `<table width="100%" cellspacing="0" cellpadding="6" style="border-collapse:collapse;font-size:9.5pt;margin-bottom:8pt;">` +
        `<tr><th align="left" style="background:#E2E8F0;border:1px solid #1F2937;">REFLEKSI ORANG TUA / WALI</th></tr>` +
        `<tr><td height="75" valign="top" style="border:1px solid #1F2937;">${escapeHtml(n?.refleksi || '')}</td></tr>` +
        `</table>` +
        `<div style="font-size:8.5pt;font-style:italic;color:#475569;margin-bottom:18pt;">${escapeHtml(ketText)}</div>` +
        `<table width="100%" style="font-size:9.5pt;text-align:center;">` +
        `<tr><td width="33%"></td><td width="34%"></td><td width="33%">${escapeHtml(formatTitimangsa(sk))}</td></tr>` +
        `<tr><td>Orang Tua / Wali</td><td>Kepala ${escapeHtml(sk.nama || 'PAUD')}</td><td>Guru Kelompok</td></tr>` +
        `<tr><td height="48"></td><td></td><td></td></tr>` +
        `<tr><td>(____________________)</td><td><b>${escapeHtml(sk.kepsek || '')}</b></td><td><b>${escapeHtml(sk.guru || '')}</b></td></tr>` +
        `<tr><td></td><td>${sk.nip ? `NIP. ${escapeHtml(sk.nip)}` : ''}</td><td></td></tr>` +
        `</table>`
      );
    })
    .join('');

  return (
    `<html xmlns:o="urn:schemas-microsoft-com:office:office" ` +
    `xmlns:w="urn:schemas-microsoft-com:office:word" ` +
    `xmlns="http://www.w3.org/TR/REC-html40">` +
    `<head><meta charset="utf-8"><title>Laporan Hasil Belajar Murid</title>` +
    `<style>` +
    `@page Section1 { size: 210mm 297mm; margin: 14mm 14mm 14mm 14mm; mso-page-orientation: portrait; } ` +
    `div.Section1 { page: Section1; font-family: Arial, sans-serif; color: #1F2937; } ` +
    `body { font-family: Arial, sans-serif; color: #1F2937; } ` +
    `</style></head>` +
    `<body><div class="Section1">${sections}</div></body></html>`
  );
}

export function downloadWordFile(state: RaportState, studentIndices: number[], filename: string): void {
  const html = buildWordHtml(state, studentIndices);
  const blob = new Blob(['\ufeff', html], { type: 'application/msword;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}
