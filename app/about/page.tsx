import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About John Tyler | Third-Generation Vail Native',
  description: 'John Tyler has been selling real estate in the Vail Valley for over 20 years. His family has been in Vail real estate since 1981. Branch Manager at Slifer Smith & Frampton.',
};

const credentials = [
  { value: '$850M+', label: 'Career Sales Volume' },
  { value: '25+', label: 'Years as Broker' },
  { value: '1978', label: 'In the Vail Valley' },
  { value: '#93', label: 'CO Small Teams 2023' },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section style={{ background: 'var(--navy)', padding: '100px 32px 80px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1800&q=50)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.12 }} />
        <div style={{ position: 'relative', maxWidth: 1280, margin: '0 auto' }}>
          <span className="section-label">About</span>
          <h1 className="font-serif" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.2, maxWidth: 640 }}>
            Nearly three decades in real estate.<br />
            A family rooted in the valley since &apos;78.<br />
            <span style={{ color: 'var(--gold)' }}>One name you can trust.</span>
          </h1>
        </div>
      </section>

      {/* Story */}
      <section style={{ padding: '80px 32px', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: 80, alignItems: 'start' }} className="story-grid">
          <div>
            <p style={{ fontSize: '1.1rem', lineHeight: 1.85, marginBottom: 24, fontFamily: 'Playfair Display, serif', fontStyle: 'italic', color: 'var(--navy)' }}>
              &ldquo;My family has been here since the late seventies. My wife and I raised our kids here. This isn&apos;t a market I moved to — it&apos;s home.&rdquo;
            </p>
            <div className="gold-line" />
            <p style={{ fontSize: '0.95rem', lineHeight: 1.85, color: 'var(--text)', marginBottom: 20 }}>
              John Tyler is one of the Vail Valley&apos;s most experienced independent brokers — with nearly 25 years as a licensed broker and a family connection to the valley stretching back to the late 1970s. His mother settled here when Vail was still a young mountain town. He and his wife have raised their children in the same valley he grew up in. That depth of roots is rare in any resort market.
            </p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.85, color: 'var(--text)', marginBottom: 20 }}>
              John watched this community evolve from a regional ski destination into one of the world&apos;s premier luxury real estate markets. He&apos;s seen multiple market cycles, represented buyers and sellers through every condition, and built a network of relationships that spans the entire valley. That perspective — earned over generations, not just a career — is what distinguishes him from agents who relocated here to sell it.
            </p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.85, color: 'var(--text)', marginBottom: 20 }}>
              With over $850M in career sales volume and more than 20 years as a licensed broker, John has handled some of the valley&apos;s most significant transactions. As Branch Manager of Slifer Smith &amp; Frampton&apos;s flagship Vail Bridge Street office — the most storied real estate address in the valley — he operates at the highest level of the market every single day.
            </p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.85, color: 'var(--text)', marginBottom: 40 }}>
              Whether you&apos;re buying a ski week condominium or a multi-million dollar estate, John brings the same commitment: honest counsel, thorough preparation, and the deepest local knowledge in the valley.
            </p>
            <Link href="/contact" className="btn-primary">Schedule a Conversation</Link>
          </div>

          {/* Sidebar */}
          <div>
            {/* Photo placeholder */}
            <div style={{ background: 'var(--navy-light)', height: 480, marginBottom: 3, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ textAlign: 'center', color: 'var(--stone)' }}>
                <div style={{ fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Professional Photo</div>
                <div style={{ fontSize: '0.68rem', marginTop: 8, opacity: 0.6 }}>Coming Soon</div>
              </div>
            </div>

            {/* Credentials */}
            <div style={{ background: 'var(--navy)', padding: '32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
              {credentials.map((c, i) => (
                <div key={i} style={{ background: 'var(--navy-light)', padding: '20px', textAlign: 'center' }}>
                  <div className="font-serif" style={{ fontSize: '1.5rem', color: 'var(--gold)', marginBottom: 4 }}>{c.value}</div>
                  <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--stone-light)' }}>{c.label}</div>
                </div>
              ))}
            </div>

            {/* Affiliation */}
            <div style={{ background: 'var(--cream-dark)', padding: '24px 28px', marginTop: 3 }}>
              <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: 10 }}>Brokerage Affiliation</div>
              <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--navy)', marginBottom: 4 }}>Slifer Smith &amp; Frampton</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--stone)', lineHeight: 1.6 }}>
                Branch Manager<br />
                281 Bridge Street · Vail, CO 81657<br />
                #1 Firm in Vail Valley
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why work with John */}
      <section style={{ background: 'var(--navy)', padding: '80px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <span className="section-label">Why Work With John</span>
          <h2 className="font-serif" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 500, color: 'var(--cream)', marginBottom: 48 }}>
            What makes the difference
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 3 }} className="why-grid">
            {[
              { title: 'Generational Knowledge', body: 'No agent alive has seen more cycles, more transactions, or more of this valley than John Tyler. That institutional knowledge is impossible to replicate.' },
              { title: 'The Right Network', body: 'Three generations of relationships mean access to off-market properties, seller relationships, and deal intelligence that never appears on the MLS.' },
              { title: 'Honest Counsel', body: 'John will tell you when not to buy, when to wait, and when a listing is overpriced. His clients come back — and send their friends — because they trust what he says.' },
              { title: 'Branch Manager Authority', body: 'As the leader of SSF\'s flagship office, John commands respect from every broker in this market. That standing translates directly into negotiating outcomes.' },
              { title: 'Deep Market Data', body: 'Every neighborhood, every micro-market, every price range. John tracks the data others don\'t — and uses it to position buyers and sellers for success.' },
              { title: 'Long-Term Thinking', body: 'Vail is a long-term asset for most buyers. John advises with that in mind — focusing on value, rental potential, and resale positioning from day one.' },
            ].map((item, i) => (
              <div key={i} style={{ background: 'var(--navy-light)', padding: '32px 28px' }}>
                <div style={{ width: 32, height: 1, background: 'var(--gold)', marginBottom: 20 }} />
                <div className="font-serif" style={{ fontSize: '1.05rem', color: 'var(--cream)', marginBottom: 12 }}>{item.title}</div>
                <p style={{ fontSize: '0.82rem', color: 'var(--stone-light)', lineHeight: 1.75 }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--gold)', padding: '64px 32px', textAlign: 'center' }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          <h2 className="font-serif" style={{ fontSize: 'clamp(1.6rem, 3vw, 2rem)', fontWeight: 600, color: 'var(--navy)', marginBottom: 16 }}>
            Ready to work together?
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'rgba(10,22,40,0.75)', lineHeight: 1.7, marginBottom: 28 }}>
            Let&apos;s have an honest conversation about your goals and how John can help.
          </p>
          <Link href="/contact" className="btn-outline-dark">Get in Touch</Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .story-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .why-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .why-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
