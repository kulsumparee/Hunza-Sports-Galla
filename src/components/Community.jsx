import { Mail, Phone, Heart } from 'lucide-react'
import { site, featuredReels } from '../data/siteData'
import FacebookIcon from './FacebookIcon'
import Reveal from './Reveal'

export default function Community() {
  return (
    <section id="community" className="bg-gold-500 py-20 text-navy-950 sm:py-24" aria-labelledby="community-title">
      <div className="container-x grid items-center gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow !text-navy-800">Community</p>
          <h2 id="community-title" className="section-title mt-4">Be part of <br className="hidden sm:block" />the gala</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-navy-900">
            Follow the page for announcements, or reach the organisers directly if you want to take part or support an event. Venue, timings and other details are shared on Facebook.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-navy"><FacebookIcon size={18} /> Follow on Facebook<span className="sr-only"> (opens in a new tab)</span></a>
            <a href={site.phone.href} className="btn btn-outline-navy"><Phone size={18} aria-hidden="true" /> Call {site.phone.display}</a>
            <a href={`mailto:${site.email}`} className="btn btn-outline-navy"><Mail size={18} aria-hidden="true" /> Email us</a>
          </div>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-5">
          <div className="rounded-md bg-navy-950 p-6 text-cream sm:p-8">
            <Heart size={28} className="text-gold-400" aria-hidden="true" />
            <h3 className="mt-3 text-4xl">Cheer your team</h3>
            <p className="mt-3 text-mist">The page is asking: which team are you supporting this season? Watch the reel and tell them on Facebook.</p>
            <a href={featuredReels[0].url} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-6">Watch the reel<span className="sr-only"> (opens in a new tab)</span></a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
