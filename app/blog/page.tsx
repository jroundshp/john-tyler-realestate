import type { Metadata } from 'next';
import Link from 'next/link';
import { posts } from '../lib/posts';

export const metadata: Metadata = {
  title: 'Blog | Vail Valley Real Estate Insights | John Tyler',
  description: 'Market updates, buyer guides, neighborhood spotlights, and insider perspectives on Vail Valley real estate from John Tyler.',
};

export default function BlogIndex() {
  const [featured, ...rest] = posts;
  return (
    <>
      <section style={{ background: 'var(--navy)', padding: '80px 32px 60px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <span className="section-label">Blog</span>
          <h1 className="font-serif" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, color: 'var(--cream)' }}>
            Insights from the Valley
          </h1>
        </div>
      </section>

      <section style={{ padding: '64px 32px', maxWidth: 1280, margin: '0 auto' }}>
        {/* Featured post */}
        <Link href={`/blog/${featured.slug}`} style={{ textDecoration: 'none', display: 'grid', gridTemplateColumns: '1fr 1fr', background: 'var(--navy)', overflow: 'hidden', marginBottom: 3 }} className="blog-feature-grid">
          <div style={{ backgroundImage: `url(${featured.coverImage})`, backgroundSize: 'cover', backgroundPosition: 'center', minHeight: 360 }} />
          <div style={{ padding: '48px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 10, display: 'block' }}>{featured.category} · {featured.readTime}</span>
            <h2 className="font-serif" style={{ fontSize: '1.5rem', color: 'var(--cream)', lineHeight: 1.3, marginBottom: 16 }}>{featured.title}</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--stone-light)', lineHeight: 1.7, marginBottom: 24 }}>{featured.excerpt}</p>
            <div style={{ fontSize: '0.72rem', color: 'var(--gold)' }}>Read Article →</div>
          </div>
        </Link>

        {/* Rest of posts */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 3, marginTop: 3 }} className="blog-grid">
          {rest.map(post => (
            <Link key={post.slug} href={`/blog/${post.slug}`} style={{ textDecoration: 'none', background: 'var(--cream-dark)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ backgroundImage: `url(${post.coverImage})`, backgroundSize: 'cover', backgroundPosition: 'center', height: 200 }} />
              <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 8, display: 'block' }}>{post.category} · {post.readTime}</span>
                <h3 className="font-serif" style={{ fontSize: '1.05rem', color: 'var(--navy)', lineHeight: 1.35, marginBottom: 10 }}>{post.title}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--stone)', lineHeight: 1.6, flex: 1 }}>{post.excerpt}</p>
                <div style={{ fontSize: '0.7rem', color: 'var(--gold)', marginTop: 16 }}>Read →</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .blog-feature-grid { grid-template-columns: 1fr !important; }
          .blog-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
