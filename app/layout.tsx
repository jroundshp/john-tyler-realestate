import type { Metadata } from 'next';
import './globals.css';
import Nav from './components/Nav';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: 'John Tyler Real Estate | Vail Valley Luxury Properties',
  description: 'Third-generation Vail native with $850M+ in career sales. Specializing in luxury real estate in Vail, Beaver Creek, and the surrounding valley. Contact John Tyler at Slifer Smith & Frampton.',
  keywords: 'Vail real estate, Beaver Creek homes, luxury mountain real estate, John Tyler realtor, Slifer Smith Frampton Vail',
  openGraph: {
    title: 'John Tyler Real Estate | Vail Valley',
    description: 'Third-generation Vail native. $850M+ in career sales. Your trusted partner in Vail Valley luxury real estate.',
    type: 'website',
    url: 'https://johntylerrealestate.com',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Nav />
        <main style={{ flex: 1 }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
