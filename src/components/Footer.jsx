import { Mail, Phone } from 'lucide-react'
import { navLinks, site } from '../data/siteData'
import FacebookIcon from './FacebookIcon'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 pb-8 pt-14">
      <div className="container-x grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <a href="#home" className="inline-flex items-center gap-3" aria-label="Hunza Sports Gala, back to top">
            <img src={site.logo128} alt="" width="64" height="64" loading="lazy" className="h-16 w-16 rounded-full" />
            <span className="font-display text-3xl leading-none text-cream">Hunza Sports <span className="text-gold-400">Gala</span></span>
          </a>
          <p className="mt-5 max-w-sm text-mist">
            A sports league in {site.location}. {site.tagline}.
          </p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="font-label text-sm font-bold uppercase tracking-[0.2em] text-gold-400">Explore</p>
          <ul className="mt-4 space-y-2">
            {navLinks.map((l) => (
              <li key={l.id}><a href={`#${l.id}`} className="text-cream/90 hover:text-gold-400">{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-4">
          <p className="font-label text-sm font-bold uppercase tracking-[0.2em] text-gold-400">Follow and contact</p>
          <ul className="mt-4 space-y-3 text-cream/90">
            <li><a href={site.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold-400"><FacebookIcon size={18} /> facebook.com/HunzaSportsGalaa</a></li>
            <li><a href={site.phone.href} className="inline-flex items-center gap-2 hover:text-gold-400"><Phone size={18} aria-hidden="true" /> {site.phone.display}</a></li>
            <li><a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 break-all hover:text-gold-400"><Mail size={18} aria-hidden="true" /> {site.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="container-x mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-mist sm:flex-row sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Hunza Sports Gala</p>
        <p>Content and media courtesy of the Hunza Sports Gala Facebook page.</p>
      </div>
    </footer>
  )
}
