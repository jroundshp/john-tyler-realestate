import type { Metadata } from 'next';
import Link from 'next/link';
import { neighborhoods } from '../lib/neighborhoods';

export const metadata: Metadata = {
  title: 'Vail Valley Neighborhoods | John Tyler Real Estate',
  description: 'Explore Vail Village, Beaver Creek, Lionshead, Bachelor Gulch, EagleVail, and East Vail. In-depth neighborhood guides from the Vail Valley\'s most tenured broker.',
};

export default function NeighborhoodsIndex() {
  return (
    <>
      <section style={{ background: 'var(--navy)', padding: '80px 32px 60px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1551524559-8af4e6624178?auto=format&fit=crop&w=1800&q=40)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.12 }} />
        <div style={{ position: 'relative', maxWidth: 1280, margin: '0 auto' }}>
          <span className="section-label">Neighborhoods</span>
          <h1 className="font-serif" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.2, maxWidth: 600 }}>
            Know the valley before you buy in it.
          </h1>
          <p style={{ fontSize: '1rem', color: 'var(--stone-light)', lineHeight: 1.7, maxWidth: 560, marginTop: 16 }}>
            Every neighborhood in the Vail Valley has its own character, price range, and lifestyle. Here&apos;s what 40+ years of local knowledge looks like on paper.
          </p>
        </div>
      </section>

      <section style={{ padding: '72px 32px', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 3 }} className="nb-index-grid">
          {neighborhoods.map((n) => (
            <Link key={n.slug} href={`/neighborhoods/${n.slug}`} style={{ textDecoration: 'none', display: 'grid', gridTemplateColumns: '280px 1fr', overflow: 'hidden', background: 'var(--cream-dark)' }} className="nb-row">
              <div style={{ backgroundImage: `url(https://images.unsplash.com/photo-${n.heroImg}?auto=format&fit=crop&w=400&q=60)`, backgroundSize: 'cover', backgroundPosition: 'center', minHeight: 220 }} />
              <div style={{ padding: '32px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 8 }}>{n.priceRange}</div>
                  <div className="font-serif" style={{ fontSize: '1.3rem', color: 'var(--navy)', marginBottom: 8 }}>{n.name}</div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--stone)', lineHeight: 1.6 }}>{n.tagline}</p>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
                  {n.propertyTypes.slice(0, 2).map(t => (
                    <span key={t} style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--stone)', border: '1px solid var(--cream-dark)', background: 'white', padding: '3px 10px' }}>{t}</span>
                  ))}
                  <span style={{ fontSize: '0.7rem', color: 'var(--gold)', alignSelf: 'center', marginLeft: 'auto' }}>Explore →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section style={{ background: 'var(--gold)', padding: '56px 32px', textAlign: 'center' }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          <h2 className="font-serif" style={{ fontSize: '1.8rem', fontWeight: 600, color: 'var(--navy)', marginBottom: 12 }}>Not sure which neighborhood is right for you?</h2>
          <p style={{ fontSize: '0.9rem', color: 'rgba(10,22,40,0.72)', marginBottom: 24, lineHeight: 1.7 }}>That&apos;s exactly the conversation John Tyler is built for. Let&apos;s talk through your priorities.</p>
          <Link href="/contact" className="btn-outline-dark">Schedule a Conversation</Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) { .nb-index-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 640px) { .nb-row { grid-template-columns: 1fr !important; } .nb-row > div:first-child { min-height: 180px !important; } }
      `}</style>
    </>
  );
}
