'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

// Quiet scroll reveals for every page. Only content that is still below the screen is ever hidden, and only once this script runs,
// so nothing disappears without JavaScript or for visitors who ask for reduced motion.
const TEXT = 'h1, h2, h3, blockquote, p, li, dl > div, .ec-btn, .ec-link'
const SKIP = 'form, .reveal, .reveal-left, .reveal-right, .ec-hero, header, nav, [role="dialog"], [data-no-motion]'

export default function Motion() {
  const pathname = usePathname()

  useEffect(() => {
    const root = document.querySelector('main')
    if (!root || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const marked = new Map<Element, HTMLElement>()
    const timers: number[] = []
    const clear = (el: HTMLElement) => { el.removeAttribute('data-m'); el.style.removeProperty('--m-delay') }

    const observer = new IntersectionObserver((entries) => {
      let order = 0
      for (const entry of entries) {
        const el = marked.get(entry.target)
        if (!el || (!entry.isIntersecting && entry.boundingClientRect.top > 0)) continue
        const delay = Math.min(order++, 5) * 90
        el.style.setProperty('--m-delay', delay + 'ms')
        el.setAttribute('data-m', el.tagName === 'IMG' ? 'img-in' : 'in')
        observer.unobserve(entry.target)
        // Hand the element back to its own styles (hover effects) once it has arrived.
        timers.push(window.setTimeout(() => { clear(el); marked.delete(entry.target) }, delay + 2000))
      }
    }, { rootMargin: '0px 0px -8% 0px' })

    const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.92
    const mark = (watch: Element, el: HTMLElement, state: string) => { el.setAttribute('data-m', state); marked.set(watch, el); observer.observe(watch) }

    root.querySelectorAll<HTMLElement>(TEXT).forEach((el) => {
      if (el.closest(SKIP) || el.parentElement?.closest('[data-m="wait"]') || !below(el)) return
      mark(el, el, 'wait')
    })
    root.querySelectorAll<HTMLImageElement>('img').forEach((img) => {
      const frame = img.parentElement
      if (!frame || img.closest(SKIP) || !below(frame) || frame.getBoundingClientRect().width < 160) return
      mark(frame, img, 'img-wait')
    })

    return () => { observer.disconnect(); timers.forEach(window.clearTimeout); marked.forEach(clear) }
  }, [pathname])

  return null
}
