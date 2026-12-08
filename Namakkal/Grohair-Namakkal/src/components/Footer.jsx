import { Link } from 'react-router-dom'
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  ArrowUpRight,
} from 'lucide-react'
import Logo from './Logo'
import { clinicInfo } from '../data/siteData'
import { hairTreatments } from '../data/hairTreatments'
import { skinTreatments } from '../data/skinTreatments'

const socialIconMap = { Instagram, Facebook }

// Curated treatments with real detail pages — three hair, three skin.
const FOOTER_TREATMENTS = [
  ...hairTreatments.slice(0, 3).map((t) => ({
    slug: t.slug,
    title: t.title,
    to: `/Services/hair-treatment/${t.slug}`,
  })),
  ...skinTreatments.slice(0, 3).map((t) => ({
    slug: t.slug,
    title: t.title,
    to: `/Skin-treatment/${t.slug}`,
  })),
]

export default function Footer() {
  const featured = FOOTER_TREATMENTS

  return (
    <footer className="relative mt-24 overflow-hidden bg-ink-900 text-white">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[60rem] -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-20 h-80 w-80 rounded-full bg-brand-500/10 blur-3xl" />

      <div className="container-px relative pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/60">
              A hair and skin clinic in Namakkal — modern care delivered with
              an unhurried, considered approach.
            </p>
            <div className="mt-8 flex items-center gap-3">
              {clinicInfo.socials.map((s) => {
                const Icon = socialIconMap[s.icon]
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    aria-label={s.name}
                    target="_blank"
                    rel="noreferrer"
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400 hover:bg-brand-500 hover:text-white"
                  >
                    {Icon ? <Icon size={16} /> : null}
                  </a>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/80">
              Explore
            </h4>
            <ul className="mt-6 space-y-3 text-[14px] text-white/60">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About' },
                { to: '/Services', label: 'Services' },
                { to: '/Contact', label: 'Contact' },
                { to: '/appointment', label: 'Book Appointment' },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/80">
              Treatments
            </h4>
            <ul className="mt-6 space-y-3 text-[14px] text-white/60">
              {featured.map((t) => (
                <li key={t.slug}>
                  <Link
                    to={t.to}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    {t.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/80">
              Visit Us
            </h4>
            <ul className="mt-6 space-y-4 text-[14px] text-white/70">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brand-400" />
                <a href={clinicInfo.mapsLinkUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                  {clinicInfo.address}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-brand-400" />
                <a href={`tel:${clinicInfo.phoneTel}`} className="hover:text-white">
                  {clinicInfo.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-brand-400" />
                <a href={`mailto:${clinicInfo.email}`} className="hover:text-white">
                  {clinicInfo.email}
                </a>
              </li>
            </ul>

            <Link
              to="/appointment"
              className="group mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-[13px] font-medium text-white transition-all duration-300 hover:border-brand-400 hover:bg-brand-500"
            >
              Book a Consultation
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 items-center gap-4 border-t border-white/10 pt-8 text-[12.5px] text-white/40 md:grid-cols-3">
          <p>© {new Date().getFullYear()} {clinicInfo.name}. All rights reserved.</p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <span className="h-3 w-px bg-white/20" />
            <Link to="/terms" className="transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
          <p className="flex items-center gap-1 md:justify-end">
            <span className="text-red-500">♥</span> Crafted by{' '}
            <a
              href="https://discovertechnologies.co/"
              target="_blank"
              rel="noreferrer"
              className="text-white/60 underline-offset-2 transition-colors hover:text-white hover:underline"
            >
              Ara Discover Technology
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
