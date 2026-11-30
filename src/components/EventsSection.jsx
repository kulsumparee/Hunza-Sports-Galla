import { events, season4, teaser } from '../data/siteData'
import Countdown from './Countdown'
import EventCard from './EventCard'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function EventsSection() {
  return (
    <section id="events" className="bg-navy-950 py-20 sm:py-28" aria-labelledby="events-title">
      <div className="container-x">
        <SectionHeading eyebrow="Events" title={<>Season 4 is <span className="text-gold-500">coming</span></>} id="events-title">
          What the organisers have announced so far, and what came before. Dates are shown exactly as published on the Facebook page.
        </SectionHeading>

        <h3 className="mt-14 flex items-center gap-4 font-label text-lg font-bold uppercase tracking-[0.22em] text-cream">
          Upcoming <span className="h-px flex-1 bg-white/15" aria-hidden="true" />
        </h3>
        <div className="mt-6 space-y-6">
          {events.upcoming.map((e) => (
            <EventCard key={e.id} event={e} layout="split">
              {e.id === 'season4-opening' && (
                <Countdown
                  to={season4.startsAt}
                  className="mt-5"
                  note="Counts down to the start of 7 November, Pakistan time. The start time has not been announced."
                />
              )}
            </EventCard>
          ))}
        </div>

        <Reveal className="mt-6 rounded-md border-l-4 border-gold-500 bg-navy-800/70 p-6 sm:p-8">
          <p className="font-label text-sm font-bold uppercase tracking-[0.2em] text-gold-400">{teaser.date} teaser</p>
          <p className="mt-2 font-display text-3xl leading-tight text-cream sm:text-4xl">{'\u201C'}{teaser.quote}{'\u201D'}</p>
          <p className="mt-2 text-sm text-mist">{teaser.source}</p>
        </Reveal>

        <h3 className="mt-16 flex items-center gap-4 font-label text-lg font-bold uppercase tracking-[0.22em] text-cream">
          Past <span className="h-px flex-1 bg-white/15" aria-hidden="true" />
        </h3>
        <div className="mt-6">
          {events.past.map((e) => <EventCard key={e.id} event={e} layout="split" />)}
        </div>
      </div>
    </section>
  )
}
