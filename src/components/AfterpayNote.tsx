// Afterpay applies to one-time purchases only (not subscriptions). The amount is a quarter of the price shown beside it.
export default function AfterpayNote({ amount, className = '' }: { amount: number; className?: string }) {
  return (
    <p className={`ec-body ${className}`} style={{ fontSize: 13, textAlign: 'inherit', color: 'inherit' }}>
      or 4 interest-free payments of A${(amount / 4).toFixed(2)} with <strong style={{ fontWeight: 500 }}>Afterpay</strong>
    </p>
  )
}
