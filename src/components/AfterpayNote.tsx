// Afterpay applies to one-time purchases only (not subscriptions). The amount is a quarter of the price shown beside it.
export default function AfterpayNote({ amount, className = '' }: { amount: number; className?: string }) {
  // The checkout total is zero until the bag has loaded: show nothing rather than "A$0.00".
  if (amount <= 0) return null
  return (
    <div className={className}>
      <p className="inline-flex flex-col items-center gap-2 px-4 py-3 text-center" style={{ fontFamily: 'var(--font-sans)', background: 'var(--champagne)', border: '1px solid var(--gold)', color: 'var(--ink)' }}>
        <span style={{ fontSize: 14.5, lineHeight: 1.5 }}>
          or 4 interest-free payments of <strong style={{ fontWeight: 500, whiteSpace: 'nowrap' }}>A${(amount / 4).toFixed(2)}</strong>
        </span>
        <span className="uppercase px-3 py-1" style={{ fontSize: 11, letterSpacing: '0.22em', fontWeight: 500, background: 'var(--ink)', color: 'var(--ivory)' }}>with Afterpay</span>
      </p>
    </div>
  )
}
