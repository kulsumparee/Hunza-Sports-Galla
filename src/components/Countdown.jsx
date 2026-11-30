import { useEffect, useState } from 'react'

function diff(target) {
  const ms = target - Date.now()
  if (ms <= 0) return null
  const s = Math.floor(ms / 1000)
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 }
}

/** Live countdown. Renders nothing once the date has passed. */
export default function Countdown({ to, className = '', onDone, note }) {
  const target = new Date(to).getTime()
  const [left, setLeft] = useState(() => diff(target))
  useEffect(() => {
    const t = setInterval(() => setLeft(diff(target)), 1000)
    return () => clearInterval(t)
  }, [target])
  const done = !left
  useEffect(() => { if (done && onDone) onDone() }, [done, onDone])
  if (done) return null
  const parts = [['Days', left.days], ['Hours', left.hours], ['Min', left.minutes], ['Sec', left.seconds]]
  return (
    <div className={className} role="timer" aria-label={`${left.days} days, ${left.hours} hours and ${left.minutes} minutes to go`}>
      <ul className="flex gap-2 sm:gap-3" aria-hidden="true">
        {parts.map(([label, value]) => (
          <li key={label} className="min-w-[3.6rem] rounded bg-navy-950/70 px-2 py-2 text-center ring-1 ring-white/10 sm:min-w-[4.2rem]">
            <span className="block font-display text-3xl leading-none text-gold-400 tabular-nums sm:text-4xl">{String(value).padStart(2, '0')}</span>
            <span className="mt-1 block font-label text-[0.7rem] font-bold uppercase tracking-[0.18em] text-mist">{label}</span>
          </li>
        ))}
      </ul>
      {note && <p className="mt-2 text-xs text-mist">{note}</p>}
    </div>
  )
}
