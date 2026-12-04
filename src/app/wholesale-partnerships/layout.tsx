import type { Metadata } from 'next'

const BASE_URL = 'https://www.theetherealcharm.com'

export const metadata: Metadata = {
  title: 'Wholesale & Partnerships',
  description: 'Partner with Ethereal Charm through wholesale stocking, trial placement, revenue share or bespoke gifting. For boutiques, retailers, event organisers and corporate partners.',
  alternates: { canonical: `${BASE_URL}/wholesale-partnerships` },
  openGraph: {
    title: 'Wholesale & Partnerships — Ethereal Charm',
    description: 'Introduce a distinctive London-made parfum to your customers, clients or community through flexible commercial partnerships.',
    url: `${BASE_URL}/wholesale-partnerships`,
    type: 'website',
    images: [{ url: '/images/parfum-hero-wide.jpg', width: 2110, height: 1349, alt: 'Ethereal Charm Parfum' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wholesale & Partnerships — Ethereal Charm',
    description: 'Introduce a distinctive London-made parfum to your customers, clients or community through flexible commercial partnerships.',
    images: ['/images/parfum-hero-wide.jpg'],
  },
}

export default function WholesaleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
