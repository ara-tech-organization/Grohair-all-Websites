import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Mail, Globe, Home } from 'lucide-react'
import Button from '../components/ui/Button'
import Footer from '../components/Footer'
import { business } from '../data/clinic'
import logo from '../assets/logo.png'

const DOMAIN = 'adgrohairgloskinperambalur.com'
const WEBSITE = `https://${DOMAIN}/skin`
const NAME = `${business.brand} – ${business.city}`

export default function PrivacyPolicy() {
  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return
    const id = hash.replace(/^#/, '')
    const t = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <>
    <main className="bg-mist">
      <a href={import.meta.env.BASE_URL} className="mx-auto flex w-fit items-center pt-8">
        <img src={logo} alt={business.parentBrand} className="h-11 w-auto object-contain" />
      </a>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
            Legal
          </span>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Privacy Policy &amp; Terms
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            How {NAME} collects, uses and protects your information, and the terms under which we
            offer our services at {DOMAIN}.
          </p>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="container-px mx-auto max-w-5xl px-4 sm:px-6 lg:grid lg:grid-cols-[220px_1fr] lg:items-start lg:gap-12">
          <TableOfContents />

          <article className="space-y-14 text-[15px] leading-relaxed text-ink/85">
            {/* PRIVACY POLICY */}
            <Section id="privacy-policy" title="Privacy Policy">
              <P>
                {NAME} is committed to protecting your privacy, and this policy applies to all
                information collected from you or published on our website{' '}
                <a
                  href={WEBSITE}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-brand-600 hover:underline"
                >
                  {DOMAIN}
                </a>
                . We will not, unless required by law, sell or share your information with
                external or third parties beyond what is needed to respond to your enquiry or
                deliver our services. This policy applies to the collection, storage and use of
                all information submitted to {NAME} through this website. By using this website,
                you agree to the terms and conditions described below.
              </P>
              <P>
                Our privacy policy and terms &amp; conditions are subject to change and revision.
                Please review this page periodically.
              </P>
            </Section>

            {/* TERMS AND CONDITIONS */}
            <Section id="terms-and-conditions" title="Terms and Conditions">
              <P>
                Please read these terms and conditions of {NAME} before using this website or the
                services offered through it. The terms &lsquo;you&rsquo;, &lsquo;your&rsquo;,
                &lsquo;user&rsquo; refer to anyone visiting or using this website or its
                consultation-booking form.
              </P>

              <UL>
                <li>
                  Users under 18 should use this website and its services under the supervision of
                  a parent or guardian, who will then be the recipient of these terms and
                  conditions.
                </li>
                <li>
                  The content of this website is for general information only and is subject to
                  change without notice. All content provided by {NAME} is for informational
                  purposes only and must not be treated as a substitute for in-person medical
                  advice or emergency care.
                </li>
              </UL>

              <H3 id="data-privacy">Data and Privacy</H3>
              <UL>
                <li>
                  When you use the consultation form on this website, you provide personal
                  information such as your name, phone number, email address and the concern you
                  would like to discuss.
                </li>
                <li>
                  {NAME} uses this information to respond to your enquiry, confirm appointments,
                  and improve the quality of our services. It is not sold to third parties.
                </li>
                <li>
                  {NAME} shall not, unless required by law, share your information with external
                  or third parties.
                </li>
                <li>
                  You are responsible for the accuracy of the information you provide.{' '}
                  {NAME} reserves the right to decline or reschedule a booking if the information
                  provided is inaccurate, incomplete, or found to be untrue.
                </li>
                <li>
                  If you contact us on behalf of someone else, you confirm you have their
                  permission to share their details with us for the purpose of booking a
                  consultation.
                </li>
              </UL>

              <H3 id="content-copyrights">Content and Copyrights</H3>
              <UL>
                <li>
                  All content on this website is copyrighted to {NAME}. Copying or reusing it for
                  commercial purposes without permission is a violation of copyright, and{' '}
                  {NAME} reserves the right to take action accordingly.
                </li>
                <li>
                  This website must not be used in any way that could harm an individual, invade
                  another person&rsquo;s privacy, breach any law or regulation, or interfere with
                  the proper functioning of the site.
                </li>
                <li>
                  {NAME} may use temporary or permanent cookies to improve your experience on this
                  website. You are free to accept or refuse cookies by configuring your browser
                  settings.
                </li>
                <li>
                  By using this website, you agree to be bound by these terms and conditions and
                  our privacy policy.
                </li>
                <li>
                  {NAME} reserves the right to modify these terms and conditions at any time,
                  without prior notice.
                </li>
                <li>
                  These terms represent an agreement between you and {NAME}. By continuing to use
                  this website, you confirm that you have read, understood and agree to them.
                </li>
              </UL>
            </Section>

            {/* CONTACT */}
            <Section title="For further queries">
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                <div className="flex flex-1 items-center gap-3 rounded-2xl bg-white p-5 shadow-soft">
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Globe className="h-4 w-4" strokeWidth={2.25} />
                  </span>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                      Website
                    </div>
                    <a
                      href={WEBSITE}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-medium text-ink transition-colors hover:text-brand-600"
                    >
                      {DOMAIN}
                    </a>
                  </div>
                </div>
                <div className="flex flex-1 items-center gap-3 rounded-2xl bg-white p-5 shadow-soft">
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Mail className="h-4 w-4" strokeWidth={2.25} />
                  </span>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                      Email
                    </div>
                    <a
                      href={`mailto:${business.email}`}
                      className="text-sm font-medium text-ink transition-colors hover:text-brand-600"
                    >
                      {business.email}
                    </a>
                  </div>
                </div>
              </div>
            </Section>
          </article>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-3 lg:col-span-2">
            <Button href={import.meta.env.BASE_URL} variant="secondary" icon={Home}>
              Return Home
            </Button>
            <Button href={`${import.meta.env.BASE_URL}book`} variant="outline" icon={ArrowRight}>
              Contact us
            </Button>
          </div>
        </div>
      </section>
    </main>
    <Footer />
    </>
  )
}

