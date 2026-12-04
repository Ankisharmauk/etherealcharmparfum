'use client'

import { getProductBySlug, products } from '@/data/products'
import { useCart } from '@/context/CartContext'
import { usePromo } from '@/context/PromoContext'
import { unitPrice } from '@/data/promotion'
import PriceTag from '@/components/PriceTag'
import AfterpayNote from '@/components/AfterpayNote'
import OlfactorySignature from '@/components/OlfactorySignature'
import LivePrice from '@/components/LivePrice'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { useState, use } from 'react'
import { ShoppingBag, Check, Loader2 } from 'lucide-react'
import {
  SUBSCRIPTION_INTERVALS,
  SUBSCRIPTION_DISCOUNT_PERCENT,
  DEFAULT_SUBSCRIPTION_MONTHS,
  subscriptionPrice,
  type SubscriptionMonths,
} from '@/data/subscription'

const GOLD = '#664F35'
const CREAM = '#302219'

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const product = getProductBySlug(slug)
  const { add } = useCart()
  const [added, setAdded] = useState(false)
  const [mode, setMode] = useState<'once' | 'subscribe'>('once')
  const [months, setMonths] = useState<SubscriptionMonths>(DEFAULT_SUBSCRIPTION_MONTHS)
  const [subLoading, setSubLoading] = useState(false)
  const [subError, setSubError] = useState('')
  const { active: promoActive } = usePromo()

  if (!product) notFound()

  const unit = unitPrice(product, promoActive)
  const subPrice = subscriptionPrice(product)
  const interval = SUBSCRIPTION_INTERVALS.find((i) => i.months === months)!
  const renewal = new Date()
  renewal.setMonth(renewal.getMonth() + months)
  const nextRenewal = renewal.toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' })

  const handleSubscribe = async () => {
    setSubLoading(true)
    setSubError('')
    try {
      const res = await fetch('/api/subscription-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id, months }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.assign(data.url)
      } else {
        setSubError('Subscriptions are not available right now. Please try again soon.')
      }
    } catch {
      setSubError('Something went wrong. Please try again.')
    } finally {
      setSubLoading(false)
    }
  }

  const handleAdd = () => {
    add(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div style={{ background: 'var(--ivory)', minHeight: '100vh' }}>
      <section className="pt-[60px] md:pt-[72px]">
        <div className="max-w-6xl mx-auto md:px-12 md:py-14 grid grid-cols-1 md:grid-cols-2 md:gap-14 items-start">

          {/* Photograph */}
          <div className="relative h-[52svh] min-h-[340px] md:h-auto md:aspect-[4/5] md:sticky md:top-[104px] overflow-hidden bg-[#E5D4B2]">
            <Image src={product.size === '25ml' ? '/images/parfum-hero-wide.jpg' : product.image} alt={product.size === '25ml' ? `${product.name}, ${product.size}` : 'Close-up of the Ethereal Charm gold label'} fill priority sizes="(min-width: 768px) 80vw, 170vw" className="object-cover" style={{ objectPosition: '50% 55%' }} />
            {product.badge && <span className="ec-eyebrow absolute top-3 left-3 bg-[#F5F0E4]/90 px-3 py-1.5" style={{ color: '#302219', fontSize: 10 }}>{product.badge}</span>}
          </div>

          {/* Info */}
          <div className="px-6 pt-6 pb-14 md:p-0">
            <Link href="/shop" className="ec-eyebrow inline-block mb-5 py-1">← Back to Shop</Link>
            <p className="ec-eyebrow mb-2">{product.size} Parfum</p>
            <h1 className="ec-display ec-h2">{product.displayName}</h1>
            <p className="ec-display italic mt-3" style={{ fontSize: '1.35rem', lineHeight: 1.45 }}>{product.line}</p>
            <span className="ec-rule" aria-hidden="true" />

            <div className="flex items-baseline gap-4 mb-6">
              <PriceTag unit={unit} size="lg" tone="light" />
            </div>
            {unit.onSale && <p className="ec-eyebrow -mt-3 mb-6">Black Friday Week · Ends 30 November</p>}
            {mode === 'once' && <AfterpayNote amount={unit.price} className="-mt-3 mb-6" />}

            <p className="ec-body mb-8">{product.longDescription}</p>

            {/* Purchase options */}
            <div className="grid grid-cols-2 gap-3 mb-6" role="radiogroup" aria-label="Purchase option">
              {([
                { value: 'once', title: 'One-time purchase', price: <PriceTag unit={unit} size="md" tone="light" /> },
                // During Black Friday Week the subscription keeps its usual 10% off the REGULAR price (its Stripe prices are not part of the sale), so the label says exactly that.
                { value: 'subscribe', title: unit.onSale ? `Subscribe · ${SUBSCRIPTION_DISCOUNT_PERCENT}% off regular price` : `Subscribe and save ${SUBSCRIPTION_DISCOUNT_PERCENT}%`, price: `A$${subPrice.toFixed(2)}` },
              ] as const).map((opt) => {
                const active = mode === opt.value
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setMode(opt.value)}
                    className="text-left p-4 transition-all duration-300"
                    style={{
                      background: active ? '#EADDBF' : '#FBF7EC',
                      border: `1px solid ${active ? '#302219' : '#CDBB97'}`,
                    }}
                  >
                    <span className="block" style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: active ? '#302219' : '#664F35' }}>
                      {opt.title}
                    </span>
                    <span className="block mt-2" style={{ fontFamily: 'var(--font-display)', fontSize: '20px', color: CREAM }}>
                      {opt.price}
                    </span>
                  </button>
                )
              })}
            </div>

            {mode === 'once' ? (
              <button onClick={handleAdd} className="ec-btn w-full">
                {added ? <><Check size={14} /> Added to Bag</> : <><ShoppingBag size={14} /> Add to Bag</>}
              </button>
            ) : (
              <div>
                <label className="block mb-2" htmlFor="sub-frequency" style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#664F35' }}>
                  Delivery frequency
                </label>
                <select
                  id="sub-frequency"
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value) as SubscriptionMonths)}
                  className="ec-field mb-5"
                >
                  {SUBSCRIPTION_INTERVALS.map((i) => (
                    <option key={i.months} value={i.months}>{i.label}</option>
                  ))}
                </select>

                {/* Subscription terms */}
                <div
                  className="mb-5 p-5"
                  style={{ background: '#EDE2C9' }}
                >
                  <p className="tracking-widest uppercase mb-3" style={{ fontFamily: 'var(--font-sans)', fontSize: '9px', color: '#664F35' }}>
                    Subscription terms
                  </p>
                  <ul className="space-y-2" style={{ fontFamily: 'var(--font-sans)', fontSize: '12px', lineHeight: '20px', color: '#4D3D2F' }}>
                    <li>
                      <strong style={{ color: CREAM, fontWeight: 400 }}>A${subPrice.toFixed(2)}</strong> per delivery, {interval.short}. That is {SUBSCRIPTION_DISCOUNT_PERCENT}% off the {unit.onSale ? `regular price (A$${product.price}). Black Friday Week prices apply to one-time purchases only` : 'one-time price'} of A${product.price}.
                    </li>
                    <li>You are charged today, then automatically {interval.short}. Your next renewal is on <span suppressHydrationWarning>{nextRenewal}</span>.</li>
                    <li>It continues until you cancel. There is no minimum commitment.</li>
                    <li>
                      Cancel, change size or change frequency any time on the{' '}
                      <Link href="/subscription" style={{ color: GOLD, textDecoration: 'underline' }}>Manage Subscription</Link>{' '}
                      page. A cancellation applies from the end of your current period, so there are no further charges.
                    </li>
                    <li>Need to skip or pause a delivery? Email info@theetherealcharm.com before your renewal date.</li>
                  </ul>
                </div>

                {subError && <p className="mb-4 text-center" style={{ color: '#9B3022', fontSize: '12px' }}>{subError}</p>}
                <button onClick={handleSubscribe} disabled={subLoading} className="ec-btn w-full">
                  {subLoading ? <><Loader2 size={14} className="animate-spin" /> Processing…</> : <>Subscribe · A${subPrice.toFixed(2)} {interval.short}</>}
                </button>
              </div>
            )}

            {/* Details */}
            <ul className="mt-10 border-t border-[#B5985D]/50">
              {product.details.map((detail) => (
                <li key={detail} className="ec-body py-2.5 border-b border-[#B5985D]/50">{detail}</li>
              ))}
            </ul>

            {/* The scent */}
            <div className="mt-12">
              <OlfactorySignature compact />
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      {products.filter(p => p.id !== product.id).length > 0 && (
        <section style={{ background: '#EDE2C9' }} className="py-12 md:py-20">
          <div className="ec-wrap">
            <p className="ec-eyebrow mb-6">You may also like</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {products.filter(p => p.id !== product.id).map(p => (
                <Link key={p.id} href={`/shop/${p.slug}`} className="flex items-center gap-5">
                  <div className="relative shrink-0 overflow-hidden bg-[#E5D4B2]" style={{ width: 96, height: 120 }}>
                    <Image src={p.image} alt={p.name} fill sizes="96px" className="object-cover" />
                  </div>
                  <div>
                    <p className="ec-display" style={{ fontSize: '1.35rem' }}>{p.displayName} · {p.size}</p>
                    <p><LivePrice product={p} size="sm" tone="light" /></p>
                    <span className="ec-link mt-2">{p.cta}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
