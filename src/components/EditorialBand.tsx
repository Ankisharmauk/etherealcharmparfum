import Image from 'next/image'

// One photograph beside a short paragraph. Alternates sides with `flip`. Used on the partnership and creator pages.
type Props = {
  eyebrow: string
  title: string
  body: string
  src: string
  alt: string
  flip?: boolean
  pos?: string
  tone?: 'ivory' | 'champagne'
  note?: string
}

export default function EditorialBand({ eyebrow, title, body, src, alt, flip, pos = '50% 50%', tone = 'ivory', note }: Props) {
  return (
    <section className={`ec-band${flip ? ' ec-band-flip' : ''}`} style={{ background: tone === 'ivory' ? '#F5F0E4' : '#EDE2C9' }}>
      <div className="ec-band-photo">
        <Image src={src} alt={alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" style={{ objectPosition: pos }} />
      </div>
      <div className="ec-band-text">
        <p className="reveal ec-band-eyebrow">{eyebrow}</p>
        <h2 className="reveal ec-band-title" style={{ transitionDelay: '0.08s' }}>{title}</h2>
        <p className="reveal ec-band-body" style={{ transitionDelay: '0.16s' }}>{body}</p>
        {note && <p className="reveal ec-band-note" style={{ transitionDelay: '0.2s' }}>{note}</p>}
      </div>
    </section>
  )
}
