// Afterpay applies to one-time purchases only (not subscriptions). The amount is a quarter of the price shown beside it.
export default function AfterpayNote({ amount, className = '' }: { amount: number; className?: string }) {
  // The checkout total is zero until the bag has loaded: show nothing rather than "A$0.00".
  if (amount <= 0) return null
  return (
    <p className={className} style={{ fontFamily: 'var(--font-sans)', fontSize: 13, lineHeight: 1.9 }}>
      or 4 interest-free payments of <span style={{ whiteSpace: 'nowrap' }}>A${(amount / 4).toFixed(2)}</span> with{' '}
      <span style={{ fontWeight: 500, whiteSpace: 'nowrap', borderBottom: '1px solid var(--gold)' }}>Afterpay</span>
    </p>
  )
}
