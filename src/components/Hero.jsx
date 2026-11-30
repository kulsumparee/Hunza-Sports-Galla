import { useState } from 'react'
import { ArrowRight, CalendarDays, Play } from 'lucide-react'
import { photo } from '../lib/media'
// import hero from '../../../../../'
import { season4 } from '../data/siteData'
import Countdown from './Countdown'

const cover = photo('hero-cover')

export default function Hero() {
  // Hide the whole strip once the announced date has passed
  const [stillUpcoming, setStillUpcoming] = useState(() => new Date(season4.startsAt).getTime() > Date.now())
  return (
    <section id="home" data-nav="home" className="relative isolate flex min-height:[100svh] flex-col overflow-hidden bg-navy-950" aria-labelledby="hero-title">
      {/* Photo: pushed to the right on desktop so the silhouettes sit beside the headline */}
      <div className="hero-mask absolute inset-x-0 top-0 -z-10 h-[62svh] lg:inset-0 lg:left-[26%] lg:h-auto">
        <img
          src={cover.large.src}
          srcSet={cover.srcSet}
          sizes="(min-width: 1024px) 78vw, 160vw"
          width={cover.large.width}
          height={cover.large.height}
          alt="Three silhouetted men hold a tug-of-war rope above their heads against a golden sunset, with a crowd and the Hunza mountains behind them"
          fetchPriority="high"
          decoding="async"
          className="hero-img h-full w-full object-cover object-[40%_35%]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 from-45% via-navy-950/40 via-65% to-navy-950/10 lg:bg-gradient-to-r lg:from-navy-950/80 lg:via-navy-950/25 lg:to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-navy-900 to-transparent" aria-hidden="true" />

      <div className="container-x flex flex-1 flex-col justify-end pb-10 pt-[38svh] sm:pb-14 sm:pt-[44svh] lg:justify-center lg:pt-32">
        <div className="max-w-4xl">
          <p className="eyebrow">Sports league &middot; Hunza, Gilgit-Baltistan</p>
          <h1 id="hero-title" className="mt-5 text-[clamp(3.3rem,9.5vw,7.25rem)] uppercase text-cream">
            Celebrating Sports.
            <span className="block text-gold-500">Inspiring Champions.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/90 sm:text-xl">
            Hunza Sports Gala brings tug of war, futsal and award ceremonies to the valley under one idea: {'\u201C'}Unity, Through Sports{'\u201D'}. The page calls it the best and the biggest event of the North.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#events" className="btn btn-gold">Explore Events <ArrowRight size={18} aria-hidden="true" /></a>
            <a href="#highlights" className="btn btn-ghost"><Play size={18} aria-hidden="true" /> Watch Highlights</a>
          </div>
        </div>

        {stillUpcoming && (
          <div className="mt-10 max-w-fit rounded-md border border-white/10 bg-navy-950/75 p-4 backdrop-blur sm:mt-14 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              <div>
                <p className="flex items-center gap-2 font-label text-sm font-bold uppercase tracking-[0.2em] text-gold-400">
                  <CalendarDays size={16} aria-hidden="true" /> {season4.label} &middot; {season4.dateLabel}
                </p>
                <p className="mt-1 font-display text-3xl leading-none text-cream sm:text-4xl">{season4.title}</p>
                <p className="mt-2 text-sm text-mist">Announced by organisers on Facebook</p>
              </div>
              <Countdown to={season4.startsAt} onDone={() => setStillUpcoming(false)} />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
