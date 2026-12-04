import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import BlackFridaySection from '@/components/BlackFridaySection'
import { isPromoActive } from '@/data/promotion'
import OlfactorySignature from '@/components/OlfactorySignature'
import ProductShowcase from '@/components/ProductShowcase'

// Rendered per request so the Black Friday Week section and prices follow the server clock (src/data/promotion.ts).
export const dynamic = 'force-dynamic'

const BASE_URL = 'https://www.theetherealcharm.com'

export const metadata: Metadata = {
  title: 'Ethereal Charm — Luxury Gender-Neutral Parfum Made in London',
  description: 'Ethereal Charm is a high-concentration gender-neutral parfum handcrafted in London. Long-lasting, sophisticated, and unlike anything mass-produced. Shop now.',
  alternates: { canonical: BASE_URL },
  openGraph: {
    title: 'Ethereal Charm — Luxury Gender-Neutral Parfum Made in London',
    description: 'A high-concentration gender-neutral parfum handcrafted in London. Long-lasting, sophisticated, unmistakable.',
    url: BASE_URL,
    type: 'website',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is Ethereal Charm?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ethereal Charm is a luxury gender-neutral parfum handcrafted in London, United Kingdom. It is a high-concentration extrait de parfum with a warm, sophisticated character designed to last for hours on skin.',
      },
    },
    {
      '@type': 'Question',
      name: 'Where is Ethereal Charm made?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ethereal Charm is handcrafted in London, United Kingdom, using premium, carefully chosen ingredients. Every bottle is made with precision and care.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is Ethereal Charm a gender-neutral perfume?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Ethereal Charm is fully gender-neutral. It is designed to be worn by anyone who values quiet luxury and distinctive presence, regardless of gender.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does Ethereal Charm last on skin?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ethereal Charm is a high-concentration parfum (extrait de parfum), meaning it contains more fragrance oil and less alcohol than standard eau de parfum or eau de toilette. It typically lasts many hours on skin without the need for re-application.',
      },
    },
    {
      '@type': 'Question',
      name: 'Where can I buy Ethereal Charm in Australia?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ethereal Charm is available online at theetherealcharm.com and ships to Australia, New Zealand, and internationally. Australian orders are fulfilled and dispatched via Australia Post with estimated delivery of 3 to 7 business days.',
      },
    },
    {
      '@type': 'Question',
      name: 'What sizes does Ethereal Charm come in?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ethereal Charm is available in two sizes: a 10ml mini parfum (perfect for travel or gifting) and a 25ml full-size parfum. Both are the same high-concentration formula.',
      },
    },
    {
      '@type': 'Question',
      name: 'What does Ethereal Charm smell like?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Luminous citrus and the depth of oud: a captivating interplay of freshness, warmth and depth, evoking quiet luxury and understated confidence.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is Ethereal Charm an independent or artisan perfume brand?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Ethereal Charm is an independent artisan parfum brand founded by a New Zealander based in Australia. Every bottle is handcrafted in London with a full focus on quality, longevity, and individuality.',
      },
    },
  ],
}

const speakableSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Ethereal Charm — Luxury Gender-Neutral Parfum Made in London',
  url: BASE_URL,
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: ['h1', '.speakable-intro', '.speakable-commitment'],
  },
}

// Newest first: add a feature here and the section lays itself out.
// live: false shows the feature without a link (the publisher's site is down). The media page has the same card.
const PRESS = [
  { live: false, outlet: 'La Maison Culture', title: 'Ankita Sharma: Crafting Scent, Story and Modern Luxury', date: '2026-03-09', shown: '9 March 2026', href: 'https://lamaisonculture.com/Article?slug=ankita-sharma-crafting-scent-story-and-modern-luxury' },
]

const PARTNERS = [
  { name: 'We Are Slam Society', place: 'Sydney & the Sutherland Shire, Australia', body: 'A sisterhood connecting women through curated events and meaningful community.', href: 'https://www.slamsociety.com.au/', cta: 'Visit' },
  { name: 'The Big Market London', place: 'London, United Kingdom', body: 'A showcase of the capital’s finest independent makers and small businesses.', href: 'https://www.instagram.com/thebigmarketlondon/', cta: 'Follow' },
  { name: 'The Lollipop Collective', place: 'Sydney, Australia', body: 'A curated retail community of independent businesses, in collective stores and markets.', href: 'https://www.instagram.com/lollipopcollectivemarkets/', cta: 'Follow' },
  { name: 'Sydney Boutique Markets', place: 'Rouse Hill, Sydney, Australia', body: 'A monthly pop-up market for emerging designers and independent retailers.', href: 'https://www.sydneyboutiquemarkets.com.au/', cta: 'Visit' },
]

