import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Press & Media | John Tyler Real Estate',
  description: 'Media mentions, press coverage, and market commentary featuring John Tyler, Vail Valley luxury real estate broker.',
};

const pressItems = [
  { outlet: 'Vail Daily', headline: 'Vail Valley Luxury Market Sees Sustained Demand Despite National Slowdown', date: '2026', url: '#' },
  { outlet: 'Colorado Real Estate Journal', headline: 'Top Vail Valley Brokers Weigh In on 2026 Market Outlook', date: '2026', url: '#' },
  { outlet: 'Vail Daily', headline: 'Bridge Street Office Names Tyler Branch Manager', date: '2024', url: '#' },
  { outlet: 'RealTrends', headline: 'Colorado\'s Top Small Teams: #93 Nationally', date: '2023', url: '#' },
];

export default function Press() {
  return (
    <>
      <section style={{ background: 'var(--navy)', padding: '80px 32px 60px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <span className="section-label">Press & Media</span>
          <h1 className="font-serif" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, color: 'var(--cream)' }}>
            In the News
          </h1>
        </div>
      </section>

      <section style={{ padding: '64px 32px', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 64, alignItems: 'start' }} className="press-grid">
          <div>
            {pressItems.map((item, i) => (
              <a key={i} href={item.url} style={{ display: 'block', textDecoration: 'none', borderBottom: '1px solid var(--cream-dark)', padding: '28px 0', transition: 'background 0.2s' }}>
                <div style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 8 }}>{item.outlet} · {item.date}</div>
                <div className="font-serif" style={{ fontSize: '1.2rem', color: 'var(--navy)', lineHeight: 1.35 }}>{item.headline}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--stone)', marginTop: 10 }}>Read Article →</div>
              </a>
            ))}

            <div style={{ background: 'var(--cream-dark)', padding: '32px', marginTop: 32 }}>
              <div className="font-serif" style={{ fontSize: '1.1rem', color: 'var(--navy)', marginBottom: 10 }}>Media Inquiries</div>
              <p style={{ fontSize: '0.85rem', color: 'var(--stone)', lineHeight: 1.7, marginBottom: 20 }}>
                For market commentary, expert quotes, or press inquiries, please reach out directly.
              </p>
              <Link href="/contact" className="btn-outline-dark" style={{ fontSize: '0.68rem' }}>Contact John</Link>
            </div>
          </div>

          <div>
            <div style={{ background: 'var(--navy)', padding: '32px' }}>
              <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 16 }}>Recognition</div>
              {[
                '#93 Colorado Small Teams — RealTrends 2023',
                'Branch Manager — SSF Vail Bridge Street',
                '$850M+ Career Volume',
                '20+ Years Licensed in Colorado',
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 14, alignItems: 'flex-start' }}>
                  <div style={{ width: 4, height: 4, background: 'var(--gold)', marginTop: 7, flexShrink: 0 }} />
                  <span style={{ fontSize: '0.82rem', color: 'var(--cream)', lineHeight: 1.5 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) { .press-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </>
  );
}
