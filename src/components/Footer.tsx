'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.16 8.16 0 0 0 4.77 1.52V6.75a4.85 4.85 0 0 1-1-.06z" />
    </svg>
  )
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    try {
      await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
    } catch { /* fail silently — subscriber still sees success */ }
    setSubmitted(true)
    setEmail('')
  }

  const link = 'text-[#E9DFCC] text-sm hover:text-white transition-colors inline-block py-1'

  return (
    <footer className="ec-dark" style={{ background: '#15120E', fontFamily: 'var(--font-sans)' }}>
      {/* Newsletter: an invitation */}
      <div className="border-b border-[#B5985D]/25">
        <div className="ec-wrap py-12 md:py-16 grid gap-6 md:grid-cols-2 md:items-center">
          <div>
            <p className="ec-eyebrow mb-3">The Ethereal Charm letter</p>
            <h2 className="ec-display ec-h3">Join the world of Ethereal Charm</h2>
            <p className="ec-body mt-3">Exclusive offers and new fragrance launches.</p>
          </div>
          {submitted ? (
            <p className="ec-body">You&apos;re on the list.</p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Your email"
                aria-label="Your email"
                required
                className="sm:flex-1 min-w-0 min-h-12 bg-transparent border border-[#B5985D]/60 text-[#F5F0E4] text-base px-4 placeholder:text-[#E5D4B2]/60 focus:border-[#E5D4B2]"
              />
              <button type="submit" className="ec-btn-line shrink-0" style={{ background: '#E5D4B2', borderColor: '#E5D4B2', color: '#15120E' }}>Join</button>
            </form>
          )}
        </div>
      </div>

      <div className="ec-wrap pt-12 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-9 mb-10">
          <div className="col-span-2">
            <Image src="/images/emblem.png" alt="" width={128} height={128} className="w-16 h-16 object-contain mb-4" />
            <p className="uppercase text-[#F5F0E4] mb-3" style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.2em', fontSize: 18 }}>Ethereal Charm</p>
            <p className="ec-body max-w-xs">A luxurious, gender-neutral parfum. Crafted in London.</p>
            <div className="flex items-center gap-2 mt-3 -ml-3">
              <a href="https://www.instagram.com/etherealcharmofficial" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-11 h-11 flex items-center justify-center text-[#E5D4B2] hover:text-white">
                <InstagramIcon />
              </a>
              <a href="https://www.tiktok.com/@etherealcharmperfume" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="w-11 h-11 flex items-center justify-center text-[#E5D4B2] hover:text-white">
                <TikTokIcon />
              </a>
            </div>
          </div>

          <div>
            <p className="ec-eyebrow mb-3">Navigate</p>
            <ul>
              {[['Home', '/'], ['Shop', '/shop'], ['Blog', '/blog'], ['About', '/about'], ['Contact', '/contact']].map(([name, href]) => (
                <li key={href}><Link href={href} className={link}>{name}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="ec-eyebrow mb-3">Programs</p>
            <ul>
              {[['Creators & Rewards', '/creators'], ['Wholesale & Partnerships', '/wholesale-partnerships'], ['Hotels & Corporate Gifting', '/hospitality-gifting']].map(([name, href]) => (
                <li key={href}><Link href={href} className={link}>{name}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#B5985D]/25 pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            {[['Terms & Conditions', '/terms'], ['Privacy Policy', '/privacy'], ['Shipping & Returns', '/shipping'], ['Media', '/media']].map(([name, href]) => (
              <Link key={href} href={href} className="text-[#E5D4B2]/80 text-xs hover:text-white py-1">{name}</Link>
            ))}
          </div>
          <p className="text-[#E5D4B2]/70 text-xs">© {new Date().getFullYear()} Ethereal Charm. All rights reserved. · ABN 77 564 307 579</p>
        </div>
      </div>
    </footer>
  )
}
