import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aplikasi Raport PAUD — Kurikulum Merdeka',
  description:
    'Aplikasi Raport PAUD Kurikulum Merdeka berbasis Next.js & Supabase dengan login NPSN + PIN otomatis serta Mode Demo tanpa login.',
  icons: {
    icon: '/logo-default.png',
    shortcut: '/logo-default.png',
    apple: '/logo-default.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
