import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { posts, getPost } from '../../lib/posts';

export async function generateStaticParams() {
  return posts.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} | John Tyler Real Estate`,
    description: post.excerpt,
    keywords: post.keywords,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.dateISO,
      images: [{ url: post.coverImage, alt: post.coverAlt }],
    },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = posts.filter(p => p.slug !== slug).slice(0, 2);

  return (
    <>
      {/* Hero */}
      <section style={{ position: 'relative', height: '50vh', minHeight: 360, display: 'flex', alignItems: 'flex-end' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${post.coverImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,22,40,0.92) 0%, rgba(10,22,40,0.3) 70%)' }} />
        <div style={{ position: 'relative', maxWidth: 1280, margin: '0 auto', padding: '0 32px 48px', width: '100%' }}>
          <Link href="/blog" style={{ fontSize: '0.68rem', color: 'var(--stone-light)', textDecoration: 'none', letterSpacing: '0.1em', marginBottom: 16, display: 'inline-block' }}>← Back to Blog</Link>
          <div style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 10 }}>{post.category} · {post.readTime} · {post.date}</div>
          <h1 className="font-serif" style={{ fontSize: 'clamp(1.6rem, 4vw, 2.6rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.2, maxWidth: 800 }}>{post.title}</h1>
        </div>
      </section>

      {/* Article */}
      <section style={{ padding: '64px 32px', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 72, alignItems: 'start' }} className="article-grid">
          <article style={{ fontSize: '0.96rem', lineHeight: 1.85, color: 'var(--text)' }} className="article-body">
            <p style={{ fontSize: '1.08rem', fontStyle: 'italic', color: 'var(--stone)', lineHeight: 1.8, marginBottom: 32, borderLeft: '3px solid var(--gold)', paddingLeft: 20 }}>
              {post.excerpt}
            </p>
            {post.content}
          </article>

          {/* Sidebar */}
          <aside>
            <div style={{ background: 'var(--navy)', padding: '32px', marginBottom: 3 }}>
              <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 16 }}>About the Author</div>
              <div className="font-serif" style={{ fontSize: '1rem', color: 'var(--cream)', marginBottom: 8 }}>John Tyler</div>
              <p style={{ fontSize: '0.78rem', color: 'var(--stone-light)', lineHeight: 1.7, marginBottom: 20 }}>
                Third-generation Vail native. Branch Manager at Slifer Smith &amp; Frampton. $850M+ in career sales.
              </p>
              <Link href="/about" style={{ fontSize: '0.7rem', color: 'var(--gold)', textDecoration: 'none' }}>Read Full Bio →</Link>
            </div>

            <div style={{ background: 'var(--cream-dark)', padding: '32px' }}>
              <div className="font-serif" style={{ fontSize: '1rem', color: 'var(--navy)', marginBottom: 10 }}>Have a question?</div>
              <p style={{ fontSize: '0.78rem', color: 'var(--stone)', lineHeight: 1.7, marginBottom: 20 }}>
                John personally responds to inquiries about Vail Valley real estate.
              </p>
              <Link href="/contact" className="btn-primary" style={{ fontSize: '0.68rem' }}>Get in Touch</Link>
            </div>

            {related.length > 0 && (
              <div style={{ marginTop: 24 }}>
                <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: 12 }}>More Articles</div>
                {related.map(p => (
                  <Link key={p.slug} href={`/blog/${p.slug}`} style={{ display: 'block', textDecoration: 'none', background: 'var(--cream-dark)', padding: '16px', marginBottom: 2 }}>
                    <div style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 4 }}>{p.category}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--navy)', lineHeight: 1.4 }}>{p.title}</div>
                  </Link>
                ))}
              </div>
            )}
          </aside>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) { .article-grid { grid-template-columns: 1fr !important; } }
        .article-body h2 { font-family: 'Playfair Display', Georgia, serif; font-size: 1.35rem; color: var(--navy); margin: 36px 0 14px; }
        .article-body p { margin-bottom: 18px; }
        .article-body ul { padding-left: 20px; margin-bottom: 18px; }
        .article-body li { margin-bottom: 10px; }
        .article-body strong { color: var(--navy); font-weight: 600; }
      `}</style>
    </>
  );
}