export default function HomePage() {
  const promoActive = isPromoActive(new Date())
  return (
    <div style={{ background: 'var(--ivory)' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      {/* Hero */}
      <section className="ec-hero pt-[60px] md:pt-[72px]">
        <div className="ec-hero-photo">
          <Image src="/images/parfum-hero-wide.jpg" alt="Ethereal Charm Parfum, made in London, resting on pale travertine in soft light" fill priority sizes="(min-width: 900px) 90vw, 180vw" className="object-cover" style={{ objectPosition: '50% 55%' }} />
        </div>
        <div className="ec-hero-copy">
          <p className="ec-eyebrow mb-3">Signature Parfum</p>
          <h1 className="ec-display ec-h1 mb-4">Elegance that lingers.</h1>
          <p className="speakable-intro ec-body mb-6 max-w-sm">A distinctive gender-neutral parfum. Crafted in London.</p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href="/shop" className="ec-btn">Discover the parfum</Link>
            <Link href="/about" className="ec-link">Our Story</Link>
          </div>
        </div>
      </section>

      {/* Black Friday Week: directly under the hero, only while the sale is on (server clock) */}
      <BlackFridaySection active={promoActive} />

      {/* Shop */}
      <section className="ec-section">
        <div className="ec-wrap">
          <div className="text-center flex flex-col items-center mb-10 md:mb-16">
            <p className="ec-eyebrow mb-4">The Collection</p>
            <h2 className="ec-display ec-h2">The signature parfum</h2>
            <span className="ec-rule" aria-hidden="true" />
          </div>
          <ProductShowcase promoActive={promoActive} />
        </div>
      </section>

      {/* Olfactory signature */}
      <section className="ec-section ec-champagne">
        <div className="ec-wrap">
          <OlfactorySignature />
        </div>
      </section>

      {/* Craftsmanship and London heritage */}
      <section className="ec-dark grid md:grid-cols-2">
        <div className="ec-drift relative min-h-[320px] md:min-h-[560px] overflow-hidden">
          <Image src="/images/parfum-travertine.jpg" alt="Detail of the gold Ethereal Charm label: parfum, made in London" fill sizes="(min-width: 768px) 80vw, 160vw" className="object-cover" style={{ transform: 'scale(1.5)', transformOrigin: '50% 62%' }} />
        </div>
        <div className="px-6 py-14 md:px-16 md:py-24 flex flex-col justify-center items-start">
          <p className="ec-eyebrow mb-3">Our Commitment</p>
          <h2 className="ec-display ec-h2 mb-5">Crafted in London,<br />with intention.</h2>
          <p className="speakable-commitment ec-body max-w-md">A high-concentration parfum, made with premium, carefully chosen ingredients for individuality and quiet, lasting presence.</p>
          <ul className="mt-7 mb-8 w-full max-w-md border-t border-[#B5985D]/35">
            {['Crafted in London', 'Gender-neutral', 'High-concentration parfum'].map((x) => (
              <li key={x} className="ec-eyebrow py-3 border-b border-[#B5985D]/35">{x}</li>
            ))}
          </ul>
          <Link href="/about" className="ec-link">The story</Link>
        </div>
      </section>

      {/* Architecture */}
      <section className="grid md:grid-cols-2" style={{ background: 'var(--ivory)' }}>
        <div className="ec-drift relative overflow-hidden bg-[#E5D4B2] h-[clamp(380px,72svh,660px)] md:h-auto md:aspect-[4/5]">
          <Image src="/images/london-townhouse.jpg" alt="A white townhouse with a columned entrance and clipped greenery" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" style={{ objectPosition: '50% 52%' }} />
        </div>
        <div className="px-6 py-14 md:px-16 flex flex-col items-center justify-center text-center">
          <p className="ec-eyebrow mb-4">London</p>
          <h2 className="ec-display ec-h2 max-w-md">A love affair with London.</h2>
          <span className="ec-rule" aria-hidden="true" />
          <p className="ec-display italic max-w-sm mb-8" style={{ fontSize: '1.4rem', lineHeight: 1.5 }}>The craft, the precision, the refusal to settle.</p>
          <Link href="/about" className="ec-link">Our Story</Link>
        </div>
      </section>

      {/* Media */}
      <section className="ec-section ec-champagne">
        <div className="ec-wrap">
          <p className="ec-eyebrow mb-8">As featured in</p>
          {PRESS.map((a) => {
            const Tag = a.live ? 'a' : 'div'
            return (
              <Tag key={a.href} {...(a.live ? { href: a.href, target: '_blank', rel: 'noopener noreferrer' } : {})} className="group grid md:grid-cols-[1fr_2fr] gap-4 md:gap-12 py-8 border-t border-[#B5985D]/50">
                <p className="ec-display" style={{ fontSize: '1.9rem', fontStyle: 'italic' }}>{a.outlet}</p>
                <div>
                  <h2 className="ec-display ec-h2">{a.title}</h2>
                  <time dateTime={a.date} className="ec-eyebrow block mt-4 mb-5">{a.shown}</time>
                  {a.live && <span className="ec-link">Read the feature</span>}
                </div>
              </Tag>
            )
          })}
          <div className="border-t border-[#B5985D]/50 pt-6"><Link href="/media" className="ec-link">Press enquiries</Link></div>
        </div>
      </section>

      {/* Partners */}
      <section className="ec-section" style={{ background: '#EDE2C9' }}>
        <div className="ec-wrap">
          <p className="ec-eyebrow mb-3">London · Australia</p>
          <h2 className="ec-display ec-h2 mb-8 md:mb-12">Our Partners</h2>
          <ul className="grid md:grid-cols-2 md:gap-x-16">
            {PARTNERS.map((p) => (
              <li key={p.name} className="py-6 border-t border-[#B5985D]/50">
                <h3 className="ec-display ec-h3">{p.name}</h3>
                <p className="ec-eyebrow mt-1 mb-2">{p.place}</p>
                <p className="ec-body mb-3">{p.body}</p>
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="ec-link">{p.cta} {p.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Founder */}
      <section className="ec-section ec-dark">
        <div className="ec-wrap">
          <div className="max-w-3xl">
            <p className="ec-eyebrow mb-6">A message from the founder</p>
            <blockquote className="ec-display italic" style={{ fontSize: 'clamp(1.6rem, 3.4vw, 2.5rem)', lineHeight: 1.4 }}>
              &ldquo;Ethereal Charm was born from a Kiwi&apos;s love affair with London. The craft, the precision, the refusal to settle. Every bottle is made here, with intention.&rdquo;
            </blockquote>
            <p className="ec-eyebrow mt-6 mb-6">Ankita Sharma, Founder</p>
            <Link href="/about" className="ec-link">Read our story</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