/* ----------------------------- helpers ----------------------------- */

function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{title}</h2>
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  )
}

function H3({ id, children }) {
  return (
    <h3 id={id} className="mt-8 scroll-mt-24 text-lg font-semibold tracking-tight text-ink">
      {children}
    </h3>
  )
}

const TOC_LINKS = [
  { id: 'privacy-policy', label: 'Privacy Policy' },
  {
    id: 'terms-and-conditions',
    label: 'Terms and Conditions',
    children: [
      { id: 'data-privacy', label: 'Data & Privacy' },
      { id: 'content-copyrights', label: 'Content & Copyrights' },
    ],
  },
]

const TOC_IDS = TOC_LINKS.flatMap((link) => [link.id, ...(link.children?.map((c) => c.id) ?? [])])

function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(ids[0])

  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-96px 0px -70% 0px', threshold: 0 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids])

  return activeId
}

function TableOfContents() {
  const activeId = useActiveSection(TOC_IDS)

  return (
    <motion.nav
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      aria-label="On this page"
      className="relative mb-10 overflow-hidden rounded-2xl border border-black/5 bg-white p-5 shadow-soft lg:sticky lg:top-24 lg:mb-0 lg:self-start"
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-brand-600" />
      <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
        On this page
      </div>
      <ul className="mt-4 space-y-0.5 text-sm">
        {TOC_LINKS.map((link) => (
          <li key={link.id}>
            <a
              href={`#${link.id}`}
              aria-current={activeId === link.id ? 'true' : undefined}
              className={`block rounded-lg border-l-2 py-1.5 pl-3 pr-2.5 font-medium transition-all duration-200 ${
                activeId === link.id
                  ? 'border-brand-500 bg-brand-50 text-brand-700'
                  : 'border-transparent text-ink/80 hover:bg-black/5 hover:text-brand-600'
              }`}
            >
              {link.label}
            </a>
            {link.children && (
              <ul className="ml-3 mt-0.5 space-y-0.5 border-l border-black/5 pl-3.5">
                {link.children.map((child) => (
                  <li key={child.id}>
                    <a
                      href={`#${child.id}`}
                      aria-current={activeId === child.id ? 'true' : undefined}
                      className={`block rounded-lg px-2.5 py-1.5 text-[13px] transition-all duration-200 ${
                        activeId === child.id
                          ? 'bg-brand-50 font-medium text-brand-700'
                          : 'text-muted hover:bg-black/5 hover:text-brand-600'
                      }`}
                    >
                      {child.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </motion.nav>
  )
}

function P({ children }) {
  return <p className="text-[15px] leading-relaxed text-ink/85">{children}</p>
}

function UL({ children }) {
  const items = Array.isArray(children) ? children : [children]
  return (
    <ul className="ml-1 space-y-3 text-[15px] leading-relaxed text-ink/85">
      {items.map((c, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-brand-500" />
          <span>{c?.props?.children ?? c}</span>
        </li>
      ))}
    </ul>
  )
}
