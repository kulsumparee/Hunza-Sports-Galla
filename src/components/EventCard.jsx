import { ArrowUpRight, CalendarDays, Info } from 'lucide-react'
import Reveal from './Reveal'

const statusStyles = {
  Announced: 'bg-gold-500 text-navy-950',
  'Date to be announced': 'bg-navy-600 text-cream',
  Completed: 'bg-white/90 text-navy-950',
}

export default function EventCard({ event, layout = 'stacked', delay = 0, children }) {
  const { image, alt, status, season, title, dateLabel, dateNote, description, note, cta } = event
  const split = layout === 'split'
  const portrait = image.large.height > image.large.width
  const isHash = cta?.href?.startsWith('#')
  return (
    <Reveal as="article" delay={delay} className={`group flex overflow-hidden rounded-md border border-white/10 bg-navy-800/60 ${split ? 'flex-col md:flex-row' : 'flex-col'} h-full`}>
      <div className={`relative overflow-hidden bg-navy-950 ${split ? (portrait ? 'md:flex md:w-[38%] md:flex-none md:items-center' : 'md:w-1/2') : ''}`}>
        {split && portrait && (
          <img src={image.thumb.src} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full scale-125 object-cover opacity-40 blur-2xl" />
        )}
        <img
          src={image.large.src}
          srcSet={image.srcSet}
          sizes={split ? '(min-width:768px) 40vw, 92vw' : '(min-width:1024px) 30vw, 92vw'}
          width={image.large.width}
          height={image.large.height}
          loading="lazy"
          decoding="async"
          alt={alt}
          className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${split ? (portrait ? 'relative h-auto group-hover:!scale-100' : 'h-full min-h-[16rem]') : 'aspect-[16/10]'}`}
        />
      </div>
      <div className={`flex flex-1 flex-col p-6 sm:p-8`}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className={`rounded-sm px-3 py-1 font-label text-sm font-bold uppercase tracking-[0.14em] ${statusStyles[status] || 'bg-white text-navy-950'}`}>{status}</span>
          <p className="eyebrow">{season}</p>
        </div>
        <h3 className="mt-3 text-4xl text-cream sm:text-5xl">{title}</h3>
        <p className="mt-4 flex items-start gap-2 font-label text-xl font-bold uppercase tracking-[0.08em] text-gold-400">
          <CalendarDays size={20} className="mt-0.5 flex-none" aria-hidden="true" />
          <span>{dateLabel}</span>
        </p>
        {dateNote && <p className="mt-1 text-sm text-mist">{dateNote}</p>}
        <p className="mt-4 leading-relaxed text-mist">{description}</p>
        {children}
        {note && (
          <p className="mt-4 flex items-start gap-2 rounded bg-navy-950/50 p-3 text-sm text-cream/90">
            <Info size={16} className="mt-0.5 flex-none text-gold-400" aria-hidden="true" />
            <span>{note}</span>
          </p>
        )}
        {cta && (
          <a
            href={cta.href}
            {...(cta.external || !isHash ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="btn btn-gold mt-6 self-start"
          >
            {cta.label} <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        )}
      </div>
    </Reveal>
  )
}
