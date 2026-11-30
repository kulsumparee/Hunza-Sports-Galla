import { MapPin, Users, Flag, Trophy } from 'lucide-react'
import { about, site } from '../data/siteData'
import { photo } from '../lib/media'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const icons = { MapPin, Users, Flag, Trophy }
const crowd = photo('crowd-23')
const tug = photo('tug-of-war-20')

export default function About() {
  return (
    <section id="about" className="bg-navy-900 py-20 sm:py-28" aria-labelledby="about-title">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading eyebrow="About the gala" title={<>One valley.<br />One <span className="text-gold-500">gala.</span></>} id="about-title" />
          <Reveal delay={100}>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-mist">
              <p>
                {site.name} is a sports league in Hunza, Gilgit-Baltistan, introduced on its Facebook page as {'\u201C'}{site.intro}{'\u201D'}. Its seasons bring the community together around competition, celebration and {'\u201C'}{site.tagline}{'\u201D'}.
              </p>
              <p>
                Season 4 combines a futsal championship with tug of war, the ultimate test of strength. Season 3 closed with an award ceremony and trophy presentations. Hashtags and press materials on the page reference Aliabad United Sport Club.
              </p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <ul className="mt-9 grid gap-4 sm:grid-cols-2">
              {about.facts.map(({ icon, label, value }) => {
                const Icon = icons[icon]
                return (
                  <li key={label} className="flex gap-4 rounded border border-white/10 bg-navy-800/50 p-4">
                    <span className="mt-0.5 flex h-10 w-10 flex-none items-center justify-center rounded-full bg-gold-500/15 text-gold-400"><Icon size={20} aria-hidden="true" /></span>
                    <div>
                      <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-gold-400">{label}</p>
                      <p className="mt-0.5 text-cream">{value}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>

        <Reveal className="relative lg:col-span-6" delay={120}>
          <div className="grid grid-cols-5 gap-3">
            <figure className="col-span-5 overflow-hidden rounded">
              <img src={tug.large.src} srcSet={tug.srcSet} sizes="(min-width:1024px) 560px, 92vw" width={tug.large.width} height={tug.large.height} loading="lazy" decoding="async"
                alt="Two competitors lean hard into a tug-of-war rope on sandy ground, with spectators and a tent behind them under a cloudy sky"
                className="aspect-[16/10] w-full object-cover" />
            </figure>
            <figure className="col-span-2 overflow-hidden rounded">
              <img src={crowd.thumb.src} width={crowd.thumb.width} height={crowd.thumb.height} loading="lazy" decoding="async"
                alt="A dense crowd of spectators lines the edge of a dusty ground, with poplar trees and a snow-dusted peak behind"
                className="aspect-square h-full w-full object-cover" />
            </figure>
            <blockquote className="col-span-3 flex flex-col justify-center rounded bg-gold-500 p-5 text-navy-950 sm:p-6">
              <p className="font-display text-3xl leading-[1.02] sm:text-4xl">{'\u201C'}{about.quote}{'\u201D'}</p>
              <footer className="mt-3 font-label text-sm font-bold uppercase tracking-[0.16em] text-navy-900/80">{about.quoteSource}</footer>
            </blockquote>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
