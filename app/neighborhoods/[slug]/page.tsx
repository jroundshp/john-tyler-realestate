import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { neighborhoods, getNeighborhood } from '../../lib/neighborhoods';

export async function generateStaticParams() {
  return neighborhoods.map(n => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const n = getNeighborhood(slug);
  if (!n) return {};
  return {
    title: `${n.name} Real Estate | Vail Valley | John Tyler`,
    description: `${n.tagline} Price range: ${n.priceRange}. Expert guidance from John Tyler, the Vail Valley's most tenured broker.`,
    keywords: `${n.name} real estate, ${n.name} homes for sale, Vail Valley luxury real estate`,
  };
}

export default async function NeighborhoodPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = getNeighborhood(slug);
  if (!n) notFound();

  const others = neighborhoods.filter(nb => nb.slug !== n.slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section style={{ position: 'relative', height: '60vh', minHeight: 420, display: 'flex', alignItems: 'flex-end' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(https://images.unsplash.com/photo-${n.heroImg}?auto=format&fit=crop&w=1600&q=70)`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,22,40,0.9) 0%, rgba(10,22,40,0.3) 60%)' }} />
        <div style={{ position: 'relative', maxWidth: 1280, margin: '0 auto', padding: '0 32px 56px', width: '100%' }}>
          <Link href="/neighborhoods" style={{ fontSize: '0.68rem', color: 'var(--stone-light)', textDecoration: 'none', letterSpacing: '0.1em', marginBottom: 16, display: 'inline-block' }}>← All Neighborhoods</Link>
          <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 8 }}>{n.priceRange}</div>
          <h1 className="font-serif" style={{ fontSize: 'clamp(2rem, 5vw, 3.4rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.15 }}>{n.name}</h1>
          <p style={{ fontSize: '1rem', color: 'var(--stone-light)', marginTop: 10, maxWidth: 560 }}>{n.tagline}</p>
        </div>
      </section>

      {/* Stats strip */}
      <section style={{ background: 'var(--navy-light)', borderBottom: '1px solid rgba(201,168,76,0.15)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px', display: 'flex', gap: 0, flexWrap: 'wrap' }}>
          {[
            { label: 'Price Range', value: n.priceRange },
            { label: 'Median Sale Price', value: n.medianPrice },
            { label: 'Property Types', value: n.propertyTypes.length + ' types' },
          ].map((s, i) => (
            <div key={i} style={{ padding: '24px 32px', borderRight: '1px solid rgba(255,255,255,0.06)', flex: '1 1 180px' }}>
              <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--stone-light)', marginBottom: 4 }}>{s.label}</div>
              <div className="font-serif" style={{ fontSize: '1.2rem', color: 'var(--gold)' }}>{s.value}</div>
            </div>
          ))}
          <div style={{ padding: '24px 32px', flex: '1 1 180px' }}>
            <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--stone-light)', marginBottom: 4 }}>Property Types</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--cream)' }}>{n.propertyTypes.join(' · ')}</div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section style={{ padding: '72px 32px', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 72, alignItems: 'start' }} className="nb-content-grid">
          <div>
            {n.description.map((para, i) => (
              <p key={i} style={{ fontSize: '0.95rem', lineHeight: 1.85, color: 'var(--text)', marginBottom: 20 }}>{para}</p>
            ))}

            <h2 className="font-serif" style={{ fontSize: '1.4rem', color: 'var(--navy)', marginTop: 48, marginBottom: 16 }}>Lifestyle</h2>
            <div className="gold-line" style={{ margin: '0 0 20px' }} />
            <p style={{ fontSize: '0.95rem', lineHeight: 1.85, color: 'var(--text)', marginBottom: 32 }}>{n.lifestyle}</p>

            <h2 className="font-serif" style={{ fontSize: '1.4rem', color: 'var(--navy)', marginBottom: 16 }}>Who It&apos;s For</h2>
            <div className="gold-line" style={{ margin: '0 0 20px' }} />
            <p style={{ fontSize: '0.95rem', lineHeight: 1.85, color: 'var(--text)', marginBottom: 40 }}>{n.whoItsFor}</p>

            {/* IDX Placeholder */}
            <div style={{ background: 'var(--navy)', padding: '36px', marginTop: 16 }}>
              <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 12 }}>Current {n.name} Listings</div>
              <p style={{ fontSize: '0.85rem', color: 'var(--stone-light)', marginBottom: 20 }}>Live MLS listings filtered to {n.name} will display here once IDX integration is active.</p>
              <Link href="/properties/search" className="btn-primary" style={{ fontSize: '0.68rem' }}>Search All Listings</Link>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            {/* Highlights */}
            <div style={{ background: 'var(--navy)', padding: '32px', marginBottom: 3 }}>
              <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 16 }}>Neighborhood Highlights</div>
              {n.highlights.map((h, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <div style={{ width: 4, height: 4, background: 'var(--gold)', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.82rem', color: 'var(--cream)' }}>{h}</span>
                </div>
              ))}
            </div>

            {/* CTA card */}
            <div style={{ background: 'var(--cream-dark)', padding: '32px' }}>
              <div className="font-serif" style={{ fontSize: '1.1rem', color: 'var(--navy)', marginBottom: 12 }}>Interested in {n.name}?</div>
              <p style={{ fontSize: '0.82rem', color: 'var(--stone)', lineHeight: 1.7, marginBottom: 20 }}>
                John Tyler has sold properties throughout {n.name} for over 20 years. Get an honest assessment of the current market and what&apos;s available.
              </p>
              <Link href="/contact" className="btn-primary" style={{ fontSize: '0.68rem' }}>Talk to John</Link>
            </div>

            {/* Other neighborhoods */}
            <div style={{ marginTop: 3 }}>
              <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: 12, marginTop: 24 }}>Other Neighborhoods</div>
              {others.map(nb => (
                <Link key={nb.slug} href={`/neighborhoods/${nb.slug}`} style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 2, textDecoration: 'none', background: 'var(--cream-dark)', padding: '12px 14px' }}>
                  <div style={{ width: 56, height: 40, backgroundImage: `url(https://images.unsplash.com/photo-${nb.heroImg}?auto=format&fit=crop&w=100&q=50)`, backgroundSize: 'cover', backgroundPosition: 'center', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--navy)' }}>{nb.name}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--stone)' }}>{nb.priceRange}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) { .nb-content-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </>
  );
}
