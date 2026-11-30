import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

const FOCUSABLE = 'button, [href], [tabindex]:not([tabindex="-1"])'

/**
 * Accessible modal image viewer: Esc closes, arrow keys navigate, Tab is trapped inside,
 * touch swipe works, focus returns to the thumbnail that opened it.
 */
export default function Lightbox({ items, index, onClose, onIndex }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const touch = useRef(null)
  const [loadedId, setLoadedId] = useState(null)
  const count = items.length
  const item = items[index]
  const loaded = loadedId === item.id

  const go = useCallback((delta) => onIndex((index + delta + count) % count), [index, count, onIndex])

  // Lock body scroll + remember/restore focus
  useEffect(() => {
    const previous = document.activeElement
    const { overflow, paddingRight } = document.body.style
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
      if (previous && document.contains(previous)) previous.focus()
    }
  }, [])

  // Preload neighbours
  useEffect(() => {
    ;[index - 1, index + 1].forEach((i) => {
      const n = items[(i + count) % count]
      if (n) { const im = new Image(); im.src = n.large.src }
    })
  }, [index, items, count])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose() }
      else if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
      else if (e.key === 'Tab') {
        const nodes = dialogRef.current?.querySelectorAll(FOCUSABLE)
        if (!nodes?.length) return
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
        else if (!dialogRef.current.contains(document.activeElement)) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [go, onClose])

  const onTouchStart = (e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }
  const onTouchEnd = (e) => {
    if (!touch.current) return
    const dx = e.changedTouches[0].clientX - touch.current.x
    const dy = e.changedTouches[0].clientY - touch.current.y
    touch.current = null
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1)
  }

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer, image ${index + 1} of ${count}`}
      className="fixed inset-0 z-[100] flex flex-col bg-navy-950/95 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <p className="font-label text-sm font-bold uppercase tracking-[0.2em] text-gold-400" aria-live="polite">
          {index + 1} / {count}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close photo viewer" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-cream hover:bg-gold-500 hover:text-navy-950">
          <X size={22} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
        <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-2 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/70 text-cream ring-1 ring-white/20 hover:bg-gold-500 hover:text-navy-950 sm:left-4">
          <ChevronLeft size={26} />
        </button>
        <img
          key={item.id}
          src={item.large.src}
          width={item.large.width}
          height={item.large.height}
          alt={item.alt}
          onLoad={() => setLoadedId(item.id)}
          style={{ backgroundImage: `url(${item.thumb.src})`, backgroundSize: 'cover' }}
          className={`max-h-full max-w-full rounded object-contain shadow-2xl transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-70'}`}
        />
        <button type="button" onClick={() => go(1)} aria-label="Next photo" className="absolute right-2 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/70 text-cream ring-1 ring-white/20 hover:bg-gold-500 hover:text-navy-950 sm:right-4">
          <ChevronRight size={26} />
        </button>
      </div>

      <p className="px-4 py-4 text-center text-sm text-cream/90 sm:text-base">{item.caption}</p>
    </div>
  )
}
