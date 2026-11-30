import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks, site } from '../data/siteData'
import { useActiveSection } from '../hooks/useActiveSection'
import FacebookIcon from './FacebookIcon'

const sectionIds = ['home', 'about', 'events', 'gallery', 'highlights', 'season-3', 'community', 'contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(sectionIds)
  const toggleRef = useRef(null)
  const menuRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') { setOpen(false); toggleRef.current?.focus() }
    }
    const onResize = () => { if (window.innerWidth >= 1024) setOpen(false) }
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => { document.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize) }
  }, [open])

  const current = active === 'season-3' || active === 'community' ? (active === 'season-3' ? 'highlights' : 'contact') : active
  const solid = scrolled || open

  const linkClass = (id) =>
    `font-label font-bold uppercase tracking-[0.14em] text-[0.95rem] transition-colors ${
      current === id ? 'text-gold-400' : 'text-cream/85 hover:text-gold-400'
    }`

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? 'bg-navy-950/95 backdrop-blur border-b border-white/10' : 'bg-transparent'}`}>
      <nav className="container-x flex h-[4.25rem] items-center justify-between" aria-label="Primary">
        <a href="#home" className="flex items-center gap-3" onClick={() => setOpen(false)} aria-label="Hunza Sports Gala, back to top">
          <img src={site.logo128} alt="" width="44" height="44" className="h-11 w-11 rounded-full" />
          <span className="font-display text-2xl leading-none tracking-wide text-cream">
            Hunza Sports <span className="text-gold-400">Gala</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className={linkClass(l.id)} aria-current={current === l.id ? 'true' : undefined}>
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-gold !min-h-0 !py-2.5 !px-4 !text-sm">
              <FacebookIcon size={16} /> Facebook
            </a>
          </li>
        </ul>

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded text-cream hover:text-gold-400 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!open}
        className="border-t border-white/10 bg-navy-950 lg:hidden"
      >
        <ul className="container-x flex flex-col py-4">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className={`block border-b border-white/5 py-4 font-display text-3xl tracking-wide ${current === l.id ? 'text-gold-400' : 'text-cream'}`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-5 pb-2">
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-gold w-full" onClick={() => setOpen(false)}>
              <FacebookIcon size={18} /> Follow on Facebook
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
