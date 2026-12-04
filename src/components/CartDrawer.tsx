'use client'

import { useCart } from '@/context/CartContext'
import { X, Minus, Plus, Trash2 } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import LivePrice from '@/components/LivePrice'

export default function CartDrawer() {
  const { items, isOpen, closeCart, remove, updateQty, total, count } = useCart()
  const router = useRouter()

  const handleCheckout = () => {
    closeCart()
    router.push('/checkout')
  }

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
          onClick={closeCart}
        />
      )}

      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-[420px] z-50 bg-[#FFFDF8] border-l border-[#79664C]/20 flex flex-col transition-transform duration-500 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#79664C]/15 bg-[#EFE8D8]">
          <h2 className="text-[#302219] tracking-widest uppercase text-xs" style={{ fontFamily: 'var(--font-sans)' }}>
            Your Bag {count > 0 && <span>({count})</span>}
          </h2>
          <button onClick={closeCart} className="text-[#302219]/72 hover:text-[#302219] transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <p className="text-[#302219]/72 tracking-wider text-sm" style={{ fontFamily: 'var(--font-sans)' }}>Your bag is empty</p>
              <button onClick={closeCart} className="text-[#79664C] text-xs tracking-widest uppercase hover:underline" style={{ fontFamily: 'var(--font-sans)' }}>
                Continue shopping
              </button>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div key={product.id} className="flex gap-4 items-start">
                <div className="w-20 h-20 bg-[#EFE8D8] flex items-center justify-center shrink-0 overflow-hidden border border-[#79664C]/15">
                  <Image src={product.image} alt={product.name} width={64} height={80} className="object-contain w-full h-full" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[#302219] text-sm font-light truncate" style={{ fontFamily: 'var(--font-display)' }}>{product.name}</p>
                  <p className="mt-0.5"><LivePrice product={product} size="sm" decimals tone="light" /></p>
                  <div className="flex items-center gap-3 mt-3">
                    <button onClick={() => updateQty(product.id, quantity - 1)}
                      className="w-6 h-6 border border-[#79664C]/25 flex items-center justify-center text-[#302219]/72 hover:border-[#79664C] hover:text-[#79664C] transition-colors">
                      <Minus size={10} />
                    </button>
                    <span className="text-[#302219] text-sm w-4 text-center">{quantity}</span>
                    <button onClick={() => updateQty(product.id, quantity + 1)}
                      className="w-6 h-6 border border-[#79664C]/25 flex items-center justify-center text-[#302219]/72 hover:border-[#79664C] hover:text-[#79664C] transition-colors">
                      <Plus size={10} />
                    </button>
                    <button onClick={() => remove(product.id)} className="ml-auto text-[#302219]/72 hover:text-red-500 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-6 border-t border-[#79664C]/15 space-y-4 bg-[#F7F3E9]">
            <div className="flex justify-between text-sm">
              <span className="text-[#302219]/72 tracking-wider" style={{ fontFamily: 'var(--font-sans)' }}>Subtotal</span>
              <span className="text-[#302219]" style={{ fontFamily: 'var(--font-display)' }}>A${total.toFixed(2)}</span>
            </div>
            <p className="text-[#302219]/72 text-xs" style={{ fontFamily: 'var(--font-sans)' }}>Shipping calculated at checkout</p>
            <button onClick={handleCheckout}
              className="w-full py-4 bg-[#79664C] text-white text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#302219] transition-colors"
              style={{ fontFamily: 'var(--font-sans)' }}>
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
