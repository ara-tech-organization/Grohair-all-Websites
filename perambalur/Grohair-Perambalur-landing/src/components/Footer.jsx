import { Phone, MessageCircle, Mail, MapPin, Heart } from 'lucide-react'
import { business, waLink, scrollToSection, sectionPath } from '../data/clinic'
import logo from '../assets/logo.png'
import { InstagramIcon, FacebookIcon } from './icons/SocialIcons'

const pageLinks = [
  { id: 'specialist', label: 'Skin Specialists' },
  { id: 'treatments', label: 'Skin Treatments' },
  { id: 'reviews', label: 'Patient Reviews' },
  { id: 'book', label: 'Book Consultation' },
  { id: 'faq', label: 'FAQ' },
].map((l) => ({ ...l, href: sectionPath(l.id) }))

function FootHeading({ children }) {
  return (
    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-brand-600">
      {children}
    </p>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-white">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 sm:gap-x-8 sm:gap-y-12 sm:py-16 lg:grid-cols-[1fr_0.9fr_1.1fr] lg:gap-x-10 xl:grid-cols-[1fr_0.85fr_1fr] xl:gap-x-16">
          <div className="col-span-2 lg:col-span-1">
            <img src={logo} alt={business.parentBrand} className="h-11 w-auto object-contain" />
            <p className="mt-5 max-w-xs text-[13.5px] leading-relaxed text-muted">
              Advanced GloSkin — dermatology and cosmetic skin care from our {business.city} clinic,
              part of Advanced GroHair &amp; GloSkin.
            </p>
            <div className="mt-5 flex gap-2.5">
              <a
                href={business.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex size-10 items-center justify-center rounded-full border border-black/10 text-ink/70 transition-colors hover:border-brand-500 hover:bg-brand-50 hover:text-brand-600"
              >
                <InstagramIcon className="size-[18px]" strokeWidth={2} />
              </a>
              <a
                href={business.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex size-10 items-center justify-center rounded-full border border-black/10 text-ink/70 transition-colors hover:border-brand-500 hover:bg-brand-50 hover:text-brand-600"
              >
                <FacebookIcon className="size-[18px]" strokeWidth={2} />
              </a>
            </div>
          </div>

          <div>
            <FootHeading>On this page</FootHeading>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-muted">
              {pageLinks.map((l) => (
                <li key={l.id}>
                  <a href={l.href} onClick={scrollToSection(l.id)} className="transition-colors hover:text-brand-600">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <FootHeading>Contact</FootHeading>
            <ul className="mt-4 space-y-3 text-[13.5px] text-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-600" strokeWidth={2.25} />
                <span>{business.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-brand-600" strokeWidth={2.25} />
                <a href={`tel:${business.phoneTel}`} className="font-medium text-ink/80 transition-colors hover:text-brand-600">
                  {business.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="size-4 shrink-0 text-brand-600" strokeWidth={2.25} />
                <a
                  href={waLink('Hi, I would like to book a skin consultation.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink/80 transition-colors hover:text-brand-600"
                >
                  WhatsApp us
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-brand-600" strokeWidth={2.25} />
                <a href={`mailto:${business.email}`} className="font-medium text-ink/80 transition-colors hover:text-brand-600">
                  {business.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-black/8 py-6 text-center text-[12px] text-muted sm:flex-row sm:text-left">
          <p>© {year} Advanced GroHair &amp; GloSkin Perambalur. All rights reserved.</p>
          <p className="flex items-center gap-3">
            <a
              href={`${import.meta.env.BASE_URL}privacy-policy`}
              className="font-medium text-ink/80 transition-colors hover:text-brand-600"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true" className="text-black/20">
              ·
            </span>
            <a
              href={`${import.meta.env.BASE_URL}privacy-policy#terms-and-conditions`}
              className="font-medium text-ink/80 transition-colors hover:text-brand-600"
            >
              Terms &amp; Conditions
            </a>
          </p>
          <p className="inline-flex items-center gap-1.5 text-muted">
            <Heart className="size-3.5 text-brand-600" strokeWidth={0} fill="currentColor" />
            Crafted by{' '}
            <a
              href="https://discovertechnologies.co"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink/80 transition-colors hover:text-brand-600"
            >
              ARA Discoveries
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
