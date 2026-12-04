'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ShoppingBag, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useCart } from '@/context/CartContext'
import { usePromo } from '@/context/PromoContext'
import { lowestSalePrice } from '@/data/promotion'
import { STRIP_HEIGHT } from '@/components/PromoOffset'

// STRIP_HEIGHT is the height of the Black Friday Week announcement strip. While it shows, the navbar sits directly beneath it (it never covers the navigation)
// and the page content is moved down by the same amount (src/components/PromoOffset.tsx).

const LINKS = [['Home', '/'], ['Shop', '/shop'], ['Blog', '/blog'], ['About', '/about']] as const
const MENU_LINKS = [...LINKS, ['Contact', '/contact']] as const

export default function Navbar() {
  const { count, openCart } = useCart()
  const { active: promoActive } = usePromo()
  const [menuOpen, setMenuOpen] = useState(false)

  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const before = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = before }
  }, [menuOpen])

  return (
    <>
      {/* Black Friday Week strip: slim, one line, a link to the shop. Gone automatically when the server says the sale has ended. */}
      {promoActive && (
        <Link
          href="/shop"
          className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center gap-2 sm:gap-3 px-3 text-center uppercase"
          style={{
            height: STRIP_HEIGHT,
            background: '#15120E',
            color: '#E5D4B2',
            fontFamily: 'var(--font-sans)',
            // Scales down on narrow phones so the whole line always fits without clipping.
            fontSize: 'clamp(8px, 2.3vw, 10px)',
            letterSpacing: '0.1em',
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ fontWeight: 500 }}>Black Friday Week</span>
          <span aria-hidden="true" style={{ opacity: 0.5 }}>|</span>
          <span>Parfum from A${lowestSalePrice()}</span>
          <span aria-hidden="true" style={{ opacity: 0.5 }}>|</span>
          <span>Ends 30 November</span>
        </Link>
      )}
      <header
        className={`fixed left-0 right-0 z-50 flex items-center justify-between h-[60px] md:h-[72px] px-4 md:px-12 border-b border-[#B5985D] bg-[#E5D4B2]/95 backdrop-blur-md transition-shadow duration-500 ${scrolled ? 'shadow-[0_10px_30px_-18px_rgba(48,34,25,0.35)]' : ''}`}
        style={{ top: promoActive ? STRIP_HEIGHT : 0 }}
      >
        <Link href="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-2.5 md:gap-3.5 min-w-0">
          <Image src="/images/emblem.png" alt="Ethereal Charm" width={96} height={96} priority className="shrink-0 w-11 h-11 md:w-[52px] md:h-[52px] object-contain drop-shadow-[0_1px_2px_rgba(48,34,25,0.38)]" />
          <span className="uppercase text-[#302219] whitespace-nowrap text-[clamp(15px,4.7vw,19px)] md:text-[24px]" style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.14em', fontWeight: 600 }}>
            Ethereal Charm
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-10" aria-label="Main">
          {LINKS.map(([label, href]) => (
            <Link key={href} href={href} className="ec-eyebrow ec-navlink py-2" style={{ color: '#4D3D2F' }}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button onClick={openCart} className="relative w-11 h-11 flex items-center justify-center text-[#302219]" aria-label="Open cart">
            <ShoppingBag size={20} strokeWidth={1.25} />
            {count > 0 && (
              <span className="absolute top-1 right-1 min-w-4 h-4 px-1 rounded-full bg-[#302219] text-[#F5F0E4] text-[10px] flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
          <button className="md:hidden w-11 h-11 flex items-center justify-center text-[#302219]" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu" aria-expanded={menuOpen}>
            {menuOpen ? <X size={20} strokeWidth={1.25} /> : <Menu size={20} strokeWidth={1.25} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav aria-label="Menu" className="ec-menu fixed left-0 right-0 bottom-0 z-40 bg-[#E5D4B2] flex flex-col px-6 pt-4 md:hidden overflow-y-auto" style={{ top: 60 + (promoActive ? STRIP_HEIGHT : 0) }}>
          {MENU_LINKS.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setMenuOpen(false)} className="ec-display py-4 border-b border-[#B5985D]/30" style={{ fontSize: '1.75rem' }}>
              {label}
            </Link>
          ))}
        </nav>
      )}
    </>
  )
}
