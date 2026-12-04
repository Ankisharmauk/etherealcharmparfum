import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { blogPosts } from './posts'

const BASE_URL = 'https://www.theetherealcharm.com'

export const metadata: Metadata = {
  title: 'Journal — Fragrance Guides & Perspectives',
  description: 'Fragrance guides and perspectives on luxury parfum from Ethereal Charm. Learn about parfum concentration, gender-neutral fragrance, and artisan perfumery.',
  alternates: { canonical: `${BASE_URL}/blog` },
  openGraph: {
    title: 'Ethereal Charm Journal — Fragrance Guides & Perspectives',
    description: 'Fragrance guides, perspectives on luxury scent, and the craft behind Ethereal Charm — a gender-neutral parfum made in London.',
    url: `${BASE_URL}/blog`,
    type: 'website',
    images: [{ url: '/images/parfum-hero-wide.jpg', width: 2110, height: 1349, alt: 'Ethereal Charm Journal' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ethereal Charm Journal — Fragrance Guides & Perspectives',
    description: 'Fragrance guides, perspectives on luxury scent, and the craft behind Ethereal Charm.',
    images: ['/images/parfum-hero-wide.jpg'],
  },
}

const GOLD = '#79664C'
const CREAM = '#302219'

export default function BlogPage() {
  return (
    <div style={{ background: '#F7F3E9', minHeight: '100vh' }}>

      {/* Header */}
      <section
        style={{
          background: 'radial-gradient(ellipse 120% 80% at 50% 0%, #EFE8D8 0%, #F7F3E9 70%)',
          padding: '140px 0 80px',
          textAlign: 'center',
          borderBottom: '1px solid rgba(180,154,96,0.18)',
        }}
      >
        <p className="tracking-[0.35em] uppercase font-light mb-5" style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: GOLD }}>
          From the Edit
        </p>
        <h1 className="font-light" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 64px)', color: CREAM }}>
          Stories &amp; Insights
        </h1>
        <p className="mt-5 max-w-md mx-auto px-6" style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', lineHeight: '22px', color: 'rgba(48,34,25,0.78)' }}>
          Fragrance guides, perspectives on luxury scent, and the craft behind the bottle.
        </p>
      </section>

      {/* Post grid */}
      <section style={{ padding: '80px 0 120px' }}>
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden"
                style={{
                  background: 'rgba(180,154,96,0.04)',
                  border: '1px solid rgba(180,154,96,0.21)',
                  transition: 'border-color 0.3s ease',
                }}
              >
                <div className="relative overflow-hidden" style={{ height: 220 }}>
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0" style={{ background: 'rgba(247,243,233,0.04)' }} />
                  <span
                    className="absolute top-4 left-4 tracking-widest uppercase"
                    style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: GOLD, background: 'rgba(247,243,233,0.92)', padding: '4px 10px', border: '1px solid rgba(180,154,96,0.38)' }}
                  >
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-col gap-3 p-6 flex-1">
                  <div className="flex items-center justify-between">
                    <span style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'rgba(48,34,25,0.78)' }}>{post.date}</span>
                    <span style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'rgba(48,34,25,0.78)' }}>{post.readTime}</span>
                  </div>
                  <h2 className="font-light" style={{ fontFamily: 'var(--font-display)', fontSize: '20px', color: CREAM, lineHeight: 1.35 }}>
                    {post.title}
                  </h2>
                  <p className="flex-1" style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', lineHeight: '22px', color: 'rgba(48,34,25,0.78)' }}>
                    {post.excerpt.slice(0, 120)}...
                  </p>
                  <span
                    className="inline-flex items-center gap-1.5 group-hover:gap-3 transition-all duration-300 mt-2"
                    style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: GOLD }}
                  >
                    Read More →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
