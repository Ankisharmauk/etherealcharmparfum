'use client'

import AfterpayNote from '@/components/AfterpayNote'
import { useCart } from '@/context/CartContext'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Loader2 } from 'lucide-react'
import { usePrice } from '@/context/PromoContext'
import LivePrice from '@/components/LivePrice'
import type { Product } from '@/data/products'

// The price of a line (unit price right now x quantity), from the same rules the server uses when the customer pays.
function LineTotal({ product, quantity }: { product: Product; quantity: number }) {
  const unit = usePrice(product)
  return <>A${(unit.price * quantity).toFixed(2)}</>
}

export default function CheckoutPage() {
  const { items, total } = useCart()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (items.length === 0) router.push('/shop')
  }, [items.length, router])

  const handleCheckout = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map(i => ({ id: i.product.id, quantity: i.quantity })),
        }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        setError('Unable to start checkout. Please try again.')
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-[#F7F3E9] min-h-screen">
      <section className="pt-28">
        <div className="max-w-5xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-5 gap-16">

          {/* Order summary */}
          <div className="md:col-span-3">
            <p className="text-[#79664C] tracking-[0.3em] uppercase text-xs mb-8 font-light" style={{ fontFamily: 'var(--font-sans)' }}>
              Your Order
            </p>
            <div className="space-y-4">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center gap-5 border border-[#79664C]/20 p-4 bg-[#FFFDF8]">
                  <div className="relative w-16 h-20 shrink-0 bg-[#EFE8D8] flex items-center justify-center">
                    <Image src={product.image} alt={product.name} fill className="object-contain p-2" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[#302219] text-sm font-light" style={{ fontFamily: 'var(--font-display)' }}>{product.name}</p>
                    <p className="text-[#302219]/72 text-xs mt-1" style={{ fontFamily: 'var(--font-sans)' }}>{product.subtitle}</p>
                    <p className="mt-2"><LivePrice product={product} size="sm" decimals tone="light" /></p>
                  </div>
                  <div className="text-right">
                    <p className="text-[#302219]/72 text-xs mb-1" style={{ fontFamily: 'var(--font-sans)' }}>Qty: {quantity}</p>
                    <p className="text-[#79664C] text-sm" style={{ fontFamily: 'var(--font-display)' }}><LineTotal product={product} quantity={quantity} /></p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary + pay */}
          <div className="md:col-span-2">
            <div className="border border-[#79664C]/25 bg-[#FFFDF8] p-8 sticky top-28">
              <p className="text-[#79664C] tracking-[0.3em] uppercase text-xs mb-6 font-light" style={{ fontFamily: 'var(--font-sans)' }}>
                Summary
              </p>
              <div className="space-y-3 mb-6 text-sm">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="flex justify-between text-[#302219]/72">
                    <span style={{ fontFamily: 'var(--font-sans)' }}>{product.name} × {quantity}</span>
                    <span style={{ fontFamily: 'var(--font-display)' }}><LineTotal product={product} quantity={quantity} /></span>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#79664C]/20 pt-4 flex justify-between items-baseline mb-8">
                <span className="text-[#302219]/72 text-xs tracking-widest uppercase" style={{ fontFamily: 'var(--font-sans)' }}>Total</span>
                <span className="text-[#302219] text-xl" style={{ fontFamily: 'var(--font-display)' }}>A${total.toFixed(2)}</span>
              </div>
              <AfterpayNote amount={total} className="mb-4" />
              <p className="text-[#302219]/72 text-xs mb-6 text-center" style={{ fontFamily: 'var(--font-sans)' }}>
                Shipping &amp; taxes calculated by Stripe
              </p>
              {error && <p className="text-red-600 text-xs mb-4 text-center">{error}</p>}
              <button
                onClick={handleCheckout}
                disabled={loading}
                className="w-full py-4 bg-[#79664C] text-white text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#302219] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                {loading ? <><Loader2 size={14} className="animate-spin" /> Processing…</> : 'Pay with Stripe →'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
