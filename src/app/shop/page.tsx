import type { Metadata } from 'next'
import ProductShowcase from '@/components/ProductShowcase'
import { isPromoActive } from '@/data/promotion'

// Rendered per request so the Black Friday Week prices follow the server clock (src/data/promotion.ts).
export const dynamic = 'force-dynamic'

const BASE_URL = 'https://www.theetherealcharm.com'

export const metadata: Metadata = {
  title: 'Shop — Luxury Parfum Collection',
  description: 'Shop the Ethereal Charm parfum collection. Choose from the 10ml Mini or the 25ml signature bottle. Gender-neutral, long-lasting, crafted in London.',
  alternates: { canonical: `${BASE_URL}/shop` },
  openGraph: {
    title: 'Shop Ethereal Charm — Luxury Parfum Collection',
    description: 'Choose from the 10ml Mini or the 25ml signature bottle. Gender-neutral, long-lasting, crafted in London.',
    url: `${BASE_URL}/shop`,
    type: 'website',
    images: [{ url: '/images/parfum-hero-wide.jpg', width: 2110, height: 1349, alt: 'Ethereal Charm Parfum Collection' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shop Ethereal Charm — Luxury Parfum Collection',
    description: 'Gender-neutral, long-lasting parfum crafted in London. 10ml and 25ml available.',
    images: ['/images/parfum-hero-wide.jpg'],
  },
}

export default function ShopPage() {
  const promoActive = isPromoActive(new Date())
  return (
    <div style={{ background: 'var(--ivory)' }}>
      <section className="ec-wrap pt-[100px] md:pt-[144px] text-center flex flex-col items-center">
        <p className="ec-eyebrow mb-4">The Collection</p>
        <h1 className="ec-display ec-h2">Shop the parfum</h1>
        <span className="ec-rule" aria-hidden="true" />
        <p className="ec-body" style={{ textAlign: 'center' }}>Gender-neutral. High-concentration. Crafted in London.</p>
      </section>

      <section className="ec-wrap pt-10 pb-16 md:pt-14 md:pb-28">
        <ProductShowcase promoActive={promoActive} headingLevel="h2" />
      </section>
    </div>
  )
}
