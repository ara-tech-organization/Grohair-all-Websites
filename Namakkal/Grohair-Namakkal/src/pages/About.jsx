import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Target,
  Eye,
  Stethoscope,
  Sparkles,
  Lock,
} from 'lucide-react'
import PageHeader from '../components/PageHeader'
import PageMeta from '../components/PageMeta'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import CTABanner from '../components/CTABanner'
import Faq from '../components/Faq'
import { treatments, philosophyLocalImage } from '../data/treatments'

const imageBySlug = (slug, fallbackSlug) =>
  treatments.find((t) => t.slug === slug)?.image ||
  treatments.find((t) => t.slug === fallbackSlug)?.image ||
  treatments[0]?.image

const philosophyImage =
  philosophyLocalImage || imageBySlug('skin-rejuvenation', 'hydrafacial')

const values = [
  {
    icon: Stethoscope,
    title: 'Doctor-Led',
    text: 'Consultations and treatments are overseen by qualified specialists at every step.',
  },
  {
    icon: Sparkles,
    title: 'Personal',
    text: 'Plans are shaped around your concern, your skin and your goals — not a template.',
  },
  {
    icon: Lock,
    title: 'Private',
    text: 'A discreet, calm clinic environment where your visit and information stay confidential.',
  },
]

export default function About() {
  return (
    <>
      <PageMeta
        title="About — Advanced GroHair & GloSkin"
        description="Our approach to hair and skin care — doctor-led, personal and private."
      />
      <PageHeader
        center
        breadcrumb="About"
        eyebrow="About Us"
        title="Advanced GroHair & GloSkin — shaped around personal care."
        subtitle="Advanced GroHair & GloSkin is a hair and skin practice in Namakkal built on three simple ideas — qualified specialists, personalised plans, and a calm, considered experience."
      />

      <section className="container-px py-16 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[32px] border border-ink-100 shadow-card">
              <img
                src={philosophyImage}
                alt="Inside our clinic"
                className="aspect-[5/6] w-full object-cover"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-6 lg:pl-6">
            <SectionHeading
              eyebrow="Our Philosophy"
              title="Care that listens first, then prescribes."
              subtitle="We believe great results begin with genuinely understanding the person in the chair. Every plan is built around your concern, your lifestyle and what you actually want from your care."
            />

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-ink-100 bg-white p-6">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <Target size={18} />
                </span>
                <h3 className="mt-5 text-[16px] font-semibold tracking-tight text-ink-900">
                  Our Mission
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-500">
                  To make modern, doctor-led hair and skin care feel personal,
                  considered and reassuringly straightforward.
                </p>
              </div>
              <div className="rounded-2xl border border-ink-100 bg-white p-6">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <Eye size={18} />
                </span>
                <h3 className="mt-5 text-[16px] font-semibold tracking-tight text-ink-900">
                  Our Vision
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-500">
                  A clinic where every visit feels unhurried, every plan feels
                  personal, and every result feels honestly earned.
                </p>
              </div>
            </div>

            <Link
              to="/Services"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3.5 text-[13px] font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-500 hover:shadow-glow"
            >
              Explore our treatments
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-ink-50/60">
        <div className="container-px py-16 lg:py-24">
          <SectionHeading
            eyebrow="Our Values"
            title="Three things that shape every visit."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.07}>
                <div className="h-full rounded-3xl border border-ink-100 bg-white p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                    <v.icon size={20} />
                  </span>
                  <h3 className="mt-6 text-[17px] font-semibold tracking-tight text-ink-900">
                    {v.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-ink-500">
                    {v.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Faq />

      <CTABanner />
    </>
  )
}
