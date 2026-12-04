import Link from 'next/link'
import Image from 'next/image'
import PriceTag from '@/components/PriceTag'
import AfterpayNote from '@/components/AfterpayNote'
import { products } from '@/data/products'
import { unitPrice } from '@/data/promotion'

export default function ProductShowcase({ promoActive, headingLevel = 'h3' }: { promoActive: boolean; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 max-w-5xl mx-auto">
      {products.map((p) => {
        const signature = p.size === '25ml'
        return (
          <article key={p.id} className={`ec-piece ${signature ? 'ec-dark ec-piece-signature' : 'ec-piece-miniature'}`}>
            <Link href={`/shop/${p.slug}`} className="group ec-niche" aria-label={`${p.displayName}, ${p.size} parfum`}>
              <Image src={p.image} alt={signature ? `${p.name}, ${p.size}` : 'Close-up of the Ethereal Charm gold label'} fill sizes="(min-width: 768px) 440px, 90vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.045]" />
            </Link>
            {p.badge && <p className="ec-eyebrow mt-6" style={{ fontSize: 10 }}>{p.badge}</p>}
            <Heading className="ec-display mt-5" style={{ fontSize: 'clamp(2rem, 3.4vw, 2.5rem)' }}>{p.displayName}</Heading>
            <p className="ec-eyebrow mt-2">{p.size} Parfum</p>
            <span className="ec-rule" aria-hidden="true" />
            <p className="ec-display italic max-w-xs" style={{ fontSize: '1.3rem', lineHeight: 1.45 }}>{p.line}</p>
            <p className="mt-5 mb-1"><PriceTag unit={unitPrice(p, promoActive)} size="md" tone={signature ? 'dark' : 'light'} /></p>
            <AfterpayNote amount={unitPrice(p, promoActive).price} className="mb-6 max-w-xs" />
            <Link href={`/shop/${p.slug}`} className="ec-btn w-full max-w-xs mt-auto">{p.cta}</Link>
          </article>
        )
      })}
    </div>
  )
}
