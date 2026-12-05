export interface Product {
  id: string
  slug: string
  name: string
  subtitle: string
  price: number
  comparePrice?: number
  size: string
  description: string
  longDescription: string
  /** Presentation only. Cart, checkout and search listings keep `name`. */
  displayName: string
  line: string
  cta: string
  details: string[]
  image: string
  /** Wide version for the product page and link previews. */
  heroImage: string
  badge?: string
}

export const products: Product[] = [
  {
    id: 'mini-ethereal-charm',
    slug: 'mini-ethereal-charm',
    displayName: 'The Miniature',
    line: 'Your signature scent, wherever life takes you.',
    cta: 'Shop the Miniature',
    name: 'The Mini Ethereal Charm',
    subtitle: 'Parfum · 10 ml',
    price: 59,
    size: '10ml',
    description: 'A pocket-sized introduction to the world of Ethereal Charm.',
    longDescription:
      'The Mini is your gateway into the Ethereal Charm universe — the same long-lasting, gender-neutral parfum in a sleek 10ml format. Perfect for travel, gifting, or discovering your new signature scent before committing to the full bottle.',
    details: [
      'Gender-neutral Parfum',
      'Crafted in London',
      'Long-lasting formula — 8 to 12 hours',
      '10 ml spray bottle',
    ],
    image: '/images/parfum-travertine.jpg',
    heroImage: '/images/parfum-hero-wide.jpg',
    badge: 'Elegance on the go',
  },
  {
    id: 'ethereal-charm-25ml',
    slug: 'ethereal-charm-25ml',
    displayName: 'The Signature',
    line: 'An everyday ritual of understated elegance.',
    cta: 'Shop the Signature',
    name: 'The Ethereal Charm',
    subtitle: 'Parfum · 25 ml',
    price: 119,
    size: '25ml',
    description: 'The full expression. A luxurious, long-lasting parfum made in London.',
    longDescription:
      'Ethereal Charm is a quintessential, long-lasting gender-neutral parfum that awakens the mind and thrills the senses. Experience the aliveness of transformation with this luxurious, modern scent — masterfully crafted in London using the finest local ingredients.',
    details: [
      'Gender-neutral Parfum',
      'Crafted in London',
      'Long-lasting formula — 8 to 12 hours',
      '25 ml spray bottle',
    ],
    image: '/images/parfum-25ml.jpg',
    heroImage: '/images/parfum-25ml-wide.jpg',
    badge: 'The signature collection',
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}
