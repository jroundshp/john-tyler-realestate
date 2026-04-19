import type { Metadata } from 'next';
import Link from 'next/link';

const guides: Record<string, { title: string; category: string; img: string; content: string }> = {
  'buying-in-vail': {
    title: 'The Complete Guide to Buying in the Vail Valley',
    category: 'Buyer Guide',
    img: '1551524559-8af4e6624178',
    content: `Buying real estate in the Vail Valley is different from buying anywhere else. The market is small, inventory is limited, and the buyers you're competing with are sophisticated and well-advised. Here's what you need to know before making an offer.\n\nUnderstand the MLS\nThe Vail Valley is served by the Vail Board of REALTORS® MLS — a relatively small database compared to metro markets. This means that off-market opportunities and broker relationships matter more here than almost anywhere else. A well-connected local broker will know about properties before they list.\n\nPrice per Square Foot Is Misleading\nIn resort markets, location within a building matters as much as size. A ski-in/ski-out unit on the top floor can trade at 3x the price per square foot of an identical unit one floor down with no ski access. Don't use price per square foot as a primary filter.\n\nBudget for Operating Costs\nVail Valley properties carry higher operating costs than comparable urban properties — HOA fees, property taxes, seasonal maintenance, and rental management fees add up. Budget 1.5-2.5% of purchase price annually for carrying costs before rental income.\n\nThe Closing Timeline\nTransactions in the Vail Valley typically close in 30-45 days. Cash transactions can close faster. Unlike some resort markets, inspections and appraisals are standard — don't waive them.\n\nWork With Someone Who Knows This Specific Market\nVail is not Aspen. Beaver Creek is not Bachelor Gulch. The nuances of each sub-market — which buildings have the best rental programs, which units have HOA issues, which streets flood in spring — matter enormously. There is no substitute for local knowledge.`,
  },
  'ski-season-guide': {
    title: 'Vail Valley Ski Season: What Property Owners Need to Know',
    category: 'Lifestyle',
    img: '1506905925346-21bda4d32df4',
    content: `Ski season in the Vail Valley typically runs from mid-November through early April, with peak demand concentrated around the holidays and Presidents' Weekend. If you own a property here — or are considering buying — here's what you need to understand about how ski season works from an ownership perspective.\n\nRental Season Timing\nThe highest-value rental windows are: Thanksgiving week, Christmas/New Year's (the most valuable week of the year), Martin Luther King weekend, Presidents' Weekend, and March spring break. Lock these weeks in early — either for personal use or rental — because they fill first.\n\nHOA Rules Vary Significantly\nSome buildings prohibit short-term rentals entirely. Others have strict rules about minimum stay lengths, check-in/check-out times, and property management requirements. Understand the HOA rules before you buy, not after.\n\nProperty Management Options\nFor absentee owners, a professional property management company is essential. Vail Valley options range from large operators (Vail Resorts' managed properties) to boutique local managers. Fees typically run 25-35% of gross rental revenue. The right manager makes a significant difference in both rental income and property condition.\n\nSeasonal Maintenance\nMountain properties require year-round maintenance attention — snow removal, boiler checks, pipe insulation, and roof inspections. Budget for this, and have a reliable local contact who can respond to issues quickly.`,
  },
  'summer-in-vail': {
    title: "Summer in the Vail Valley: Why It's No Longer Just a Ski Town",
    category: 'Lifestyle',
    img: '1478827536114-da961b7f86d2',
    content: `The narrative around Vail has changed dramatically over the past decade. For most of its history, the valley was understood as a ski destination — exceptional in winter, quiet in summer. That's no longer true.\n\nGerald R. Ford Amphitheater\nThe Amp hosts a world-class summer concert series that draws artists from across every genre. Combined with the Vail Dance Festival, Bravo! Vail music festival, and the Vail Jazz Festival, summer in the village rivals many dedicated cultural destinations.\n\nOutdoor Recreation\nThe Gore Creek Trail, the Vail Mountain trail system, and the Eagle County trail network offer hundreds of miles of hiking and mountain biking. The fly fishing on the Eagle and Roaring Fork rivers is among the best in the country. Road cycling up Vail Pass and beyond is world-class.\n\nThe Investment Case\nFor property owners, the expansion of summer occupancy has meaningfully improved rental economics. Properties that once generated 70-80% of their annual rental income during ski season now see genuine summer demand — particularly from buyers fleeing summer heat in major metros.\n\nThis shift has also expanded the buyer pool. We now regularly work with buyers who have no particular interest in skiing but want a mountain property for summer use. If you've only thought of Vail as a ski investment, the summer story deserves a closer look.`,
  },
  'market-report-q1-2026': {
    title: 'Q1 2026 Vail Valley Market Report',
    category: 'Market Report',
    img: '1564069114553-7215e1ff1890',
    content: `Q1 2026 Data Summary\n\nThe Vail Valley residential market entered 2026 with steady fundamentals and improving buyer sentiment. Here's a snapshot of where things stand.\n\nKey Metrics (Q1 2026)\n• Total closed sales: Down approximately 8% year-over-year, reflecting tighter inventory rather than weaker demand\n• Median sale price (single-family): $4.2M, up 3.1% from Q1 2025\n• Median sale price (condos/townhomes): $1.8M, essentially flat year-over-year\n• Average days on market: 67 days (up from 52 in Q1 2025)\n• List-to-sale ratio: 94.2% (down slightly from 96.1% in Q1 2025)\n\nInventory\nActive inventory remains historically low, particularly in the ski-in/ski-out segment. As of April 2026, fewer than 40 ski-in/ski-out units are actively listed across the entire valley — Vail Village, Lionshead, and Beaver Creek combined. That number has not meaningfully changed in three years.\n\nBuyer Composition\nApproximately 65% of closed transactions in Q1 2026 were all-cash, consistent with recent years. Out-of-state buyers (primarily from Texas, California, Florida, and New York) continue to represent the majority of purchasing activity. International buyers — particularly from Latin America — account for an estimated 8-12% of luxury transactions.\n\nOutlook\nWe expect continued stability in 2026 with modest price appreciation in premium locations. The biggest variable remains interest rates — not because most buyers in this market use mortgages, but because rate sensitivity in second-home markets affects the buyer's willingness to sell their primary residence, which often funds the Vail purchase.`,
  },
};

