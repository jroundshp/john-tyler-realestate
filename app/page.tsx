import Link from 'next/link';

const stats = [
  { value: '$850M+', label: 'Career Sales Volume' },
  { value: '48+', label: 'Years in the Vail Valley' },
  { value: '25+', label: 'Years Serving Real Estate' },
  { value: '#93', label: 'CO Small Teams 2023' },
];

const neighborhoods = [
  { name: 'Vail', desc: 'World-class skiing, iconic alpine village, and the heart of the valley.', slug: 'vail', img: '63SRrsiWFYk' },
  { name: 'East Vail', desc: 'Dramatic Gore Range views, trail access, and a quieter side of the valley.', slug: 'east-vail', img: 'DumeSMuXgao' },
  { name: 'West Vail', desc: 'Residential living with easy mountain access and more square footage per dollar.', slug: 'west-vail', img: '1506905925346-21bda4d32df4' },
  { name: 'EagleVail', desc: 'Valley-floor community living with golf, trails, and year-round outdoor lifestyle.', slug: 'eaglevail', img: '1531971589569-0d9370cbe1e5' },
  { name: 'Avon', desc: 'Gateway to Beaver Creek with a growing downtown and strong investment appeal.', slug: 'avon', img: '1564069114553-7215e1ff1890' },
  { name: 'Edwards', desc: 'Full-time residential hub with community feel and easy valley access.', slug: 'edwards', img: '1544550581-5f7ceaf7f992' },
];

const testimonials = [
  {
    quote: "John's knowledge of this valley is unmatched. Three generations of relationships means he knows every property, every seller, and every opportunity before it hits the market.",
    author: 'Michael & Sarah K.',
    detail: 'Purchased in Vail Village',
  },
  {
    quote: "We've worked with agents across the country. John Tyler operates at a different level — the depth of local knowledge, the network, the follow-through. Exceptional.",
    author: 'The Anderson Family',
    detail: 'Sold in Beaver Creek',
  },
  {
    quote: "In 30 years of buying real estate, John is the most prepared broker I've worked with. He knew every comp, every nuance of the market, and negotiated brilliantly.",
    author: 'Robert D.',
    detail: 'Investment Portfolio, Vail Valley',
  },
];

