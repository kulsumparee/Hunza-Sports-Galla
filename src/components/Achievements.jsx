import { CalendarDays, Megaphone, Trophy, ArrowUpRight } from 'lucide-react'
import { season3, site } from '../data/siteData'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import FacebookIcon from './FacebookIcon'

const icons = { CalendarDays, Trophy, Megaphone }

export default function Achievements() {
  const { featured, side } = season3
  return (
    <section id="season-3" data-nav="season-3" className="bg-navy-900 py-20 sm:py-28" aria-labelledby="season3-title">
      <div className="container-x">
        <SectionHeading eyebrow={`Season 3 · ${season3.date}`} title={<>Season 3 <span className="text-gold-500">Highlights</span></>} id="season3-title">
          {season3.lead}
        </SectionHeading>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <Reveal as="figure" className="lg:col-span-8">
            <img
              src={featured.image.large.src}
              srcSet={featured.image.srcSet}
              sizes="(min-width:1024px) 66vw, 92vw"
              width={featured.image.large.width}
              height={featured.image.large.height}
              alt={featured.alt}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full rounded object-cover lg:aspect-auto lg:h-[34rem]"
            />
            <figcaption className="mt-3 text-sm text-mist">{featured.caption}</figcaption>
          </Reveal>
          <Reveal as="figure" delay={120} className="hidden lg:col-span-4 lg:block">
            <img
              src={side.image.large.src}
              srcSet={side.image.srcSet}
              sizes="33vw"
              width={side.image.large.width}
              height={side.image.large.height}
              alt={side.alt}
              loading="lazy"
              decoding="async"
              className="h-[34rem] w-full rounded object-cover object-[50%_40%]"
            />
            <figcaption className="mt-3 text-sm text-mist">{side.caption}</figcaption>
          </Reveal>
        </div>

        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {season3.notes.map(({ icon, title, text }, i) => {
            const Icon = icons[icon]
            return (
              <Reveal as="li" key={title} delay={i * 90} className="flex gap-4 rounded border border-white/10 bg-navy-800/50 p-5">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-gold-500/15 text-gold-400"><Icon size={22} aria-hidden="true" /></span>
                <div>
                  <p className="font-display text-2xl leading-none text-cream">{title}</p>
                  <p className="mt-1.5 text-sm text-mist">{text}</p>
                </div>
              </Reveal>
            )
          })}
        </ul>

        <Reveal className="mt-10 flex flex-col items-start gap-4 rounded-md bg-navy-800 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="font-display text-3xl text-cream sm:text-4xl">Looking for results?</p>
            <p className="mt-1 text-mist">Scores, winners and official announcements are published on the Hunza Sports Gala Facebook page.</p>
          </div>
          <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-gold flex-none">
            <FacebookIcon size={18} /> Follow for results <ArrowUpRight size={18} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
