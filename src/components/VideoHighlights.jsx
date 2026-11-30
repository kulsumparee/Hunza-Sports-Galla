import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { featuredReels, moreReels, site } from '../data/siteData'
import FacebookIcon from './FacebookIcon'
import ReelCard from './ReelCard'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function VideoHighlights() {
  const scroller = useRef(null)
  const scrollBy = (dir) => {
    const el = scroller.current
    if (!el) return
    const card = el.querySelector('[data-reel]')
    const step = (card?.offsetWidth || 280) + 24
    el.scrollBy({ left: dir * step * 2, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  return (
    <section id="highlights" className="bg-navy-950 py-20 sm:py-28" aria-labelledby="highlights-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Video highlights" title={<>Watch the <span className="text-gold-500">reels</span></>} id="highlights-title">
            Reels from the Hunza Sports Gala page, played with Facebook&rsquo;s own player. Click a card to load the video.
          </SectionHeading>
          <div className="hidden gap-2 lg:flex">
            <button type="button" onClick={() => scrollBy(-1)} aria-label="Scroll reels left" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-cream hover:border-gold-400 hover:text-gold-400"><ChevronLeft size={22} /></button>
            <button type="button" onClick={() => scrollBy(1)} aria-label="Scroll reels right" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-cream hover:border-gold-400 hover:text-gold-400"><ChevronRight size={22} /></button>
          </div>
        </div>
      </div>

      <Reveal className="mt-10">
        <div
          ref={scroller}
          className="reel-scroller no-scrollbar relative flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4"
          role="region"
          aria-label="Featured reels"
          tabIndex={0}
        >
          {featuredReels.map((r, i) => (
            <div key={r.id} data-reel className="w-[min(17rem,72vw)] flex-none snap-start sm:w-[17rem]">
              <ReelCard reel={{ ...r, label: `Reel ${i + 1}` }} />
            </div>
          ))}
        </div>
      </Reveal>

      <div className="container-x">
        <Reveal className="mt-16">
          <h3 className="font-display text-3xl text-cream sm:text-4xl">More reels</h3>
          <p className="mt-2 text-mist">More from the page. Captions are not listed here, so open them on Facebook for the full post.</p>
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {moreReels.map((r) => (
              <li key={r.id}><ReelCard reel={r} compact /></li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-12 flex justify-center">
          <a href={site.facebookReels} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
            <FacebookIcon size={18} /> See all reels on Facebook
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
