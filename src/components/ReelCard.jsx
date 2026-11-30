import { useState } from 'react'
import { ExternalLink, Play } from 'lucide-react'
import { site } from '../data/siteData'

const embedUrl = (url) =>
  `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&width=267&height=476`

/**
 * Click-to-play facade. The Facebook iframe is only created after the visitor clicks,
 * so the page stays fast and nothing breaks if Facebook blocks embedding.
 * A "Watch on Facebook" link is always shown as a fallback.
 */
export default function ReelCard({ reel, compact = false }) {
  const [playing, setPlaying] = useState(false)
  const title = reel.caption.length > 70 ? reel.caption.slice(0, 67) + '...' : reel.caption

  return (
    <article className="relative flex h-full flex-col">
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-md bg-navy-800 ring-1 ring-white/10">
        {playing ? (
          <iframe
            src={embedUrl(reel.url)}
            title={`Facebook reel: ${title}`}
            className="absolute inset-0 h-full w-full border-0"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 block h-full w-full text-left"
            aria-label={`Play reel: ${title}`}
          >
            {reel.poster ? (
              <img
                src={reel.poster.thumb.src}
                width={reel.poster.thumb.width}
                height={reel.poster.thumb.height}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <span className="absolute inset-0 flex items-center justify-center bg-navy-800">
                <span className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 50% 40%, #234b7a 0, transparent 60%)' }} />
                <img src={site.logo128} alt="" width="96" height="96" loading="lazy" className="relative h-24 w-24 rounded-full opacity-95" />
              </span>
            )}
            <span className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-navy-950/30" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className={`flex items-center justify-center rounded-full bg-gold-500 text-navy-950 shadow-lg transition-transform duration-300 group-hover:scale-110 ${compact ? 'h-12 w-12' : 'h-16 w-16'}`}>
                <Play size={compact ? 20 : 28} fill="currentColor" aria-hidden="true" />
              </span>
            </span>
            <span className="absolute inset-x-0 bottom-0 p-3 font-label text-sm font-bold uppercase tracking-[0.14em] text-cream">{reel.label ? `${reel.label} \u00B7 ` : ''}Click to play</span>
          </button>
        )}
      </div>
      <p className={`mt-4 text-cream/90 ${compact ? 'text-sm' : 'text-[0.95rem] leading-relaxed'} ${compact ? '' : 'line-clamp-5'}`}>{reel.caption}</p>
      <a
        href={reel.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex items-center gap-2 pt-3 font-label text-sm font-bold uppercase tracking-[0.14em] text-gold-400 hover:text-gold-300"
      >
        Watch on Facebook <ExternalLink size={15} aria-hidden="true" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </article>
  )
}
