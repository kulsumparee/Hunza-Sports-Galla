import { useCallback, useMemo, useState } from 'react'
import { Maximize2 } from 'lucide-react'
import { gallery, galleryCategories } from '../data/siteData'
import Lightbox from './Lightbox'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Gallery() {
  const [category, setCategory] = useState('All')
  const [openIndex, setOpenIndex] = useState(null)
  const items = useMemo(() => (category === 'All' ? gallery : gallery.filter((p) => p.category === category)), [category])
  const close = useCallback(() => setOpenIndex(null), [])

  return (
    <section id="gallery" className="bg-navy-900 py-20 sm:py-28" aria-labelledby="gallery-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Gallery" title={<>Moments from the <span className="text-gold-500">field</span></>} id="gallery-title">
            Photos from the Hunza Sports Gala Facebook page: tug of war, the crowd and the Season 3 award ceremony. Tap any photo to enlarge it.
          </SectionHeading>
          <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
            {galleryCategories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={`rounded-full border px-4 py-2 font-label text-sm font-bold uppercase tracking-[0.14em] transition-colors ${
                  category === c ? 'border-gold-500 bg-gold-500 text-navy-950' : 'border-white/20 text-cream hover:border-gold-400 hover:text-gold-400'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <Reveal className="mt-10">
          <ul className="columns-2 gap-3 lg:columns-3 lg:gap-4 [&>li]:mb-3 lg:[&>li]:mb-4" aria-live="polite">
            {items.map((p, i) => (
              <li key={p.id} className="break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setOpenIndex(i)}
                  className="group relative block w-full overflow-hidden rounded bg-navy-800 text-left"
                  aria-label={`Open photo: ${p.caption}`}
                >
                  <img
                    src={p.thumb.src}
                    width={p.thumb.width}
                    height={p.thumb.height}
                    alt={p.alt}
                    loading={i < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <span className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-navy-950/85 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="flex w-full items-end justify-between gap-3 text-sm text-cream">
                      <span>{p.caption}</span>
                      <Maximize2 size={18} className="flex-none text-gold-400" aria-hidden="true" />
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>

        {openIndex !== null && <Lightbox items={items} index={openIndex} onIndex={setOpenIndex} onClose={close} />}
      </div>
    </section>
  )
}
