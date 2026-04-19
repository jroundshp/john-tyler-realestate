import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Featured Listings | John Tyler Real Estate | Vail Valley',
  description: 'Current featured luxury property listings in Vail, Beaver Creek, and the surrounding valley. Represented by John Tyler, Slifer Smith & Frampton.',
};

const listings = [
  {
    address: '780 Potato Patch Drive',
    city: 'Vail, CO 81657',
    price: '$13,700,000',
    beds: 5, baths: 6, sqft: '6,822', acres: '0.82',
    status: 'Active',
    tags: ['Guest Residence', 'Vail Mtn Club', 'Ski Views', 'Custom Stonework'],
    description: 'Architect-designed mountain estate with old-world European charm. Guest residence, Vail Mountain Club membership, and panoramic ski mountain views. Jim Morter architecture. Built 2000.',
    img: '1600596542815-ffad4c1539a9',
  },
];

export default function FeaturedListings() {
  return (
    <>
      <section style={{ background: 'var(--navy)', padding: '80px 32px 60px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <span className="section-label">Properties</span>
          <h1 className="font-serif" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, color: 'var(--cream)' }}>Featured Listings</h1>
          <p style={{ fontSize: '0.95rem', color: 'var(--stone-light)', marginTop: 12 }}>
            Properties currently listed by John Tyler, Slifer Smith &amp; Frampton.
          </p>
        </div>
      </section>

      <section style={{ padding: '64px 32px', maxWidth: 1280, margin: '0 auto' }}>
        {listings.map((l, i) => (
          <div key={i} style={{ background: 'var(--cream-dark)', display: 'grid', gridTemplateColumns: '1fr 1fr', overflow: 'hidden', marginBottom: 3 }} className="listing-detail-grid">
            <div style={{ backgroundImage: `url(https://images.unsplash.com/photo-${l.img}?auto=format&fit=crop&w=900&q=70)`, backgroundSize: 'cover', backgroundPosition: 'center', minHeight: 480 }} />
            <div style={{ padding: '52px 48px' }}>
              <span style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', display: 'block', marginBottom: 8 }}>{l.status} · {l.city}</span>
              <h2 className="font-serif" style={{ fontSize: '1.8rem', color: 'var(--navy)', marginBottom: 4 }}>{l.address}</h2>
              <div style={{ fontSize: '2.2rem', fontWeight: 300, color: 'var(--navy)', marginBottom: 24, fontFamily: 'Playfair Display, serif' }}>{l.price}</div>
              <div style={{ display: 'flex', gap: 24, marginBottom: 24, flexWrap: 'wrap' }}>
                {[`${l.beds} Bedrooms`, `${l.baths} Bathrooms`, `${l.sqft} SF`, `${l.acres} Acres`].map(s => (
                  <div key={s} style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.1em', color: 'var(--navy)' }}>{s.split(' ')[0]}</div>
                    <div style={{ fontSize: '0.62rem', color: 'var(--stone)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>{s.split(' ').slice(1).join(' ')}</div>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.75, color: 'var(--stone)', marginBottom: 28 }}>{l.description}</p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
                {l.tags.map(t => (
                  <span key={t} style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', border: '1px solid var(--cream-dark)', color: 'var(--stone)', padding: '4px 12px', background: 'white' }}>{t}</span>
                ))}
              </div>
              <Link href="/contact" className="btn-primary">Request Showing</Link>
            </div>
          </div>
        ))}

        <div style={{ background: 'var(--navy)', padding: '40px', marginTop: 24, textAlign: 'center' }}>
          <div className="font-serif" style={{ fontSize: '1.2rem', color: 'var(--cream)', marginBottom: 12 }}>Looking for something specific?</div>
          <p style={{ fontSize: '0.85rem', color: 'var(--stone-light)', marginBottom: 20 }}>Search all active MLS listings in the Vail Valley.</p>
          <Link href="/properties/search" className="btn-primary">Search All Listings</Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) { .listing-detail-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </>
  );
}
