import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Vail Valley Guides | Local Insider Guides | John Tyler Real Estate',
  description: 'Local insider guides to the Vail Valley — skiing, dining, buying, market reports, and more from a broker who has lived here for over four decades.',
};

const guides = [
  { slug: 'buying-in-vail', title: 'The Complete Guide to Buying in the Vail Valley', desc: 'Everything you need to know before making an offer — from understanding the MLS to navigating inspections in a mountain market.', img: '1551524559-8af4e6624178', category: 'Buyer Guide' },
  { slug: 'ski-season-guide', title: 'Vail Valley Ski Season: What Property Owners Need to Know', desc: 'HOA rules, rental periods, seasonal access, and how to maximize the return on your mountain property during ski season.', img: '1506905925346-21bda4d32df4', category: 'Lifestyle' },
  { slug: 'summer-in-vail', title: 'Summer in the Vail Valley: Why It\'s No Longer Just a Ski Town', desc: 'The case for year-round ownership — summer events, outdoor recreation, and the growing appeal of Vail as a warm-weather destination.', img: '1478827536114-da961b7f86d2', category: 'Lifestyle' },
  { slug: 'market-report-q1-2026', title: 'Q1 2026 Vail Valley Market Report', desc: 'Median prices, days on market, inventory levels, and what the numbers mean for buyers and sellers in Q1 2026.', img: '1564069114553-7215e1ff1890', category: 'Market Report' },
];

export default function VailGuides() {
  return (
    <>
      <section style={{ background: 'var(--navy)', padding: '80px 32px 60px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1551524559-8af4e6624178?auto=format&fit=crop&w=1800&q=40)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.1 }} />
        <div style={{ position: 'relative', maxWidth: 1280, margin: '0 auto' }}>
          <span className="section-label">Vail Guides</span>
          <h1 className="font-serif" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.2, maxWidth: 580 }}>
            Insider knowledge from over four decades in the valley.
          </h1>
          <p style={{ fontSize: '1rem', color: 'var(--stone-light)', marginTop: 16, maxWidth: 540, lineHeight: 1.7 }}>
            Buying guides, lifestyle guides, and market reports — written by someone who actually lives here, not a content team.
          </p>
        </div>
      </section>

      <section style={{ padding: '64px 32px', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 3 }} className="guides-grid">
          {guides.map((g) => (
            <Link key={g.slug} href={`/vail-guides/${g.slug}`} style={{ textDecoration: 'none', background: 'var(--cream-dark)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ backgroundImage: `url(https://images.unsplash.com/photo-${g.img}?auto=format&fit=crop&w=800&q=60)`, backgroundSize: 'cover', backgroundPosition: 'center', height: 240 }} />
              <div style={{ padding: '32px 28px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 10, display: 'block' }}>{g.category}</span>
                <h2 className="font-serif" style={{ fontSize: '1.2rem', color: 'var(--navy)', lineHeight: 1.3, marginBottom: 12 }}>{g.title}</h2>
                <p style={{ fontSize: '0.82rem', color: 'var(--stone)', lineHeight: 1.6, flex: 1 }}>{g.desc}</p>
                <div style={{ fontSize: '0.72rem', color: 'var(--gold)', marginTop: 20 }}>Read Guide →</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section style={{ background: 'var(--navy-light)', padding: '64px 32px', textAlign: 'center', borderTop: '1px solid rgba(201,168,76,0.15)' }}>
        <div style={{ maxWidth: 480, margin: '0 auto' }}>
          <span className="section-label" style={{ display: 'block' }}>Free Download</span>
          <h2 className="font-serif" style={{ fontSize: '1.8rem', fontWeight: 500, color: 'var(--cream)', marginBottom: 14 }}>The Vail Valley Buyer&apos;s Guide</h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--stone-light)', lineHeight: 1.7, marginBottom: 28 }}>
            20 pages of insider knowledge on buying in the Vail Valley. Market data, neighborhood breakdowns, what to know before you buy.
          </p>
          <form style={{ display: 'flex', maxWidth: 400, margin: '0 auto' }}>
            <input type="email" placeholder="Your email address" style={{ flex: 1, padding: '13px 16px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(201,168,76,0.3)', borderRight: 'none', color: 'var(--cream)', fontSize: '0.85rem', outline: 'none' }} />
            <button type="submit" className="btn-primary" style={{ whiteSpace: 'nowrap', cursor: 'pointer', border: 'none', fontSize: '0.68rem' }}>Download</button>
          </form>
        </div>
      </section>

      <style>{`
        @media (max-width: 640px) { .guides-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </>
  );
}
