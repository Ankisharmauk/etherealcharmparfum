import type { UnitPrice } from '@/data/promotion'

// One price display used everywhere a price is shown (home, shop, product page, cart, checkout). Presentational only, so it works in server and client components.
// Not on sale: the single regular price, exactly as before. On sale: the verified regular price crossed out, the Black Friday price prominent, and a quiet "Save N%" label.
// The regular price and the percentage only ever appear when src/data/promotion.ts has verified them.

const GOLD = '#79664C'
const CHAMPAGNE = '#E7D8B9'
const ESPRESSO = '#302219'

const fmt = (n: number, decimals: boolean) => (decimals ? n.toFixed(2) : String(n))

export default function PriceTag({
  unit,
  size = 'md',
  decimals = false,
  tone = 'dark',
}: {
  unit: UnitPrice
  size?: 'sm' | 'md' | 'lg'
  decimals?: boolean
  /** 'dark' sits on the dark shop surfaces (gold on black); 'light' sits on the cream cart and checkout surfaces. */
  tone?: 'dark' | 'light'
}) {
  const main = { sm: 15, md: 22, lg: 32 }[size]
  const was = { sm: 12, md: 14, lg: 18 }[size]
  const priceColor = tone === 'dark' ? CHAMPAGNE : ESPRESSO
  const wasColor = tone === 'dark' ? 'rgba(231,216,185,0.7)' : GOLD

  if (!unit.onSale) {
    return (
      <span style={{ fontFamily: 'var(--font-display)', fontSize: main, color: priceColor }}>
        A${fmt(unit.price, decimals)}
      </span>
    )
  }

  return (
    <span className="inline-flex flex-wrap items-baseline" style={{ gap: size === 'sm' ? '6px 8px' : '6px 12px' }}>
      <s
        aria-label={`Regular price A$${fmt(unit.regularPrice ?? 0, decimals)}`}
        style={{ fontFamily: 'var(--font-display)', fontSize: was, color: wasColor, textDecorationColor: 'rgba(180,154,96,0.8)' }}
      >
        A${fmt(unit.regularPrice ?? 0, decimals)}
      </s>
      <span aria-label={`Black Friday price A$${fmt(unit.price, decimals)}`} style={{ fontFamily: 'var(--font-display)', fontSize: main, color: priceColor }}>
        A${fmt(unit.price, decimals)}
      </span>
      {unit.percentOff !== null && (
        <span
          className="uppercase"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: size === 'sm' ? 9 : 10,
            letterSpacing: '0.16em',
            color: tone === 'dark' ? CHAMPAGNE : '#5E4C36',
            border: `1px solid ${tone === 'dark' ? 'rgba(231,216,185,0.5)' : 'rgba(121,102,76,0.5)'}`,
            padding: '2px 8px',
            whiteSpace: 'nowrap',
          }}
        >
          Save {unit.percentOff}%
        </span>
      )}
    </span>
  )
}