export default function Home() {
  return (
    <>
      {/* 01 — HERO */}
      <section style={{ background: 'var(--navy)', minHeight: '88vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1551524559-8af4e6624178?auto=format&fit=crop&w=1800&q=60)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.18 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(10,22,40,0.95) 0%, rgba(10,22,40,0.75) 100%)' }} />
        <div style={{ position: 'relative', maxWidth: 1280, margin: '0 auto', padding: '80px 32px', width: '100%' }}>
          <div style={{ maxWidth: 680 }}>
            <span className="section-label">Vail Valley · Since 1978</span>
            <h1 className="font-serif" style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.18, marginBottom: 24 }}>
              Nearly three decades<br />
              serving the Vail Valley.<br />
              <span style={{ color: 'var(--gold)' }}>The valley is home.</span>
            </h1>
            <div className="gold-line" />
            <p style={{ fontSize: '1.05rem', color: 'var(--stone-light)', lineHeight: 1.75, marginBottom: 40, maxWidth: 520 }}>
              John Tyler is one of the Vail Valley&apos;s most experienced independent brokers — Branch Manager at Slifer Smith &amp; Frampton&apos;s flagship Bridge Street office. His family has called this valley home since the late seventies. He and his wife have raised their children here. $850M+ in career sales.
            </p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <Link href="/properties/search" className="btn-primary">Search Listings</Link>
              <Link href="/contact" className="btn-outline">Request a Consultation</Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section style={{ background: 'var(--navy-light)', borderTop: '1px solid rgba(201,168,76,0.2)', borderBottom: '1px solid rgba(201,168,76,0.2)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }} className="stats-grid">
          {stats.map((s, i) => (
            <div key={i} style={{ padding: '32px 24px', textAlign: 'center', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
              <div className="font-serif" style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--gold)', marginBottom: 6 }}>{s.value}</div>
              <div style={{ fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--stone-light)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 02 — FEATURED LISTING */}
      <section style={{ padding: '96px 32px', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <span className="section-label">02 — Active Listings</span>
            <h2 className="font-serif" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: 500, color: 'var(--navy)', lineHeight: 1.2 }}>Current Properties</h2>
          </div>
          <Link href="/properties/search" className="btn-outline-dark">View All Listings</Link>
        </div>

        <div style={{ background: 'var(--navy)', display: 'grid', gridTemplateColumns: '1fr 1fr', overflow: 'hidden', marginBottom: 3 }} className="listing-feature-grid">
          <div style={{ background: 'url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=70) center/cover', minHeight: 420 }} />
          <div style={{ padding: '48px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 8, display: 'block' }}>Active · Vail, CO</span>
            <h3 className="font-serif" style={{ fontSize: '1.6rem', color: 'var(--cream)', marginBottom: 4 }}>780 Potato Patch Drive</h3>
            <div style={{ fontSize: '2rem', fontWeight: 300, color: 'var(--gold)', marginBottom: 20 }}>$13,700,000</div>
            <div style={{ display: 'flex', gap: 20, marginBottom: 20, flexWrap: 'wrap' }}>
              {['5 BD', '6 BA', '6,822 SF', '0.82 AC'].map(s => (
                <span key={s} style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.1em', color: 'var(--stone-light)' }}>{s}</span>
              ))}
            </div>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.7, color: 'var(--stone)', marginBottom: 28 }}>
              Architect-designed mountain estate with old-world European charm. Guest residence, Vail Mountain Club membership, and panoramic ski mountain views.
            </p>
            <Link href="/properties/featured" className="btn-primary" style={{ alignSelf: 'flex-start' }}>View Property</Link>
          </div>
        </div>
      </section>

      {/* 03 — ABOUT TEASER */}
      <section style={{ background: 'var(--navy)', padding: '96px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }} className="about-grid">
          <div>
            <span className="section-label">03 — About John Tyler</span>
            <h2 className="font-serif" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: 500, color: 'var(--cream)', lineHeight: 1.25, marginBottom: 24 }}>
              The Vail Valley is not just where I work.{' '}
              <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>It&apos;s where I live.</span>
            </h2>
            <div className="gold-line" />
            <p style={{ fontSize: '0.92rem', color: 'var(--stone-light)', lineHeight: 1.8, marginBottom: 16 }}>
              I&apos;ve been in the Vail Valley for over 45 years and have spent more than two decades as one of its top-producing brokers. This isn&apos;t a market I moved to — it&apos;s the place I call home, and that perspective shapes every transaction I take on.
            </p>
            <p style={{ fontSize: '0.92rem', color: 'var(--stone-light)', lineHeight: 1.8, marginBottom: 32 }}>
              As Branch Manager of Slifer Smith &amp; Frampton&apos;s flagship Vail Bridge Street office, I work at the intersection of deep local knowledge and institutional resources — giving buyers and sellers an advantage that no outside firm can match.
            </p>
            <Link href="/about" className="btn-primary">Read My Story</Link>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ background: 'url(https://images.unsplash.com/photo-1551524559-8af4e6624178?auto=format&fit=crop&w=800&q=70) center/cover', height: 520, position: 'relative' }}>
              <div style={{ position: 'absolute', bottom: 0, right: 0, background: 'var(--gold)', padding: '16px 24px' }}>
                <div className="font-serif" style={{ fontSize: '1.6rem', fontWeight: 300, color: 'var(--navy)' }}>$850M+</div>
                <div style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--navy)' }}>Career Volume</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — NEIGHBORHOODS */}
      <section style={{ padding: '96px 32px', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ marginBottom: 48 }}>
          <span className="section-label">04 — Neighborhoods</span>
          <h2 className="font-serif" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: 500, color: 'var(--navy)' }}>Know Your Neighborhood</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 3 }} className="neighborhood-grid">
          {neighborhoods.map((n) => (
            <Link key={n.slug} href={`/neighborhoods/${n.slug}`} style={{ textDecoration: 'none', display: 'block', position: 'relative', overflow: 'hidden', height: 280 }}>
              <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(https://images.unsplash.com/photo-${n.img}?auto=format&fit=crop&w=600&q=60)`, backgroundSize: 'cover', backgroundPosition: 'center', transition: 'transform 0.5s ease' }} className="nb-img" />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,22,40,0.88) 0%, rgba(10,22,40,0.15) 60%)' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px' }}>
                <div className="font-serif" style={{ fontSize: '1.1rem', color: 'var(--cream)', marginBottom: 4 }}>{n.name}</div>
                <div style={{ fontSize: '0.76rem', color: 'var(--stone-light)', lineHeight: 1.5 }}>{n.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 05 — TESTIMONIALS */}
      <section style={{ background: 'var(--cream-dark)', padding: '96px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-label" style={{ display: 'block' }}>05 — Client Testimonials</span>
            <h2 className="font-serif" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: 500, color: 'var(--navy)' }}>What Clients Say</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 3 }} className="testimonial-grid">
            {testimonials.map((t, i) => (
              <div key={i} style={{ background: 'var(--cream)', padding: '40px 36px' }}>
                <div style={{ fontSize: '2.5rem', color: 'var(--gold)', lineHeight: 1, marginBottom: 16, fontFamily: 'Georgia, serif' }}>&ldquo;</div>
                <p style={{ fontSize: '0.88rem', lineHeight: 1.8, color: 'var(--text)', marginBottom: 24, fontStyle: 'italic' }}>{t.quote}</p>
                <div style={{ borderTop: '1px solid var(--cream-dark)', paddingTop: 16 }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--navy)' }}>{t.author}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--stone)', marginTop: 2 }}>{t.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — LEAD CAPTURE */}
      <section style={{ background: 'var(--navy-light)', padding: '80px 32px', textAlign: 'center', borderTop: '1px solid rgba(201,168,76,0.15)' }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          <span className="section-label" style={{ display: 'block' }}>06 — Free Resource</span>
          <h2 className="font-serif" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 500, color: 'var(--cream)', marginBottom: 16 }}>
            Get the Vail Valley Buyer&apos;s Guide
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--stone-light)', lineHeight: 1.7, marginBottom: 32 }}>
            A 20-page insider&apos;s guide to buying in the Vail Valley — market data, neighborhood breakdowns, and what the listing descriptions won&apos;t tell you.
          </p>
          <form style={{ display: 'flex', maxWidth: 440, margin: '0 auto' }}>
            <input type="email" placeholder="Your email address" style={{ flex: 1, padding: '14px 18px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(201,168,76,0.3)', borderRight: 'none', color: 'var(--cream)', fontSize: '0.85rem', outline: 'none' }} />
            <button type="submit" className="btn-primary" style={{ whiteSpace: 'nowrap', cursor: 'pointer', border: 'none' }}>Send My Guide</button>
          </form>
          <p style={{ fontSize: '0.68rem', color: 'var(--stone)', marginTop: 12 }}>No spam. Unsubscribe anytime.</p>
        </div>
      </section>

      {/* 07 — CONTACT CTA */}
      <section style={{ background: 'var(--gold)', padding: '64px 32px', textAlign: 'center' }}>
        <div style={{ maxWidth: 640, margin: '0 auto' }}>
          <h2 className="font-serif" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 600, color: 'var(--navy)', marginBottom: 16 }}>
            Ready to talk about the Vail Valley?
          </h2>
          <p style={{ fontSize: '0.92rem', color: 'rgba(10,22,40,0.75)', lineHeight: 1.7, marginBottom: 28 }}>
            Whether you&apos;re buying, selling, or simply exploring your options — honest, informed guidance with no pressure.
          </p>
          <Link href="/contact" className="btn-outline-dark">Schedule a Conversation</Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .listing-feature-grid { grid-template-columns: 1fr !important; }
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .neighborhood-grid { grid-template-columns: 1fr 1fr !important; }
          .testimonial-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .neighborhood-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        a:hover .nb-img { transform: scale(1.04); }
      `}</style>
    </>
  );
}
