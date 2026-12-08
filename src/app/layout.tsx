import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, IBM_Plex_Sans, Inter } from 'next/font/google';
import './globals.css';
import Ambient from '@/components/Ambient';
import Cursor from '@/components/Cursor';

const display = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
});
const sans = Inter({ subsets: ['latin'], variable: '--font-sans' });
const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Rayan Mazouni — Portfolio',
  description: 'Développeur Data & IA, en recherche d’alternance (Mastère 2 IA, Data & Développement, IPSSI). Parcours, expérience, projets et centres d’intérêt.',
};

export const viewport: Viewport = {
  themeColor: '#0b0d10',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <Ambient />
        {children}
        <Cursor />
      </body>
    </html>
  );
}
