import { useState } from 'react'
import { Plus, Minus, Scissors, Sun } from 'lucide-react'
import SectionHeading from './SectionHeading'

const hairFaqs = [
  {
    q: 'How does a hair restoration consultation work?',
    a: 'Your visit begins with a private scalp assessment by a qualified specialist. We discuss the pattern of hair loss, your medical history and what you would like to address, then put together a personalised plan with clear next steps.',
  },
  {
    q: 'What hair treatments do you offer?',
    a: 'Our hair wing covers regenerative therapies (Hair PRP, Mesotherapy, Regen Pro 9, Stem-X Pro), surgical restoration (FUE Hair Transplant, Beard, Eyebrow and Moustache transplants) and premium hair systems for both men and women.',
  },
  {
    q: 'Are hair treatments painful?',
    a: 'Most of our hair therapies are designed to be comfortable, with topical anaesthesia where needed. Your specialist will walk you through exactly what to expect before any procedure begins.',
  },
  {
    q: 'How long until I see results from hair treatment?',
    a: 'Hair growth is gradual by nature — regenerative therapies typically build visible results over a course of sessions. Your specialist will share realistic timelines for your specific plan during the consultation.',
  },
  {
    q: 'Do you offer hair systems and extensions?',
    a: 'Yes — we offer custom-fitted premium hair systems including thin-poly, full-lace and full-cap options for both men and women, along with hair extensions for added length and volume.',
  },
]

const skinFaqs = [
  {
    q: 'How does a skin consultation work?',
    a: 'Your visit begins with a one-on-one skin assessment by a qualified specialist. We look at your concern, your skin type and your goals, then prepare a personalised plan and a clear quote before anything is booked.',
  },
  {
    q: 'What skin treatments do you offer?',
    a: 'Our skin wing covers facial protocols (HydraFacial, RF Facials, Microdermabrasion), peels (Skin Peels, Cosmelan), advanced lasers (Diode, Nd:YAG, Q-Switched) and targeted care for pigmentation, acne and skin rejuvenation.',
  },
  {
    q: 'Will I need downtime after a skin treatment?',
    a: 'It depends on the treatment. Many of our facials and lasers have minimal to no downtime, while peels and resurfacing protocols may need a short recovery window. Your specialist will explain exactly what to expect.',
  },
  {
    q: 'Is laser hair removal safe for my skin?',
    a: 'We use clinical-grade lasers and select the right device for your skin type and tone. A patch test is carried out before any course of treatment to make sure it is safe and comfortable for you.',
  },
  {
    q: 'How is my privacy protected?',
    a: 'Your visit, your records and any photos taken during treatment remain strictly confidential and are never shared without your explicit consent.',
  },
]

function AccordionList({ items, accentIcon: AccentIcon, label }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-soft">
      <div className="flex items-center gap-3 border-b border-ink-100 bg-ink-50/40 px-6 py-5 lg:px-7">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-50 text-brand-600">
          <AccentIcon size={17} />
        </span>
        <div>
          <p className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-ink-400">
            FAQ
          </p>
          <p className="text-[14.5px] font-semibold tracking-tight text-ink-900">
            {label}
          </p>
        </div>
      </div>

      {items.map((item, i) => {
        const isOpen = openIndex === i
        return (
          <div
            key={item.q}
            className={`border-b border-ink-100 last:border-b-0 ${
              isOpen ? 'bg-ink-50/40' : ''
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left transition-colors hover:bg-ink-50/60 lg:px-7"
            >
              <span className="text-[14.5px] font-medium tracking-tight text-ink-900">
                {item.q}
              </span>
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                  isOpen
                    ? 'bg-brand-500 text-white shadow-glow'
                    : 'bg-ink-50 text-ink-700'
                }`}
              >
                {isOpen ? <Minus size={15} /> : <Plus size={15} />}
              </span>
            </button>

            <div
              className={`grid overflow-hidden transition-all duration-500 ease-out ${
                isOpen
                  ? 'grid-rows-[1fr] opacity-100'
                  : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="min-h-0">
                <p className="px-6 pb-6 text-[13.5px] leading-relaxed text-ink-500 lg:px-7 lg:pb-7">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default function Faq() {
  return (
    <section className="container-px py-20 lg:py-28">
      <SectionHeading
        eyebrow="FAQ"
        title="Questions, answered."
        subtitle="A few of the things people most often ask before booking with us — split by hair and skin."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
        <AccordionList items={hairFaqs} accentIcon={Scissors} label="Hair Care" />
        <AccordionList items={skinFaqs} accentIcon={Sun} label="Skin Care" />
      </div>
    </section>
  )
}
