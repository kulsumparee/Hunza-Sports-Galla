import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, children, id, align = 'left', tone = 'light' }) {
  return (
    <Reveal className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <p className={`eyebrow ${tone === 'dark' ? '!text-navy-800' : ''}`}>{eyebrow}</p>
      <h2 id={id} className={`section-title mt-4 ${tone === 'dark' ? 'text-navy-950' : 'text-cream'}`}>{title}</h2>
      {children && <p className={`mt-5 text-lg leading-relaxed ${tone === 'dark' ? 'text-navy-900/80' : 'text-mist'}`}>{children}</p>}
    </Reveal>
  )
}
