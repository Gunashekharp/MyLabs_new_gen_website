import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import { LenisProvider } from '@/components/LenisProvider';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const sora = Sora({ subsets: ['latin'], variable: '--font-sora' });

export const metadata: Metadata = {
  title: 'Cinematic scroll — Mylab Trivitron demo',
  description: 'Full-screen GSAP ScrollTrigger + Lenis',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} lenis lenis-smooth`}>
      <body style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
