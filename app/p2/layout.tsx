import type { Metadata } from 'next';
import { Newsreader, Plus_Jakarta_Sans } from 'next/font/google';
import './p2.css';
import P2Nav from '@/components/p2/P2Nav';

const newsreader = Newsreader({ subsets: ['latin'], variable: '--font-headline', style: ['normal', 'italic'] });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'Editor Portfolio & Marketplace',
  description: 'Creative editing assets for photographers and videographers.',
};

export default function P2Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${newsreader.variable} ${plusJakarta.variable} p2-root`}>
      <P2Nav />
      <main>{children}</main>
      <footer className="p2-footer">
        <div className="p2-container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <span className="p2-logo">Editor</span>
            <span style={{ fontSize: '0.875rem', color: 'var(--p2-on-surface-variant)' }}>© 2026 Editor Marketplace. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