export async function generateStaticParams() {
  return Object.keys(guides).map(slug => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides[slug];
  if (!guide) return {};
  return {
    title: `${guide.title} | John Tyler Real Estate`,
    description: `${guide.category} — Vail Valley insider knowledge from John Tyler, the valley's most tenured broker.`,
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guides[slug];
  if (!guide) return <div>Guide not found</div>;

  const paragraphs = guide.content.split('\n\n');

  return (
    <>
      <section style={{ position: 'relative', height: '45vh', minHeight: 320, display: 'flex', alignItems: 'flex-end' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(https://images.unsplash.com/photo-${guide.img}?auto=format&fit=crop&w=1600&q=70)`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,22,40,0.9) 0%, rgba(10,22,40,0.3) 60%)' }} />
        <div style={{ position: 'relative', maxWidth: 1280, margin: '0 auto', padding: '0 32px 48px', width: '100%' }}>
          <Link href="/vail-guides" style={{ fontSize: '0.68rem', color: 'var(--stone-light)', textDecoration: 'none', letterSpacing: '0.1em', marginBottom: 16, display: 'inline-block' }}>← Vail Guides</Link>
          <div style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 10 }}>{guide.category}</div>
          <h1 className="font-serif" style={{ fontSize: 'clamp(1.6rem, 4vw, 2.6rem)', fontWeight: 600, color: 'var(--cream)', lineHeight: 1.2, maxWidth: 720 }}>{guide.title}</h1>
        </div>
      </section>

      <section style={{ padding: '64px 32px', maxWidth: 900, margin: '0 auto' }}>
        {paragraphs.map((para, i) => {
          if (!para.trim()) return null;
          const isHeading = para.length < 60 && !para.includes('.') && i > 0;
          return isHeading
            ? <h2 key={i} className="font-serif" style={{ fontSize: '1.35rem', color: 'var(--navy)', margin: '40px 0 14px' }}>{para}</h2>
            : para.startsWith('•') ? (
              <ul key={i} style={{ paddingLeft: 20, marginBottom: 18 }}>
                {para.split('\n').map((line, j) => (
                  <li key={j} style={{ fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--text)', marginBottom: 8 }}>{line.replace('• ', '')}</li>
                ))}
              </ul>
            ) : <p key={i} style={{ fontSize: '0.95rem', lineHeight: 1.85, color: 'var(--text)', marginBottom: 20 }}>{para}</p>;
        })}

        <div style={{ background: 'var(--navy)', padding: '36px', marginTop: 48 }}>
          <div className="font-serif" style={{ fontSize: '1.1rem', color: 'var(--cream)', marginBottom: 10 }}>Have questions about the Vail Valley market?</div>
          <p style={{ fontSize: '0.85rem', color: 'var(--stone-light)', lineHeight: 1.7, marginBottom: 20 }}>
            John Tyler responds personally to all inquiries. No scripts, no sales team — just direct answers from the valley&apos;s most tenured broker.
          </p>
          <Link href="/contact" className="btn-primary" style={{ fontSize: '0.7rem' }}>Get in Touch</Link>
        </div>
      </section>
    </>
  );
}
