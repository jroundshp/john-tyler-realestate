import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Search Vail Valley Homes | MLS Listings | John Tyler Real Estate',
  description: 'Search all active MLS listings in Vail, Beaver Creek, and the surrounding Eagle County area. Powered by Vail Board of REALTORS® IDX data.',
};

export default function PropertySearch() {
  return (
    <>
      <section style={{ background: 'var(--navy)', padding: '80px 32px 60px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <span className="section-label">MLS Search</span>
          <h1 className="font-serif" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, color: 'var(--cream)' }}>Search Vail Valley Listings</h1>
          <p style={{ fontSize: '0.95rem', color: 'var(--stone-light)', marginTop: 12, maxWidth: 560 }}>
            Live data from the Vail Board of REALTORS® MLS — all active listings, updated daily.
          </p>
        </div>
      </section>

      {/* IDX embed placeholder */}
      <section style={{ padding: '48px 32px', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ background: 'var(--cream-dark)', padding: '64px 40px', textAlign: 'center', border: '1px dashed var(--stone-light)' }}>
          <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 16 }}>Showcase IDX — Pending Activation</div>
          <div className="font-serif" style={{ fontSize: '1.6rem', color: 'var(--navy)', marginBottom: 16 }}>Live MLS Search Coming Soon</div>
          <p style={{ fontSize: '0.88rem', color: 'var(--stone)', lineHeight: 1.7, maxWidth: 480, margin: '0 auto 24px' }}>
            Full MLS search — filterable by neighborhood, price, property type, beds, baths, and more — will be active here once Showcase IDX is set up. The Vail Board of REALTORS® approval typically takes 1–2 weeks.
          </p>
          <p style={{ fontSize: '0.8rem', color: 'var(--stone)', marginBottom: 28 }}>
            In the meantime, reach out directly for a curated list of properties matching your criteria.
          </p>
          <Link href="/contact" className="btn-primary">Ask John for Listings</Link>
        </div>

        {/* Showcase IDX embed point — replace placeholder div above with this once account is active */}
        {/* <div id="showcase-idx-search" data-idx="search" /> */}
        {/* <Script src="https://youraccount.showcaseidx.com/js/bundle.js" strategy="afterInteractive" /> */}
      </section>

      <section style={{ padding: '0 32px 64px', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ background: 'var(--navy)', padding: '36px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 24 }}>
          <div>
            <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 8 }}>IDX Disclosure</div>
            <p style={{ fontSize: '0.75rem', color: 'var(--stone)', lineHeight: 1.6, maxWidth: 640 }}>
              The data relating to real estate for sale on this website comes from the Vail Board of REALTORS® MLS. Listings held by brokerage firms other than Slifer Smith &amp; Frampton are marked with the IDX logo. All information deemed reliable but not guaranteed. Equal Housing Opportunity.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
