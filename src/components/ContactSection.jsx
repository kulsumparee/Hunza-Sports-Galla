import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react'
import { site } from '../data/siteData'
import CopyButton from './CopyButton'
import FacebookIcon from './FacebookIcon'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function ContactSection() {
  const cards = [
    {
      icon: Phone, title: 'Phone', value: site.phone.display, href: site.phone.href, action: 'Call now', copy: site.phone.display, label: 'phone number',
    },
    {
      icon: Mail, title: 'Email', value: site.email, href: `mailto:${site.email}`, action: 'Send an email', copy: site.email, label: 'email address',
    },
    {
      icon: FacebookIcon, title: 'Facebook', value: 'HunzaSportsGalaa', href: site.facebook, action: 'Open the page', external: true,
    },
  ]
  return (
    <section id="contact" className="bg-navy-950 py-20 sm:py-28" aria-labelledby="contact-title">
      <div className="container-x">
        <SectionHeading eyebrow="Contact" title={<>Get in <span className="text-gold-500">touch</span></>} id="contact-title">
          For questions about events, reach the organisers by phone or email, or message the page on Facebook.
        </SectionHeading>

        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 90} className="flex flex-col rounded-md border border-white/10 bg-navy-800/50 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-500 text-navy-950"><c.icon size={22} aria-hidden="true" /></span>
              <h3 className="mt-5 text-3xl text-cream">{c.title}</h3>
              <p className="mt-1 break-all text-lg text-mist">{c.value}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
                <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="btn btn-gold !px-4 !py-2.5 !text-sm !min-h-0">
                  {c.action} {c.external && <ArrowUpRight size={16} aria-hidden="true" />}
                  {c.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
                {c.copy && <CopyButton text={c.copy} label={c.label} />}
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-6 flex items-center gap-3 text-mist">
          <MapPin size={20} className="flex-none text-gold-400" aria-hidden="true" />
          <p>Events are tagged {site.location} on the page. For exact venues, check the Facebook announcements.</p>
        </Reveal>
      </div>
    </section>
  )
}
