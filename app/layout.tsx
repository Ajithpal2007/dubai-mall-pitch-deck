import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import BackToTop from '@/components/BackToTop';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: 'Dubai Mall | Interactive Pitch Deck',
  description: 'A cinematic, video-first interactive sales deck for Dubai Mall.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${playfair.variable}`}>
      <body className="bg-black text-white antialiased selection:bg-white selection:text-black overflow-x-hidden min-h-screen" suppressHydrationWarning>
        <Navbar />
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
