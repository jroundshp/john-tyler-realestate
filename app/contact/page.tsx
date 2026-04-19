import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact John Tyler | Vail Valley Real Estate',
  description: 'Contact John Tyler for buying, selling, or any questions about Vail Valley real estate. Branch Manager at Slifer Smith & Frampton, 281 Bridge Street, Vail.',
};

export default function Contact() {
  return (
    <>
      {/* Header */}
      <section style={{ background: 'var(--navy)', padding: '80px 32px 60px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <span className="section-label">Contact</span>
          <h1 className="font-serif" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.2 }}>
            Let&apos;s talk about<br />
            <span style={{ color: 'var(--gold)' }}>the Vail Valley.</span>
          </h1>
        </div>
      </section>

      {/* Content */}
      <section style={{ padding: '72px 32px', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: 80, alignItems: 'start' }} className="contact-grid">

          {/* Form */}
          <div>
            <p style={{ fontSize: '0.95rem', color: 'var(--stone)', lineHeight: 1.7, marginBottom: 40 }}>
              Whether you&apos;re ready to buy, thinking about selling, or just want an honest read on the market — reach out. No pressure, no sales pitch.
            </p>
            <form style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="form-name-grid">
                <div>
                  <label style={{ display: 'block', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: 8 }}>First Name</label>
                  <input type="text" style={{ width: '100%', padding: '13px 16px', border: '1px solid var(--cream-dark)', background: 'var(--cream)', fontSize: '0.9rem', outline: 'none', color: 'var(--text)' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: 8 }}>Last Name</label>
                  <input type="text" style={{ width: '100%', padding: '13px 16px', border: '1px solid var(--cream-dark)', background: 'var(--cream)', fontSize: '0.9rem', outline: 'none', color: 'var(--text)' }} />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: 8 }}>Email Address</label>
                <input type="email" style={{ width: '100%', padding: '13px 16px', border: '1px solid var(--cream-dark)', background: 'var(--cream)', fontSize: '0.9rem', outline: 'none', color: 'var(--text)' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: 8 }}>Phone Number</label>
                <input type="tel" style={{ width: '100%', padding: '13px 16px', border: '1px solid var(--cream-dark)', background: 'var(--cream)', fontSize: '0.9rem', outline: 'none', color: 'var(--text)' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: 8 }}>I&apos;m interested in</label>
                <select style={{ width: '100%', padding: '13px 16px', border: '1px solid var(--cream-dark)', background: 'var(--cream)', fontSize: '0.9rem', outline: 'none', color: 'var(--text)', appearance: 'none' }}>
                  <option value="">Select one...</option>
                  <option value="buying">Buying a Property</option>
                  <option value="selling">Selling a Property</option>
                  <option value="both">Buying & Selling</option>
                  <option value="investment">Investment / Portfolio</option>
                  <option value="market">Market Information</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: 8 }}>Message</label>
                <textarea rows={5} placeholder="Tell me a bit about what you're looking for..." style={{ width: '100%', padding: '13px 16px', border: '1px solid var(--cream-dark)', background: 'var(--cream)', fontSize: '0.9rem', outline: 'none', color: 'var(--text)', resize: 'vertical', fontFamily: 'inherit' }} />
              </div>
              <p style={{ fontSize: '0.7rem', color: 'var(--stone)', lineHeight: 1.6 }}>
                By submitting this form, you consent to being contacted by John Tyler Real Estate via email, phone, or text. We respect your privacy and will never share your information.
              </p>
              <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', cursor: 'pointer', border: 'none' }}>
                Send Message
              </button>
            </form>
          </div>

          {/* Contact info */}
          <div>
            <div style={{ background: 'var(--navy)', padding: '40px 36px', marginBottom: 3 }}>
              <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 16 }}>Office</div>
              <div className="font-serif" style={{ fontSize: '1.1rem', color: 'var(--cream)', marginBottom: 4 }}>Slifer Smith &amp; Frampton</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--stone-light)', lineHeight: 1.7 }}>
                281 Bridge Street<br />
                Vail, CO 81657<br />
                Flagship Vail Bridge Street Office
              </div>
            </div>
            <div style={{ background: 'var(--cream-dark)', padding: '32px 36px', marginBottom: 3 }}>
              <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: 16 }}>Direct Contact</div>
              <a href="mailto:john@johntylerrealestate.com" style={{ display: 'block', fontSize: '0.88rem', color: 'var(--navy)', textDecoration: 'none', marginBottom: 8, fontWeight: 500 }}>
                john@johntylerrealestate.com
              </a>
              <a href="tel:+19704761560" style={{ display: 'block', fontSize: '0.88rem', color: 'var(--navy)', textDecoration: 'none', fontWeight: 500 }}>
                (970) 476-1560
              </a>
            </div>
            <div style={{ background: 'var(--cream-dark)', padding: '32px 36px' }}>
              <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: 12 }}>Response Time</div>
              <p style={{ fontSize: '0.82rem', color: 'var(--stone)', lineHeight: 1.7 }}>
                John personally responds to all inquiries within a few hours during business hours. For urgent matters, please call directly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
        @media (max-width: 480px) {
          .form-name-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
