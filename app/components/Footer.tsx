'use client';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--navy)', color: 'var(--stone-light)', borderTop: '1px solid rgba(201,168,76,0.15)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '64px 32px 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 48, marginBottom: 48 }}>

          {/* Brand */}
          <div>
            <div style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '1.2rem', color: 'var(--cream)', marginBottom: 8 }}>John Tyler</div>
            <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 16 }}>Real Estate · Vail Valley</div>
            <p style={{ fontSize: '0.82rem', lineHeight: 1.7, color: 'var(--stone)', maxWidth: 260 }}>
              Third-generation Vail native. $850M+ in career sales. Branch Manager, Slifer Smith &amp; Frampton — Vail Bridge Street.
            </p>
            <div style={{ marginTop: 20, display: 'flex', gap: 18 }}>
              {/* Instagram */}
              <a href="https://instagram.com/johntylerrealestate" aria-label="Instagram" style={{ color: 'var(--stone)', display: 'flex', transition: 'color 0.2s' }}
                onMouseOver={e => (e.currentTarget.style.color = 'var(--gold)')}
                onMouseOut={e => (e.currentTarget.style.color = 'var(--stone)')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              {/* Facebook */}
              <a href="https://facebook.com/johntylerrealestate" aria-label="Facebook" style={{ color: 'var(--stone)', display: 'flex', transition: 'color 0.2s' }}
                onMouseOver={e => (e.currentTarget.style.color = 'var(--gold)')}
                onMouseOut={e => (e.currentTarget.style.color = 'var(--stone)')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              {/* X (Twitter) */}
              <a href="https://x.com/johntylerrealestate" aria-label="X" style={{ color: 'var(--stone)', display: 'flex', transition: 'color 0.2s' }}
                onMouseOver={e => (e.currentTarget.style.color = 'var(--gold)')}
                onMouseOut={e => (e.currentTarget.style.color = 'var(--stone)')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Properties */}
          <div>
            <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 16 }}>Properties</div>
            {[['Featured Listings', '/properties/featured'], ['Sold Properties', '/properties/sold'], ['MLS Search', '/properties/search']].map(([label, href]) => (
              <Link key={href} href={href} style={{ display: 'block', fontSize: '0.82rem', color: 'var(--stone)', textDecoration: 'none', marginBottom: 10, transition: 'color 0.2s' }}
                onMouseOver={e => (e.currentTarget.style.color = 'var(--cream)')}
                onMouseOut={e => (e.currentTarget.style.color = 'var(--stone)')}>
                {label}
              </Link>
            ))}
          </div>

          {/* Neighborhoods */}
          <div>
            <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 16 }}>Neighborhoods</div>
            {['Vail Village', 'Lionshead', 'Beaver Creek', 'Bachelor Gulch', 'EagleVail', 'East Vail'].map(n => (
              <Link key={n} href={`/neighborhoods/${n.toLowerCase().replace(/ /g, '-')}`}
                style={{ display: 'block', fontSize: '0.82rem', color: 'var(--stone)', textDecoration: 'none', marginBottom: 10, transition: 'color 0.2s' }}
                onMouseOver={e => (e.currentTarget.style.color = 'var(--cream)')}
                onMouseOut={e => (e.currentTarget.style.color = 'var(--stone)')}>
                {n}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 16 }}>Contact</div>
            <p style={{ fontSize: '0.82rem', color: 'var(--stone)', lineHeight: 1.7, marginBottom: 8 }}>
              Slifer Smith &amp; Frampton<br />
              281 Bridge Street<br />
              Vail, CO 81657
            </p>
            <a href="mailto:john@johntylerrealestate.com" style={{ display: 'block', fontSize: '0.82rem', color: 'var(--stone)', textDecoration: 'none', marginBottom: 6 }}>
              john@johntylerrealestate.com
            </a>
            <a href="tel:+19704761560" style={{ display: 'block', fontSize: '0.82rem', color: 'var(--stone)', textDecoration: 'none' }}>
              (970) 476-1560
            </a>
            <Link href="/contact" className="btn-primary" style={{ marginTop: 20, display: 'inline-block', fontSize: '0.65rem', padding: '11px 22px' }}>
              Get in Touch
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: '0.72rem', color: 'var(--stone)' }}>
            © {new Date().getFullYear()} John Tyler Real Estate. All rights reserved. | Slifer Smith &amp; Frampton Real Estate | Equal Housing Opportunity
          </p>
          <div style={{ display: 'flex', gap: 24 }}>
            {[['Privacy Policy', '/privacy'], ['Terms', '/terms']].map(([l, h]) => (
              <Link key={h} href={h} style={{ fontSize: '0.72rem', color: 'var(--stone)', textDecoration: 'none' }}>{l}</Link>
            ))}
          </div>
        </div>

        {/* IDX / Fair Housing disclaimer */}
        <p style={{ fontSize: '0.68rem', color: 'var(--stone)', lineHeight: 1.6, marginTop: 16, opacity: 0.7 }}>
          The data relating to real estate for sale on this website comes from the Vail Board of REALTORS® MLS. Real estate listings held by brokerage firms other than Slifer Smith &amp; Frampton are marked with the IDX logo. All information deemed reliable but not guaranteed. © {new Date().getFullYear()} Vail Board of REALTORS®.
        </p>
      </div>
    </footer>
  );
}
