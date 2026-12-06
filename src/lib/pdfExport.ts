'use client';

import { renderAllStudentsHtml, renderStudentReportHtml } from './reportRenderer';
import type { RaportState } from './types';

export interface PdfExportOptions {
  studentIndex?: number; // jika diisi => 1 murid
  studentIndices?: number[]; // jika diisi => daftar indeks murid terfilter
  filename: string;
  onProgress?: (current: number, total: number) => void;
}

export async function downloadReportPdf(
  state: RaportState,
  options: PdfExportOptions
): Promise<void> {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import('html2canvas'),
    import('jspdf'),
  ]);

  const html =
    typeof options.studentIndex === 'number'
      ? renderStudentReportHtml(state, options.studentIndex, { showBadges: false })
      : renderAllStudentsHtml(state, { showBadges: false }, options.studentIndices);

  // Mount di luar layar pada ukuran presisi A4 (210mm x 297mm) agar hasil PDF identik & tajam
  const host = document.createElement('div');
  host.setAttribute('aria-hidden', 'true');
  host.style.position = 'fixed';
  host.style.left = '-10000px';
  host.style.top = '0';
  host.style.width = '210mm';
  host.style.background = '#FFFFFF';
  host.style.zIndex = '-1';
  host.innerHTML = html;
  document.body.appendChild(host);

  try {
    // Tunggu semua gambar (logo / pas foto) selesai dimuat
    const imgs = Array.from(host.querySelectorAll('img'));
    await Promise.all(
      imgs.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise<void>((resolve) => {
              img.onload = () => resolve();
              img.onerror = () => resolve();
            })
      )
    );

    const pages = Array.from(host.querySelectorAll<HTMLElement>('.a4-page'));
    if (pages.length === 0) {
      throw new Error('Tidak ada halaman raport untuk diekspor.');
    }

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    for (let i = 0; i < pages.length; i++) {
      options.onProgress?.(i + 1, pages.length);
      const pageEl = pages[i];
      pageEl.style.boxShadow = 'none';
      pageEl.style.margin = '0';

      const canvas = await html2canvas(pageEl, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#FFFFFF',
        logging: false,
        windowWidth: pageEl.scrollWidth || 794,
        windowHeight: pageEl.scrollHeight || 1123,
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      if (i > 0) {
        pdf.addPage('a4', 'portrait');
      }
      pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
    }

    pdf.save(options.filename);
  } finally {
    document.body.removeChild(host);
  }
}
