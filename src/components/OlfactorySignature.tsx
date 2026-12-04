// Broad character only. The formulation is proprietary: never list notes, ingredients or proportions here or anywhere else.
export default function OlfactorySignature({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? '' : 'text-center flex flex-col items-center'}>
      <p className="ec-eyebrow mb-4">The Olfactory Signature</p>
      <h2 className={`ec-display ${compact ? 'ec-h3' : 'ec-h2'}`}>The art of contrast.</h2>
      <span className="ec-rule" aria-hidden="true" />
      <p className="ec-display italic" style={{ fontSize: compact ? '1.3rem' : 'clamp(1.5rem, 2.8vw, 2.1rem)', lineHeight: 1.5 }}>Luminous citrus. The depth of oud.</p>
      <p className="ec-body mt-5 max-w-md" style={{ textAlign: compact ? 'left' : 'center' }}>A captivating interplay of freshness, warmth and depth. A distinctive signature that unfolds beautifully on the skin.</p>
    </div>
  )
}
