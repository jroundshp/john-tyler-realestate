'use client';
import { useState } from 'react';
import Link from 'next/link';

const links = [
  { label: 'Properties', href: '/properties' },
  { label: 'Neighborhoods', href: '/neighborhoods' },
  { label: 'Vail Guides', href: '/vail-guides' },
  { label: 'About', href: '/about' },
  { label: 'Press', href: '/press' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav style={{ background: 'var(--navy)', position: 'sticky', top: 0, zIndex: 50, borderBottom: '1px solid rgba(201,168,76,0.15)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '1.1rem', fontWeight: 600, color: 'var(--cream)', letterSpacing: '0.02em', lineHeight: 1 }}>
            John Tyler
          </span>
          <span style={{ fontSize: '0.58rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)' }}>
            Real Estate · Vail Valley
          </span>
        </Link>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }} className="hidden-mobile">
          {links.map(l => (
            <Link key={l.href} href={l.href} className="nav-link">{l.label}</Link>
          ))}
          <Link href="/contact" className="btn-primary" style={{ padding: '10px 22px', fontSize: '0.68rem' }}>
            Get in Touch
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8, display: 'none' }}
          className="show-mobile"
          aria-label="Menu"
        >
          <div style={{ width: 22, height: 2, background: 'var(--cream)', marginBottom: 5 }} />
          <div style={{ width: 22, height: 2, background: 'var(--cream)', marginBottom: 5 }} />
          <div style={{ width: 22, height: 2, background: 'var(--cream)' }} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: 'var(--navy-light)', borderTop: '1px solid rgba(201,168,76,0.15)', padding: '20px 32px 28px' }}>
          {links.map(l => (
            <Link key={l.href} href={l.href} className="nav-link" style={{ display: 'block', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link href="/contact" className="btn-primary" style={{ marginTop: 20, display: 'inline-block' }} onClick={() => setOpen(false)}>
            Get in Touch
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 901px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
