import { useEffect, useState } from 'react'
import { Mail, Globe, CalendarCheck, Home } from 'lucide-react'
import Button from '../components/ui/Button'
import { business, sectionPath } from '../data/clinic'
import logo from '../assets/Logo.png'

const DOMAIN = 'adgrohairmadurai.in'
const WEBSITE = `https://${DOMAIN}`
const NAME = business.parentBrand

export default function Privacy() {
  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return
    const id = hash.replace(/^#/, '')
    // Defer so the browser's own scroll restoration runs first.
    const t = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <main className="bg-mist">
      <a
        href={import.meta.env.BASE_URL}
        className="flex items-center justify-center border-b border-black/5 bg-white py-5"
      >
        <img src={logo} alt={`${business.parentBrand} logo`} className="h-10 w-auto object-contain sm:h-11" />
      </a>

      <header className="bg-white px-4 py-14 text-center sm:px-6 sm:py-20">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
          Legal
        </span>
        <h1 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-[2.25rem]">
          Privacy Policy &amp; Terms
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
          How {NAME} collects, uses and protects your information, and the terms under which we offer our services
          at {DOMAIN}.
        </p>
      </header>

      <section className="px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl lg:grid lg:grid-cols-[220px_1fr] lg:items-start lg:gap-12">
          <TableOfContents />

          <article className="space-y-14">
            <Section id="privacy-policy" title="Privacy Policy">
              <P>
                {NAME} abides to maintain privacy, and this applies to all information collected from you or
                published on our website{' '}
                <a
                  href={WEBSITE}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-brand-600 hover:underline"
                >
                  {DOMAIN}
                </a>
                . We will not, unless required by law, use or share the information with external or third parties.
                This privacy policy applies to the collection, storage and usage of all information from {NAME}. By
                using the services of this website, you agree to the terms and conditions of {NAME}.
              </P>
              <P>
                Our privacy policy and terms &amp; conditions are subject to changes and revisions, so kindly review
                the policy periodically.
              </P>
            </Section>

            <Section id="terms-and-conditions" title="Terms and Conditions">
              <P>
                Kindly go through the terms and conditions of {NAME} before using the website or mobile application,
                or availing the services offered by us. The terms 'you', 'your', 'user' refer to all registered and
                unregistered users of {NAME}.
              </P>

              <UL>
                <li>
                  User should be at least 17 years old, or using the services under the supervision of a parent or
                  guardian, who will then be the recipient of these Terms and Conditions.
                </li>
                <li>
                  The content of this application is for general purpose only and is subject to change without
                  notice. All content provided by {NAME} is strictly for informational purposes and must not be used
                  as an alternative to emergency medical care.
                </li>
              </UL>

              <H3 id="data-privacy">Data and Privacy</H3>
              <UL>
                <li>
                  To access {NAME}'s website and mobile application, one must register, which includes providing
                  personal information such as name, contact number, email id, gender and date of birth.
                </li>
                <li>
                  {NAME} has full access to the information provided by the user for further communication and
                  analytics. The collected information is used only to improve service quality or develop better
                  services.
                </li>
                <li>{NAME} shall not, unless required by law, use or share the information with external or third parties.</li>
                <li>
                  Users are responsible for the accuracy of the information they provide on the website or mobile
                  application. {NAME} reserves the right to discontinue a user's services if the information
                  provided is inaccurate, incomplete or untrue.
                </li>
                <li>
                  Users are requested not to share their account credentials and are responsible for keeping them
                  confidential. Notify {NAME} immediately of any actual, suspected or unauthorized activity on your
                  account — {NAME} is not liable for losses arising from unauthorized access if your credentials are
                  lost or compromised.
                </li>
                <li>
                  If a user shares access with a third party, they remain responsible for all activity by that
                  person. {NAME} is not liable for any resulting loss or compromise.
                </li>
                <li>
                  Users are required to keep their profile updated — including mobile number and email — to use the
                  website and mobile application without interruption.
                </li>
                <li>
                  Registration is required to book an appointment (clinic visit or video consultation) or to receive
                  notifications and blog updates. Users can chat with a doctor only after completing their first
                  appointment with that doctor.
                </li>
                <li>
                  Updates about appointments and services are notified through the mobile application. Reminders are
                  an additional courtesy, and {NAME} is not liable if a reminder is undelivered or delayed for any
                  reason — please follow your doctor's instructions directly.
                </li>
              </UL>

              <H3 id="telemedicine">Telemedicine</H3>
              <UL>
                <li>
                  Services may be provided via audio/video consultation. Please ensure you have suitable equipment
                  and internet connectivity — {NAME} reserves the right to reschedule or cancel your appointment if
                  these are inadequate.
                </li>
                <li>
                  You understand that no physical examination is involved, and the consultation is provided through
                  video only.
                </li>
                <li>Video consultations are subject to the doctor's availability; changes are notified through the mobile application.</li>
                <li>
                  The doctor's opinion is based solely on the verbal communication with you and the reports or
                  information you provide during the consultation.
                </li>
                <li>Missed or cancelled appointments are not entitled to a refund.</li>
                <li>
                  Online consultations from {NAME} are not intended for emergencies — please take the patient to the
                  nearest hospital in such cases.
                </li>
                <li>
                  {NAME} may ask for identity confirmation when required, and reserves the right to cancel a
                  consultation without refund if this is not provided.
                </li>
                <li>{NAME} reserves the right to change or revise its pricing at any time, without prior notice.</li>
              </UL>

              <H3 id="payments">Payments</H3>
              <UL>
                <li>
                  Online payments are processed through our trusted gateway partners. {NAME} is not liable for
                  incorrect card details entered or unauthorized access on the user's side.
                </li>
                <li>
                  {NAME} is not responsible for incomplete transactions, transaction failures from the user or bank
                  side, declines due to unauthorized attempts, or any other user-side failure.
                </li>
                <li>All payment and refund queries are handled by the {NAME} support team only.</li>
              </UL>

              <H3 id="content-copyrights">Content and Copyrights</H3>
              <UL>
                <li>
                  All content on the website and mobile application is copyrighted to {NAME}. Unauthorized
                  commercial use is a violation of copyright and {NAME} reserves the right to act accordingly.
                </li>
                <li>Users agree not to share or upload content from the website or application without {NAME}'s permission.</li>
                <li>
                  Services from {NAME} must not be used to harm an individual, invade another's privacy, breach laws
                  or regulations, or interfere with the service's functioning.
                </li>
                <li>Users agree to fully cooperate with {NAME} to resolve any queries or issues that arise.</li>
                <li>
                  Users agree not to hold {NAME}, its representatives or partners liable for loss, damage or
                  infringement arising from the user's own account or actions.
                </li>
                <li>
                  {NAME} may use temporary or permanent cookies. You can accept or refuse cookies via your browser
                  settings.
                </li>
                <li>By using {NAME}'s services, you agree to be bound by these terms and our privacy policy.</li>
                <li>{NAME} reserves the right to modify or terminate any of these terms, without notice, at any time.</li>
              </UL>
            </Section>

            <Section title="For further queries">
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                <div className="flex flex-1 items-center gap-3 rounded-2xl border border-black/5 bg-white p-5 shadow-soft">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Globe className="size-4" strokeWidth={2.25} />
                  </span>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">Website</div>
                    <a
                      href={WEBSITE}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-medium text-ink hover:text-brand-600"
                    >
                      {DOMAIN}
                    </a>
                  </div>
                </div>
                <div className="flex flex-1 items-center gap-3 rounded-2xl border border-black/5 bg-white p-5 shadow-soft">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Mail className="size-4" strokeWidth={2.25} />
                  </span>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">Email</div>
                    <a href={`mailto:${business.email}`} className="text-sm font-medium text-ink hover:text-brand-600">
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
            <Button href={sectionPath('book')} variant="outline" icon={CalendarCheck}>
              Book Consultation
            </Button>
          </div>
        </div>
      </section>
    </main>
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
      { id: 'telemedicine', label: 'Telemedicine' },
      { id: 'payments', label: 'Payments' },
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
    <nav
      aria-label="On this page"
      className="relative mb-10 overflow-hidden rounded-2xl border border-black/5 bg-white p-5 shadow-soft lg:sticky lg:top-24 lg:mb-0 lg:self-start"
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-brand-600" />
      <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">On this page</div>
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
              <ul className="mt-0.5 ml-3 space-y-0.5 border-l border-black/10 pl-3.5">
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
    </nav>
  )
}

function P({ children }) {
  return <p className="text-[15px] leading-relaxed text-ink/80">{children}</p>
}

function UL({ children }) {
  const items = Array.isArray(children) ? children : [children]
  return (
    <ul className="ml-1 space-y-3 text-[15px] leading-relaxed text-ink/80">
      {items.map((c, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-brand-500" />
          <span>{c?.props?.children ?? c}</span>
        </li>
      ))}
    </ul>
  )
}
